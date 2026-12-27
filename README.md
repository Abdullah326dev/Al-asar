# Al-Asar Law Firm — Production Website

Official bilingual website for **Al-Asar Law Firm** (Advocate Nawab Hassan Sipra), Office 396, District Courts, near Lawyers Mini Club, Mandi Bahauddin, Pakistan.

The frontend uses plain **HTML5, CSS3, and Vanilla JavaScript (ES Modules)** with **no React, Next.js, Vue, Angular, or TypeScript in frontend/backend code**. The default language is **Urdu (`ur-PK`, RTL)** with an **English (`en-PK`, LTR)** toggle (`UR` / `EN`).

---

## Project Structure & Backend File Purpose

- `public/js/` — Frontend ES modules (`app.js`, `views.js`, `data.js`, `seo.js`, `animations.js`, `assets.js`, `icons.js`, `loader.js`).
- `public/css/styles.css` — Single stylesheet preserving the Option C Stitch visual design.
- `public/images/` — Responsive WebP imagery (desktop + mobile variants).
- `scripts/prerender.js` — Builds static search-engine-readable HTML pages for every `/ur/*` and `/en/*` route, root `/`, `404.html`, `sitemap.xml`, and `robots.txt`.
- `supabase/schema.sql` — Minimal `enquiries` PostgreSQL table with Row Level Security (RLS) enabled and all public read/write access denied.
- `api/health.js` — `GET /api/health` serverless health check returning `{ "ok": true }` (exposes no secrets or internal info).
- `api/enquiry.js` — `POST /api/enquiry` serverless endpoint that enforces method/JSON/16 KB limits, checks distributed rate limits, validates input & honeypot, prevents duplicate submissions, saves to Supabase, and sends email alerts via Resend.
- `lib/validation.js` — Field validation, sanitization, HTML escaping, allowed categories/locales, and SHA-256 duplicate-detection hash.
- `lib/rate-limit.js` — Upstash Redis REST distributed rate limiter (privacy-hashed IP keys; in-memory fallback is enabled only in local non-production dev).
- `lib/supabase.js` — Supabase PostgREST client using `SUPABASE_SERVICE_ROLE_KEY` on the server only (duplicate lookup, insert, and `email_sent` status update).
- `lib/email.js` — Resend REST API sender with HTML-escaped templates and safe error codes.
- `server.ts` — Local development & preview server only (on Vercel, `api/*.js` run natively as Node.js Serverless Functions).
- `vercel.json` — Build settings, clean URLs, caching rules, and OWASP/CSP security headers.

---

## 1. Install Dependencies

Make sure Node.js 20+ (Node 22 recommended) is installed, then run:

```bash
npm install
```

No extra SDK packages are needed for Supabase, Resend, or Upstash Redis — the backend uses Node's built-in `fetch()` API.

---

## 2. Run Locally

Copy `.env.example` to `.env` (never commit `.env` to Git):

```bash
cp .env.example .env
```

Start the local development server:

```bash
npm run dev
```

This runs `server.ts` on `http://localhost:3000`, serving the frontend and delegating `/api/health` and `/api/enquiry` directly to `api/*.js`.

If you want to mirror Vercel's serverless runtime locally, you can also install the Vercel CLI and run `vercel dev`.

---

## 3. Build for Production

```bash
npm run build
```

This executes two steps:
1. `vite build` bundles the app shell and static assets into `dist/`.
2. `node scripts/prerender.js` renders full HTML files into `dist/ur/*/index.html`, `dist/en/*/index.html`, `dist/index.html` (Urdu Home), `dist/404.html`, `dist/sitemap.xml`, and `dist/robots.txt`.

You can check every JavaScript file for syntax errors anytime with:

```bash
for f in public/js/*.js api/*.js lib/*.js scripts/*.js; do node --check "$f" && echo "OK: $f"; done
```

---

## 4. Test the Contact Form

1. Open `http://localhost:3000/ur/contact` (or `/en/contact`).
2. **Without Supabase configured:** submitting a valid enquiry returns HTTP `503` and shows an honest error asking the visitor to call or WhatsApp `03187164200`. It never fakes success.
3. **Validation checks:** missing fields, invalid phone numbers, or short messages return HTTP `400` with a clear message.
4. **Honeypot check:** automated bots filling the hidden `website` field receive HTTP `200` silently without saving or emailing anything.
5. **With Supabase + Resend configured:**
   - Submitting a valid form returns HTTP `201` with a non-sequential reference code (`AL-XXXXXXXX`).
   - Confirm the row appears in Supabase **Table Editor → `enquiries`** with `email_sent = true`.
   - Confirm the notification email arrives at `ENQUIRY_TO_EMAIL`.
   - Resubmitting the exact same enquiry within 10 minutes returns HTTP `200` with `duplicate: true` instead of creating a second row.
   - If Supabase saves the row but Resend fails, the API still returns `200` with `saved: true, emailSent: false` and honestly tells the visitor that storage succeeded while email notification was delayed.

