import { escapeHtml } from './validation.js';

const CATEGORY_LABELS = {
  civil: 'Civil Litigation',
  criminal: 'Criminal Litigation',
  family: 'Family Matters',
  corporate: 'Tax & Corporate Practice',
};

/**
 * Sends a notification email through Resend using server-only environment variables.
 * All visitor-supplied fields are HTML-escaped before building the email body.
 */
export async function sendEnquiryNotification(record) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim();

  if (!apiKey || !fromEmail || !toEmail) {
    return { ok: false, code: 'NOT_CONFIGURED' };
  }

  const categoryLabel = CATEGORY_LABELS[record.category] || record.category;
  const subject = `New Website Enquiry [${record.reference}] — ${categoryLabel}`;

  const textBody = [
    `New general enquiry received via Al-Asar Law Firm website`,
    `Reference: ${record.reference}`,
    `Category: ${categoryLabel}`,
    `Language: ${record.locale.toUpperCase()}`,
    `Name: ${record.name}`,
    `Phone: ${record.phone}`,
    `Email: ${record.email || 'Not provided'}`,
    '',
    'General Message:',
    record.message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #202522; max-width: 600px; line-height: 1.55;">
      <div style="background: #073B35; color: #ffffff; padding: 18px 24px; border-bottom: 3px solid #A9E5C9;">
        <h2 style="margin: 0; font-size: 18px;">Al-Asar Law Firm — New Enquiry</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #A9E5C9;">Reference: ${escapeHtml(record.reference)}</p>
      </div>
      <div style="padding: 20px 24px; border: 1px solid #E9E5DA; background: #F4F2EA;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; font-weight: bold; width: 120px;">Category:</td><td>${escapeHtml(categoryLabel)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Name:</td><td>${escapeHtml(record.name)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Phone:</td><td>${escapeHtml(record.phone)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${escapeHtml(record.email || 'Not provided')}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Language:</td><td>${escapeHtml(record.locale.toUpperCase())}</td></tr>
        </table>
        <hr style="border: none; border-top: 1px solid #CBD2CE; margin: 16px 0;" />
        <p style="margin: 0 0 6px; font-weight: bold; font-size: 14px;">General Message:</p>
        <p style="margin: 0; white-space: pre-wrap; font-size: 14px;">${escapeHtml(record.message)}</p>
      </div>
      <p style="font-size: 12px; color: #54605B; margin-top: 12px;">
        Reminder: Verify identity and discuss confidential facts strictly in person at Office 396, District Courts, Mandi Bahauddin.
      </p>
    </div>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: record.email || undefined,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!response.ok) {
      console.error('[resend] Delivery failed with HTTP status:', response.status);
      return { ok: false, code: 'SEND_FAILED' };
    }

    const result = await response.json();
    return { ok: true, id: result?.id || null };
  } catch {
    console.error('[resend] Network error while sending notification email.');
    return { ok: false, code: 'NETWORK_ERROR' };
  }
}
