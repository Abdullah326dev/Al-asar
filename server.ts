import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
// Reuse the exact same plain-JavaScript Vercel Serverless handlers locally
import enquiryHandler from './api/enquiry.js';
import healthHandler from './api/health.js';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

function getBaseUrl(req: Request): string {
  const envUrl = (process.env.SITE_URL || process.env.APP_URL || '').trim();
  if (envUrl && /^https?:\/\//i.test(envUrl) && !envUrl.includes('MY_APP_URL')) {
    return envUrl.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] === 'https' ? 'https' : req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000';
  return `${proto}://${Array.isArray(host) ? host[0] : host}`;
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers (script-src 'self' without unsafe-inline; iframe allowlist only for preview)
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

    if (IS_PROD) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }

    const csp = [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob:",
      "connect-src 'self' ws: wss:",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self' https://aistudio.google.com https://*.google.com https://*.run.app",
    ].join('; ');
    res.setHeader('Content-Security-Policy', csp);

    next();
  });

  // Strict JSON body limit
  app.use(express.json({ limit: '16kb', strict: true }));

  app.use((err: Error & { status?: number; type?: string }, _req: Request, res: Response, next: NextFunction) => {
    if (err.type === 'entity.parse.failed' || err.status === 400) {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }
    if (err.type === 'entity.too.large') {
      res.status(413).json({ ok: false, error: 'Request payload is too large.' });
      return;
    }
    next(err);
  });

  // Delegate API routes directly to the plain-JS Vercel Serverless handlers
  app.all('/api/health', (req: Request, res: Response) => {
    healthHandler(req, res);
  });

  app.all('/api/enquiry', async (req: Request, res: Response) => {
    try {
      await enquiryHandler(req, res);
    } catch {
      console.error('[server] Unexpected error in /api/enquiry');
      if (!res.headersSent) {
        res.status(500).json({
          ok: false,
          saved: false,
          error: 'Unable to save your enquiry right now. Please call 03187164200.',
        });
      }
    }
  });

  // Dynamic robots.txt & sitemap.xml for local preview (production Vercel serves prerendered dist files)
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const basePages = [
      { sub: '', priority: '1.0' },
      { sub: '/about', priority: '0.8' },
      { sub: '/expertise', priority: '0.9' },
      { sub: '/team', priority: '0.8' },
      { sub: '/credentials', priority: '0.7' },
      { sub: '/insights', priority: '0.8' },
      { sub: '/contact', priority: '0.9' },
    ];
    const urlsXml = basePages
      .flatMap((p) => [`/ur${p.sub}`, `/en${p.sub}`].map((urlPath) => ({ urlPath, p })))
      .map(
        ({ urlPath, p }) => `  <url>
    <loc>${baseUrl}${urlPath}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${p.priority}</priority>
    <xhtml:link rel="alternate" hreflang="ur-PK" href="${baseUrl}/ur${p.sub}" />
    <xhtml:link rel="alternate" hreflang="en-PK" href="${baseUrl}/en${p.sub}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/ur${p.sub}" />
  </url>`
      )
      .join('\n');

    res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlsXml}
</urlset>`);
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      const cleanPath = req.path.replace(/\/+$/, '') || '/';
      const candidate = path.resolve(distDir, cleanPath.slice(1), 'index.html');
      if (candidate.startsWith(distDir + path.sep) && fs.existsSync(candidate)) {
        res.sendFile(candidate);
        return;
      }
      const notFoundFile = path.join(distDir, '404.html');
      if (fs.existsSync(notFoundFile)) {
        res.status(404).sendFile(notFoundFile);
        return;
      }
      res.status(404).send('Page not found.');
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Al-Asar Law Firm server listening on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
