import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VALID_ROUTES } from '../public/js/data.js';
import { buildRoutePath } from '../public/js/seo.js';
import { renderSideDrawer } from '../public/js/views.js';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const read = (name) => fs.readFileSync(path.join(dist, name), 'utf8');
const attribute = (tag, name) => tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1];
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map((m) => m[0]);
const findTag = (html, name, key, value) => tags(html, name).find((tag) => attribute(tag, key) === value);
const paths = ['ur', 'en'].flatMap((lang) => VALID_ROUTES.map((route) => buildRoutePath(route, lang)));
let origin;

for (const lang of ['ur', 'en']) {
  for (const route of VALID_ROUTES) {
    const routePath = buildRoutePath(route, lang);
    const html = read(`${routePath.slice(1)}/index.html`);
    assert.ok(html.includes(`lang="${lang}-PK" dir="${lang === 'ur' ? 'rtl' : 'ltr'}"`), routePath);
    assert.ok(html.includes('<main'), `${routePath}: missing main content`);
    assert.ok(html.includes('src="/js/app.js"'), `${routePath}: missing app module`);
    if (route === 'home') {
      const diagonal = lang === 'ur' ? 'M18 18 6 6m0 0v11m0-11h11' : 'M6 18 18 6m0 0H7m11-0v11';
      assert.ok(html.includes(`d="${diagonal}"`), `${routePath}: incorrect arrow direction`);
      const drawer = renderSideDrawer(route, lang);
      const forward = lang === 'ur' ? 'M19 12H5m0 0 6 6m-6-6 6-6' : 'M5 12h14m0 0-6-6m6 6-6 6';
      assert.ok(drawer.includes(`d="${forward}"`), `${routePath}: incorrect drawer direction`);
    }
    assert.ok(/<title>[^<]+<\/title>/.test(html), `${routePath}: missing title`);
    assert.ok(attribute(findTag(html, 'meta', 'name', 'description') || '', 'content'), `${routePath}: missing description`);
    const canonical = attribute(findTag(html, 'link', 'rel', 'canonical') || '', 'href');
    assert.ok(canonical, `${routePath}: missing canonical`);
    origin ??= new URL(canonical).origin;
    assert.equal(canonical, origin + routePath);
    for (const [hreflang, targetLang] of [['ur-PK', 'ur'], ['en-PK', 'en'], ['x-default', 'ur']]) {
      const alternate = findTag(html, 'link', 'hreflang', hreflang);
      assert.equal(attribute(alternate || '', 'href'), origin + buildRoutePath(route, targetLang));
    }
    const ld = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
    assert.ok(ld, `${routePath}: missing structured data`);
    const data = JSON.parse(ld[1]);
    assert.ok(Array.isArray(data) && data[0]['@graph'], `${routePath}: invalid structured data`);
    for (const tag of [...tags(html, 'img'), ...tags(html, 'script'), ...tags(html, 'link')]) {
      const url = attribute(tag, 'src') || attribute(tag, 'href');
      if (url?.startsWith('/') && !url.startsWith('//') && !paths.includes(url)) {
        assert.ok(fs.existsSync(path.join(dist, url.split(/[?#]/)[0])), `${routePath}: missing ${url}`);
      }
    }
    for (const tag of tags(html, 'a')) {
      const href = attribute(tag, 'href');
      if (href?.startsWith('/')) {
        assert.ok(paths.includes(href.split(/[?#]/)[0]), `${routePath}: unknown route ${href}`);
      }
    }
    console.log(`PASS ${routePath}`);
  }
}

const sitemap = read('sitemap.xml');
for (const routePath of paths) {
  assert.ok(sitemap.includes(`<loc>${origin + routePath}</loc>`), `Sitemap missing ${routePath}`);
}
assert.equal((sitemap.match(/<loc>/g) || []).length, paths.length);
assert.ok(read('robots.txt').includes(`Sitemap: ${origin}/sitemap.xml`));
assert.ok(read('index.html').includes('dir="rtl"'));
assert.ok(read('404.html').includes('404'));
console.log(`PASS sitemap, robots.txt, root and 404 (${origin})`);
