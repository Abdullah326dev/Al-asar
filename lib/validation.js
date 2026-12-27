import crypto from 'node:crypto';

// Categories allowed by the firm's practice areas
export const ALLOWED_CATEGORIES = new Set(['civil', 'criminal', 'family', 'corporate']);
export const ALLOWED_LOCALES = new Set(['ur', 'en']);

/**
 * Strips ASCII control characters and angle brackets, trims whitespace,
 * and caps the length so stored/emailed strings stay safe and bounded.
 */
export function sanitizeText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Encodes untrusted text for safe inclusion inside HTML email templates.
 */
export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Validates and normalizes an incoming contact enquiry payload.
 * Returns either { ok: true, isBot, data } or { ok: false, error }.
 */
export function validateEnquiry(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'Invalid enquiry format.' };
  }

  // Silent honeypot field — real visitors never see or fill this input
  const honeypot = sanitizeText(body.website, 120);
  if (honeypot.length > 0) {
    return { ok: true, isBot: true, data: null };
  }

  const name = sanitizeText(body.name, 100);
  const rawPhone = sanitizeText(body.phone, 24);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const category = sanitizeText(body.category, 32).toLowerCase();
  const message = sanitizeText(body.message, 1000);
  const rawLocale = sanitizeText(body.locale, 8).toLowerCase();
  const locale = ALLOWED_LOCALES.has(rawLocale) ? rawLocale : 'ur';

  if (name.length < 2) {
    return { ok: false, error: 'Please provide your name (at least 2 characters).' };
  }

  const normalizedPhone = rawPhone.replace(/[\s\-()]/g, '');
  if (!/^\+?\d{10,15}$/.test(normalizedPhone)) {
    return {
      ok: false,
      error: 'Please enter a valid phone number (10–15 digits, e.g., 03187164200).',
    };
  }

  if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { ok: false, error: 'Please enter a valid email address or leave it blank.' };
  }

  if (!ALLOWED_CATEGORIES.has(category)) {
    return { ok: false, error: 'Please choose a valid enquiry category.' };
  }

  if (message.length < 10) {
    return {
      ok: false,
      error: 'Please share a brief general message (at least 10 characters). Avoid confidential details.',
    };
  }

  // Privacy-safe SHA-256 hash used solely to detect rapid duplicate submissions
  const submissionHash = crypto
    .createHash('sha256')
    .update(`${normalizedPhone}|${category}|${message.toLowerCase()}`)
    .digest('hex');

  return {
    ok: true,
    isBot: false,
    data: {
      name,
      phone: normalizedPhone,
      email: email || null,
      category,
      message,
      locale,
      submissionHash,
    },
  };
}