---

## 5. Set Up Supabase (PostgreSQL)

1. Create a new project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New Query**.
3. Copy and paste the entire contents of `supabase/schema.sql`, then click **Run**.
4. Verify in **Authentication → Policies** (or **Database → Tables → `enquiries`**) that **Row Level Security (RLS)** is enabled with explicit deny policies for `anon` and `authenticated`. Only your server-side Vercel functions using `SUPABASE_SERVICE_ROLE_KEY` can read or write.
5. Copy these two values from **Project Settings → API**:
   - **Project URL** → `SUPABASE_URL`
   - **`service_role` secret key** → `SUPABASE_SERVICE_ROLE_KEY` (keep strictly server-side; never place it in frontend JS or Git)
6. **Data retention (recommended 90 days):** Do not store confidential legal files in this table. Periodically delete old general enquiries from the SQL Editor (or schedule via `pg_cron`):
   ```sql
   DELETE FROM public.enquiries WHERE created_at < now() - interval '90 days';
   ```

---

## 6. Set Up Resend (Email Notifications)

1. Create an account at [resend.com](https://resend.com).
2. Add and verify your sending domain under **Domains** (add the DNS TXT/MX/CNAME records Resend provides).
3. Under **API Keys**, create a sending key and save it as `RESEND_API_KEY`.
4. Set `RESEND_FROM_EMAIL` to an address on your verified domain, e.g. `Chambers <no-reply@yourdomain.com>`.
5. Set `ENQUIRY_TO_EMAIL` to the chambers inbox (`Hassaniprince77@gmail.com`).

---

## 7. Required Environment Variables

Configure these variables in `.env` (for local testing) and in **Vercel → Project → Settings → Environment Variables**. All secret values are **server-side only**.

| Variable | Secret? | Purpose |
| --- | --- | --- |
| `SITE_URL` | No | Production URL without a trailing slash (e.g. `https://www.alasrlaw.com`). Used during `npm run build` for canonical URLs, `hreflang`, Open Graph URLs, `sitemap.xml`, and `robots.txt`. |
| `SUPABASE_URL` | No | Supabase project URL (`https://xxxx.supabase.co`). |
| `SUPABASE_SERVICE_ROLE_KEY` | **Yes** | Server-only Supabase key for inserting and checking enquiries. Never expose to the browser. |
| `RESEND_API_KEY` | **Yes** | Server-only Resend API key for sending enquiry emails. |
| `RESEND_FROM_EMAIL` | No | Verified sender email address in Resend. |
| `ENQUIRY_TO_EMAIL` | No | Destination email address receiving new enquiries. |
| `UPSTASH_REDIS_REST_URL` | No | Upstash Redis REST URL for distributed rate limiting across Vercel serverless instances. |
| `UPSTASH_REDIS_REST_TOKEN` | **Yes** | Server-only Upstash Redis REST token. |

To set up **Upstash Redis**: create a free Redis database at [upstash.com](https://upstash.com) and copy its **REST URL** and **REST Token** into Vercel.

---

## 8. Deploy Through GitHub to Vercel

1. Push this project to a GitHub repository (confirm `.env` is ignored by `.gitignore` and never pushed).
2. Sign in to [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository.
4. Vercel automatically detects `vercel.json`:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Framework Preset:** Other / Vite
5. Add every environment variable from **Section 7** under **Settings → Environment Variables**.
6. Click **Deploy**.
7. After deployment completes, verify `https://your-project.vercel.app/api/health` returns `{"ok":true}` and test `/ur`, `/en`, `/sitemap.xml`, `/robots.txt`, and an unknown URL (which should show `404.html`).

---

## 9. Connect a Custom Domain

1. In Vercel, go to **Project → Settings → Domains**.
2. Enter your domain (e.g. `alasrlaw.com` and `www.alasrlaw.com`) and update your DNS records at your registrar as shown by Vercel.
3. Wait for SSL/HTTPS provisioning to complete.
4. Update `SITE_URL` in **Vercel → Settings → Environment Variables** to your exact primary domain (e.g. `https://www.alasrlaw.com`, no trailing slash).
5. Trigger a **Redeploy** so `scripts/prerender.js` regenerates `canonical`, `hreflang`, Open Graph URLs, `sitemap.xml`, and `robots.txt` with your live custom domain.

---

## 10. Submit to Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console) and add your production domain property.
2. Verify ownership using the DNS TXT record method at your domain registrar.
3. Go to **Sitemaps**, enter `sitemap.xml`, and click **Submit**.
4. Use **URL Inspection** to check both `/ur` (Urdu default) and `/en` (English), then click **Request Indexing**.
5. Confirm Google reads the prerendered headings, meta tags, `ur-PK`/`en-PK` `hreflang` alternates, and `LegalService` structured data.
