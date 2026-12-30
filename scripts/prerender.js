/**
 * Static HTML Prerender Script (Plain Node.js ES Module — No React / No Next.js)
 *
 * Runs automatically after `vite build`:
 *   1. Renders full search-engine-readable HTML for every /ur/* and /en/* route
 *   2. Injects unique <title>, meta description, canonical, hreflang, OG/Twitter tags & JSON-LD
 *   3. Saves Urdu Home as dist/index.html so "/" opens immediately in Urdu
 *   4. Generates dist/404.html, dist/sitemap.xml, and dist/robots.txt
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRACTICE_ACCORDION_ITEMS, VALID_ROUTES } from '../public/js/data.js';
import { escapeHtml } from '../public/js/icons.js';
import { ASSETS } from '../public/js/assets.js';
import { buildJsonLd, buildPageMeta, buildRoutePath } from '../public/js/seo.js';
import {
  renderAboutPage,
  renderContactPage,
  renderCredentialsPage,
  renderExpertisePage,
  renderFooter,
  renderHeader,
  renderHomePage,
  renderTeamPage,
} from '../public/js/views.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

// Keep prerendered routes in the same cascade order as the app shell.
const sourceShell = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const siteStylesheets = [...sourceShell.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="(\/css\/[^"]+)"[^>]*>/g)]
  .map((match) => match[1]);
if (!siteStylesheets.length) throw new Error('No site stylesheets found in index.html');
const siteStylesheetTags = siteStylesheets
  .map((href) => `    <link rel="stylesheet" href="${href}" />`)
  .join('\n');

function resolveSiteUrl() {
  const candidates = [
    process.env.SITE_URL,
    process.env.APP_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '',
  ];
  for (const c of candidates) {
    const clean = String(c || '').trim().replace(/\/+$/, '');
    if (clean && /^https?:\/\//i.test(clean) && !clean.includes('MY_APP_URL')) {
      return clean;
    }
  }
  return 'https://al-asar.vercel.app';
}

function renderMainFor(route, lang) {
  switch (route) {
    case 'about':
      return renderAboutPage(lang);
    case 'expertise':
      return renderExpertisePage(lang);
    case 'team':
      return renderTeamPage(lang);
    case 'credentials':
      return renderCredentialsPage(lang);
    case 'contact':
      return renderContactPage('civil', lang);
    case 'home':
    default:
      return renderHomePage(lang, PRACTICE_ACCORDION_ITEMS[0].id);
  }
}

function buildHeadTags(route, lang, origin) {
  const meta = buildPageMeta(route, lang, origin);
  const jsonLd = buildJsonLd(route, lang, origin);
  const keywords = meta.isUrdu
    ? 'Advocate in Mandi Bahauddin, Law Firm in Mandi Bahauddin, العصر لاء فرم, منڈی بہاؤالدین کے وکیل, ایڈووکیٹ نواب حسن سپرا'
    : 'Advocate in Mandi Bahauddin, Law Firm in Mandi Bahauddin, Lawyer in Mandi Bahauddin, Al-Asar Law Firm, Advocate Nawab Hassan Sipra, District Courts Mandi Bahauddin';

  const bannerByRoute = {
    home: ASSETS.homeHero,
    about: ASSETS.bannerAbout,
    expertise: ASSETS.bannerExpertise,
    team: ASSETS.teamLibrary,
    credentials: ASSETS.bannerCredentials,
    contact: ASSETS.contactCourthouse,
  };
  const banner = bannerByRoute[route];
  const preloadTag = banner
    ? `    <link rel="preload" as="image" type="image/webp" href="${escapeHtml(banner.src)}" imagesrcset="${escapeHtml(banner.srcset)}" imagesizes="${escapeHtml(banner.sizes)}" fetchpriority="high" />`
    : '';

  return [
    `    <meta charset="UTF-8" />`,
    `    <meta name="google-site-verification" content="pTsY4tHPTg6-LXmAvatwTm0cVq1SzJjcNVofwYfr1ps" />`,
    `    <meta name="viewport" content="width=device-width, initial-scale=1.0" />`,
    `    <meta name="theme-color" content="#073B35" />`,
    `    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `    <link rel="icon" href="/favicon.ico" />`,
    `    <title>${escapeHtml(meta.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="keywords" content="${escapeHtml(keywords)}" />`,
    `    <meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:site_name" content="Al-Asar Law Firm" />`,
    `    <meta property="og:url" content="${escapeHtml(meta.canonicalUrl)}" />`,
    `    <meta property="og:locale" content="${escapeHtml(meta.ogLocale)}" />`,
    `    <meta property="og:locale:alternate" content="${escapeHtml(meta.ogLocaleAlt)}" />`,
    `    <meta property="og:image" content="${escapeHtml(meta.ogImageUrl)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(meta.ogImageUrl)}" />`,
    `    <meta name="geo.region" content="PK-PB" />`,
    `    <meta name="geo.placename" content="Mandi Bahauddin" />`,
    `    <meta name="geo.position" content="32.5870;73.4912" />`,
    `    <meta name="ICBM" content="32.5870, 73.4912" />`,
    `    <link rel="canonical" href="${escapeHtml(meta.canonicalUrl)}" />`,
    `    <link rel="alternate" hreflang="ur-PK" href="${escapeHtml(meta.urUrl)}" />`,
    `    <link rel="alternate" hreflang="en-PK" href="${escapeHtml(meta.enUrl)}" />`,
    `    <link rel="alternate" hreflang="x-default" href="${escapeHtml(meta.xDefaultUrl)}" />`,
    preloadTag,
    `    <link rel="preconnect" href="https://fonts.googleapis.com" />`,
    `    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />`,
    `    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Noto+Sans+Arabic:wght@400;500;600;700;800&family=Public+Sans:wght@400;500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;0,8..60,700;1,8..60,400&display=swap" rel="stylesheet" />`,
    siteStylesheetTags,
    `    <noscript><style>.reveal{opacity:1!important;}.rule-draw{transform:scaleX(1)!important;}.page-loader{display:none!important;}.faq-panel{grid-template-rows:1fr!important;opacity:1!important;}</style></noscript>`,
    `    <script type="application/ld+json" id="al-asar-jsonld-dynamic">${JSON.stringify(jsonLd)}</script>`,
  ]
    .filter(Boolean)
    .join('\n');
}

function buildHtmlDocument(template, route, lang, origin) {
  const isUrdu = lang === 'ur';
  let html = template;

  // Set language & direction on <html>
  html = html.replace(/<html[^>]*>/i, `<html lang="${isUrdu ? 'ur-PK' : 'en-PK'}" dir="${isUrdu ? 'rtl' : 'ltr'}">`);

  // Preserve any Vite-bundled module scripts emitted into <head>
  const templateHeadMatch = template.match(/<head>([\s\S]*?)<\/head>/i);
  const bundledHeadScripts = templateHeadMatch
    ? [...templateHeadMatch[1].matchAll(/<script\b[^>]*type="module"[^>]*><\/script>/gi)]
        .map((m) => `    ${m[0].trim()}`)
        .join('\n')
    : '';

  // Replace entire <head> content with route-specific SEO tags
  const extraScripts = bundledHeadScripts ? `\n${bundledHeadScripts}` : '';
  html = html.replace(/<head>[\s\S]*?<\/head>/i, `<head>\n${buildHeadTags(route, lang, origin)}${extraScripts}\n  </head>`);

  // Localize preloader & skip link
  html = html.replace(
    /<a href="#main-content" class="skip-link" id="skip-link">[\s\S]*?<\/a>/i,
    `<a href="#main-content" class="skip-link" id="skip-link">${isUrdu ? 'مرکزی مواد پر جائیں' : 'Skip to main content'}</a>`
  );
  html = html.replace(/aria-label="العصر لاء فرم لوڈ ہو رہی ہے"/i, `aria-label="${isUrdu ? 'العصر لاء فرم لوڈ ہو رہی ہے' : 'Loading Al-Asar Law Firm'}"`);
  html = html.replace(/<span class="loader-title" id="loader-title">[\s\S]*?<\/span>/i, `<span class="loader-title" id="loader-title">${isUrdu ? 'العصر' : 'AL-ASAR'}</span>`);
  html = html.replace(
    /<p class="loader-caption" id="loader-caption">[\s\S]*?<\/p>/i,
    `<p class="loader-caption" id="loader-caption">${isUrdu ? 'آفس 396 · ڈسٹرکٹ کورٹس، منڈی بہاؤالدین' : 'Office 396 · District Courts, Mandi Bahauddin'}</p>`
  );

  // Inject real prerendered header, main content, and footer
  html = html.replace(
    /<header class="site-header" id="site-header"><\/header>/i,
    `<header class="site-header" id="site-header">${renderHeader(route, lang, false)}</header>`
  );
  html = html.replace(
    /<div id="main-content" class="main-outlet" tabindex="-1"><\/div>/i,
    `<div id="main-content" class="main-outlet" tabindex="-1">${renderMainFor(route, lang)}</div>`
  );
  html = html.replace(
    /<footer class="site-footer" id="site-footer"><\/footer>/i,
    `<footer class="site-footer" id="site-footer">${renderFooter(lang)}</footer>`
  );

  return html;
}

function build404Html(template, origin) {
  let html = template;
  html = html.replace(/<html[^>]*>/i, `<html lang="ur-PK" dir="rtl">`);
  html = html.replace(
    /<head>[\s\S]*?<\/head>/i,
    `<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <link rel="icon" href="/favicon.ico" />
    <title>صفحہ نہیں ملا (404) | العصر لاء فرم</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Noto+Sans+Arabic:wght@400;500;600;700;800&family=Public+Sans:wght@400;500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;0,8..60,700;1,8..60,400&display=swap" rel="stylesheet" />
${siteStylesheetTags}
  </head>`
  );
  html = html.replace(/<body[^>]*>/i, '<body>');
  html = html.replace(
    /<!-- Al-Asar Editorial Chambers Preloader -->[\s\S]*?(?=<div class="app-shell")/i,
    ''
  );
  html = html.replace(
    /<header class="site-header" id="site-header"><\/header>/i,
    `<header class="site-header" id="site-header">${renderHeader('home', 'ur', false)}</header>`
  );
  html = html.replace(
    /<div id="main-content" class="main-outlet" tabindex="-1"><\/div>/i,
    `<div id="main-content" class="main-outlet" tabindex="-1">
      <main>
        <section class="band bg-forest" style="min-height:60vh;display:flex;align-items:center;">
          <div class="container stack-lg">
            <p class="kicker kicker-mint font-mono">404</p>
            <h1 class="display-xl">مطلوبہ صفحہ دستیاب نہیں۔</h1>
            <p class="body-lg text-muted-dark">Page not found. The link you followed may have moved or does not exist.</p>
            <div class="btn-row">
              <a href="${escapeHtml(origin)}/ur" class="btn btn-mint">ہوم صفحہ (UR) ↙</a>
              <a href="${escapeHtml(origin)}/en" class="btn btn-outline-dark">Home (EN) ↗</a>
            </div>
          </div>
        </section>
      </main>
    </div>`
  );
  html = html.replace(
    /<footer class="site-footer" id="site-footer"><\/footer>/i,
    `<footer class="site-footer" id="site-footer">${renderFooter('ur')}</footer>`
  );
  html = html.replace(/<script type="module" src="\/js\/app\.js"><\/script>/i, '');
  return html;
}

function buildSitemapXml(origin) {
  const priorities = {
    home: '1.0',
    expertise: '0.9',
    contact: '0.9',
    about: '0.8',
    team: '0.8',
    credentials: '0.7',
  };

  const entries = VALID_ROUTES.flatMap((route) => {
    const urPath = buildRoutePath(route, 'ur');
    const enPath = buildRoutePath(route, 'en');
    const priority = priorities[route] || '0.7';
    return [urPath, enPath].map((currentPath) => `  <url>
    <loc>${escapeHtml(origin + currentPath)}</loc>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="ur-PK" href="${escapeHtml(origin + urPath)}" />
    <xhtml:link rel="alternate" hreflang="en-PK" href="${escapeHtml(origin + enPath)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(origin + urPath)}" />
  </url>`);
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;
}

function writeFile(targetPath, content) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, content, 'utf8');
}

function main() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('[prerender] dist/index.html not found. Run `vite build` first.');
    process.exit(1);
  }

  const origin = resolveSiteUrl();
  const template = fs.readFileSync(templatePath, 'utf8');

  let count = 0;
  for (const lang of ['ur', 'en']) {
    for (const route of VALID_ROUTES) {
      const routePath = buildRoutePath(route, lang); // e.g. /ur, /ur/about, /en, /en/about
      const outFile = path.join(distDir, routePath.slice(1), 'index.html');
      const doc = buildHtmlDocument(template, route, lang, origin);
      writeFile(outFile, doc);
      count++;
    }
  }

  // Root "/" serves the prerendered Urdu Home page immediately (zero redirect delay)
  writeFile(templatePath, buildHtmlDocument(template, 'home', 'ur', origin));

  // Branded 404 page
  writeFile(path.join(distDir, '404.html'), build404Html(template, origin));

  // Production sitemap.xml & robots.txt with absolute URLs
  writeFile(path.join(distDir, 'sitemap.xml'), buildSitemapXml(origin));
  writeFile(
    path.join(distDir, 'robots.txt'),
    `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`
  );

  console.log(`[prerender] Generated ${count} localized HTML pages + /, 404.html, sitemap.xml & robots.txt (${origin})`);
}

main();
