// Server-only Supabase PostgreSQL helper using native fetch() against PostgREST.
// Never import this file in frontend /public/js/* code.

function getConfig() {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, '');
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return null;
  return { url, serviceKey };
}

function headersFor(serviceKey, extra = {}) {
  return {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

/**
 * Checks whether an identical submission hash was already saved within the last 10 minutes
 * to prevent accidental double-submissions.
 */
export async function findRecentDuplicate(submissionHash) {
  const cfg = getConfig();
  if (!cfg) return { configured: false, duplicate: null };

  const sinceIso = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  const endpoint =
    `${cfg.url}/rest/v1/enquiries` +
    `?submission_hash=eq.${encodeURIComponent(submissionHash)}` +
    `&created_at=gte.${encodeURIComponent(sinceIso)}` +
    `&select=reference&limit=1`;

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: headersFor(cfg.serviceKey),
  });

  if (!response.ok) {
    throw new Error(`Supabase duplicate check failed (${response.status})`);
  }

  const rows = await response.json();
  return {
    configured: true,
    duplicate: Array.isArray(rows) && rows.length > 0 ? rows[0] : null,
  };
}

/**
 * Saves a validated general enquiry row using the server-side service role key.
 * Public reads/writes remain blocked by Row Level Security (see supabase/schema.sql).
 */
export async function saveEnquiryToSupabase(record) {
  const cfg = getConfig();
  if (!cfg) {
    return { ok: false, code: 'NOT_CONFIGURED' };
  }

  const response = await fetch(`${cfg.url}/rest/v1/enquiries`, {
    method: 'POST',
    headers: headersFor(cfg.serviceKey, { Prefer: 'return=minimal' }),
    body: JSON.stringify({
      reference: record.reference,
      full_name: record.name,
      phone: record.phone,
      email: record.email,
      category: record.category,
      message: record.message,
      locale: record.locale,
      submission_hash: record.submissionHash,
      email_sent: false,
    }),
  });

  if (!response.ok) {
    console.error('[supabase] Insert failed with HTTP status:', response.status);
    return { ok: false, code: 'INSERT_FAILED' };
  }

  return { ok: true };
}

/**
 * Marks the enquiry row as notified once Resend accepts the email.
 */
export async function markEnquiryEmailSent(reference) {
  const cfg = getConfig();
  if (!cfg) return;

  try {
    await fetch(`${cfg.url}/rest/v1/enquiries?reference=eq.${encodeURIComponent(reference)}`, {
      method: 'PATCH',
      headers: headersFor(cfg.serviceKey, { Prefer: 'return=minimal' }),
      body: JSON.stringify({ email_sent: true }),
    });
  } catch {
    console.error('[supabase] Failed to update email_sent flag for:', reference);
  }
}
