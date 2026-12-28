# Al-Asar Law Firm

A bilingual law firm website for Al-Asar Law Firm in Mandi Bahauddin. The site uses HTML, CSS and vanilla JavaScript ES modules. Urdu is right-to-left and English is left-to-right.

## Local development

Use Node.js 20.19+ or 22.12+ (a current Node.js 22 or 24 release is recommended).

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. The local server runs Vite middleware and exposes the existing API endpoints. Copy `.env.example` to `.env` if local server configuration is needed.

## Production build and checks

```sh
npm run build
npm test
npm run lint
npm run preview
```

The build copies public assets and prerenders the localized pages into `dist/`, alongside the Urdu root page, a branded 404 page, sitemap and robots file. The test command checks the generated HTML, route links, local asset references, language alternates, canonical URLs, structured data, sitemap and robots file. Run the build first. The lint command runs TypeScript checking for the project files.

Set `SITE_URL` to the preferred public origin before building, for example `https://example.com`. The prerender script also accepts `APP_URL` or the Vercel production URL and otherwise uses `https://al-asar.vercel.app`. The build reads these values from the process environment. Set the variable in the hosting build environment or your shell. Rebuild when the public domain changes.

## Routes and interactions

Each language has a home page and About, Expertise, Team, Credentials and Contact pages.

| Page | English | Urdu |
| --- | --- | --- |
| Home | `/en` | `/ur` |
| About | `/en/about` | `/ur/about` |
| Expertise | `/en/expertise` | `/ur/expertise` |
| Team | `/en/team` | `/ur/team` |
| Credentials | `/en/credentials` | `/ur/credentials` |
| Contact | `/en/contact` | `/ur/contact` |

The root serves Urdu. The language selector preserves the current page. Desktop navigation changes to a side drawer on smaller screens. Practice areas, questions, legal briefings and credentials have interactive views. Motion is reduced when the visitor requests reduced motion.

The contact page provides category-specific preparation tips, validates the general enquiry fields and prepares a WhatsApp message. The visitor must send the message in WhatsApp. The form does not submit to the separate `/api/enquiry` endpoint.

## Project structure

- `index.html` contains the app shell.
- `public/js/` contains rendering, navigation, content, metadata and motion modules.
- `public/css/` contains the site styles and responsive layouts.
- `public/images/` contains responsive WebP assets.
- `scripts/prerender.js` generates the static pages and discovery files.
- `scripts/check-production.js` checks the generated output.
- `server.ts` provides the local development server.
- `api/` and `lib/` contain the separate server-side endpoints and helpers.
- `supabase/schema.sql` contains the optional enquiry storage schema.
- `vercel.json` contains hosting configuration.

## Optional server-side enquiry service

The existing enquiry endpoint supports Supabase storage and Resend notifications. Its integration is separate from the WhatsApp contact flow. The environment template lists the configuration names for Supabase, Resend and the Redis service used by the endpoint. Configure the corresponding services only if using that endpoint. The health endpoint is available at `/api/health` on the local server and supported hosting environments.

## Hosting and search

Use `npm run build` as the build command and `dist` as the static output directory. The hosting configuration also supports the serverless endpoints. Verify the preferred domain, localized routes, `/sitemap.xml`, `/robots.txt` and a missing page after an authorized release. Submit the sitemap to the search engine’s webmaster console after the domain is ready.

Before publication, have the firm confirm contact information, practitioner details, credentials and legal copy. The site contains notices where credentials await approval.
