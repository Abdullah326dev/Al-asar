-- =============================================================================
-- Al-Asar Law Firm — Minimal Enquiries Table (Supabase PostgreSQL)
-- Run this SQL once in Supabase Dashboard -> SQL Editor -> New Query.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE,
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 100),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 10 AND 16),
  email text CHECK (email IS NULL OR char_length(email) <= 160),
  category text NOT NULL CHECK (category IN ('civil', 'criminal', 'family', 'corporate')),
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 1000),
  locale text NOT NULL DEFAULT 'ur' CHECK (locale IN ('ur', 'en')),
  submission_hash text NOT NULL CHECK (char_length(submission_hash) = 64),
  email_sent boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Index for fast duplicate submission detection (10-minute window)
CREATE INDEX IF NOT EXISTS enquiries_submission_hash_created_idx
  ON public.enquiries (submission_hash, created_at DESC);

-- Index for periodic retention cleanup and chambers review
CREATE INDEX IF NOT EXISTS enquiries_created_at_idx
  ON public.enquiries (created_at DESC);

-- =============================================================================
-- Security: Enable Row Level Security (RLS) & Deny ALL Public Access
-- Only server-side Vercel functions holding SUPABASE_SERVICE_ROLE_KEY can write.
-- =============================================================================
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Deny public read on enquiries" ON public.enquiries;
CREATE POLICY "Deny public read on enquiries"
  ON public.enquiries
  FOR SELECT
  TO anon, authenticated
  USING (false);

DROP POLICY IF EXISTS "Deny public insert on enquiries" ON public.enquiries;
CREATE POLICY "Deny public insert on enquiries"
  ON public.enquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (false);

DROP POLICY IF EXISTS "Deny public update on enquiries" ON public.enquiries;
CREATE POLICY "Deny public update on enquiries"
  ON public.enquiries
  FOR UPDATE
  TO anon, authenticated
  USING (false);

DROP POLICY IF EXISTS "Deny public delete on enquiries" ON public.enquiries;
CREATE POLICY "Deny public delete on enquiries"
  ON public.enquiries
  FOR DELETE
  TO anon, authenticated
  USING (false);

-- =============================================================================
-- Recommended Data-Retention Policy (90 Days)
-- Do NOT store confidential legal documents in this table.
-- Periodically remove general website enquiry records older than 90 days:
--
--   DELETE FROM public.enquiries
--   WHERE created_at < now() - interval '90 days';
--
-- (Optional: schedule this query with pg_cron in Supabase if enabled.)
-- =============================================================================
