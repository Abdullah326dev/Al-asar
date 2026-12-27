import crypto from 'node:crypto';

const WINDOW_SECONDS = 15 * 60; // 15 minutes
const MAX_REQUESTS = 5;

// Used ONLY for local development when Upstash Redis env vars are not set.
// Production Vercel deployments MUST configure UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN
// because serverless instances do not share in-memory state.
const localDevBuckets = new Map();

export function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.length > 0) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function hashIp(ip) {
  // Never store raw visitor IP addresses in Redis keys or logs
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 24);
}

/**
 * Checks rate limit using Upstash Redis REST API across serverless instances.
 * Falls back to a local in-memory window only outside production.
 */
export async function checkRateLimit(req) {
  const key = `alasr:rl:enquiry:${hashIp(getClientIp(req))}`;
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (url && token) {
    try {
      const response = await fetch(`${url.replace(/\/+$/, '')}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          ['INCR', key],
          ['EXPIRE', key, WINDOW_SECONDS, 'NX'],
          ['TTL', key],
        ]),
      });

      if (!response.ok) {
        console.error('[rate-limit] Upstash returned non-OK status:', response.status);
        return { allowed: true, retryAfter: 0, mode: 'upstash-degraded' };
      }

      const results = await response.json();
      const count = Number(results?.[0]?.result ?? 0);
      const ttl = Math.max(1, Number(results?.[2]?.result ?? WINDOW_SECONDS));

      return {
        allowed: count <= MAX_REQUESTS,
        retryAfter: count > MAX_REQUESTS ? ttl : 0,
        mode: 'upstash',
      };
    } catch {
      console.error('[rate-limit] Unable to reach Upstash Redis.');
      return { allowed: true, retryAfter: 0, mode: 'upstash-error' };
    }
  }

  // Warn once in production if distributed rate limiting is not configured yet
  if (process.env.NODE_ENV === 'production' || process.env.VERCEL) {
    return { allowed: true, retryAfter: 0, mode: 'unconfigured' };
  }

  // Local development fallback only
  const now = Date.now();
  const cutoff = now - WINDOW_SECONDS * 1000;
  const fresh = (localDevBuckets.get(key) || []).filter((ts) => ts > cutoff);
  if (fresh.length >= MAX_REQUESTS) {
    localDevBuckets.set(key, fresh);
    return { allowed: false, retryAfter: WINDOW_SECONDS, mode: 'local-dev' };
  }
  fresh.push(now);
  localDevBuckets.set(key, fresh);
  return { allowed: true, retryAfter: 0, mode: 'local-dev' };
}
