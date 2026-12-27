import crypto from 'node:crypto';
import { sendEnquiryNotification } from '../lib/email.js';
import { checkRateLimit } from '../lib/rate-limit.js';
import { findRecentDuplicate, markEnquiryEmailSent, saveEnquiryToSupabase } from '../lib/supabase.js';
import { validateEnquiry } from '../lib/validation.js';

const MAX_BODY_BYTES = 16 * 1024; // 16 KB strict payload limit

async function readJsonBody(req) {
  // Vercel and Express normally pre-parse JSON into req.body
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    const serializedLength = Buffer.byteLength(JSON.stringify(req.body), 'utf8');
    if (serializedLength > MAX_BODY_BYTES) {
      const err = new Error('Payload too large');
      err.status = 413;
      throw err;
    }
    return req.body;
  }

  // Fallback for raw Node.js IncomingMessage streams
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        const err = new Error('Payload too large');
        err.status = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : null);
      } catch {
        const err = new Error('Invalid JSON');
        err.status = 400;
        reject(err);
      }
    });
    req.on('error', () => {
      const err = new Error('Invalid request');
      err.status = 400;
      reject(err);
    });
  });
}

/**
 * POST /api/enquiry
 * Production contact enquiry endpoint for Al-Asar Law Firm:
 *   1. Enforces POST method, JSON content-type, and 16 KB body size limit
 *   2. Applies distributed rate limiting (Upstash Redis in production)
 *   3. Validates & sanitizes every field + checks silent honeypot
 *   4. Prevents rapid duplicate submissions (10-minute SHA-256 hash window)
 *   5. Saves enquiry securely in Supabase PostgreSQL (service role only)
 *   6. Sends HTML-escaped notification email through Resend
 *   7. Never reports fake success if saving to Supabase fails
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  const contentType = String(req.headers?.['content-type'] || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    res.status(415).json({ ok: false, error: 'Content-Type must be application/json.' });
    return;
  }

  // Distributed rate limit check
  const rate = await checkRateLimit(req);
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfter || 900));
    res.status(429).json({
      ok: false,
      error: 'Too many enquiries submitted. Please wait 15 minutes or call 03187164200.',
    });
    return;
  }

  // Parse and bound body size
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err?.status === 413) {
      res.status(413).json({ ok: false, error: 'Request payload is too large.' });
      return;
    }
    res.status(400).json({ ok: false, error: 'Invalid request payload.' });
    return;
  }

  // Validate fields & check silent honeypot
  const result = validateEnquiry(body);
  if (!result.ok) {
    res.status(400).json({ ok: false, error: result.error });
    return;
  }

  // Silent success for automated spam bots caught by honeypot (nothing saved or emailed)
  if (result.isBot) {
    res.status(200).json({
      ok: true,
      saved: false,
      emailSent: false,
      reference: 'AL-ASAR-RECEIVED',
      message: 'Thank you. Your general enquiry has been received.',
    });
    return;
  }

  const { name, phone, email, category, message, locale, submissionHash } = result.data;

  // Duplicate check — avoids creating duplicate records on retries or double-clicks
  try {
    const dupCheck = await findRecentDuplicate(submissionHash);
    if (!dupCheck.configured) {
      res.status(503).json({
        ok: false,
        saved: false,
        error:
          'Online enquiries are temporarily unavailable while chambers storage is being configured. Please call or WhatsApp 03187164200.',
      });
      return;
    }
    if (dupCheck.duplicate) {
      res.status(200).json({
        ok: true,
        saved: true,
        duplicate: true,
        emailSent: true,
        reference: dupCheck.duplicate.reference,
        message: 'Your enquiry was already received recently. For urgent matters, please call 03187164200.',
      });
      return;
    }
  } catch {
    console.error('[enquiry] Duplicate check error.');
    res.status(503).json({
      ok: false,
      saved: false,
      error: 'Unable to save your enquiry right now. Please call or WhatsApp 03187164200.',
    });
    return;
  }

  // Generate a non-sequential reference code (never log full phone or message body)
  const reference = `AL-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  const record = { reference, name, phone, email, category, message, locale, submissionHash };

  // Save in Supabase BEFORE attempting email delivery
  const saveResult = await saveEnquiryToSupabase(record);
  if (!saveResult.ok) {
    const status = saveResult.code === 'NOT_CONFIGURED' ? 503 : 500;
    res.status(status).json({
      ok: false,
      saved: false,
      error: 'Unable to save your enquiry right now. Please call or WhatsApp 03187164200.',
    });
    return;
  }

  // Send notification email via Resend (if delivery fails, keep the saved enquiry in Supabase)
  const mailResult = await sendEnquiryNotification(record);
  if (mailResult.ok) {
    await markEnquiryEmailSent(reference);
    res.status(201).json({
      ok: true,
      saved: true,
      emailSent: true,
      reference,
      message:
        'Thank you. Your general enquiry has been saved and our chambers have been notified. For urgent matters, please call 03187164200.',
    });
    return;
  }

  // Safe server-side metadata log (NO phone number, NO message contents)
  console.error('[enquiry] Saved in Supabase, email notification failed:', {
    reference,
    category,
    code: mailResult.code,
  });

  res.status(200).json({
    ok: true,
    saved: true,
    emailSent: false,
    reference,
    message:
      'Your enquiry has been safely saved, but our email notification was delayed. For urgent matters, please call 03187164200.',
  });
}
