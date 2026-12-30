import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { publicRoutes as routes, siteOrigin } from '../src/data/site.ts';

let references = 0;
for (const route of routes) {
  const html = await fs.readFile(path.join('out', route, 'index.html'), 'utf8');
  assert(html.includes('<html lang="en"'), `Missing language: ${route}`);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `Heading count: ${route}`);
  assert(html.includes(`<link rel="canonical" href="${siteOrigin}${route}"`), `Canonical: ${route}`);
  assert(!/<meta name="robots" content="[^"]*noindex/.test(html), `Unexpected noindex: ${route}`);
  assert(/<meta name="description" content="[^"]+"/.test(html), `Missing description: ${route}`);
  for (const json of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json[1]);
  assert(html.includes('application/ld+json'), `Missing structured data: ${route}`);
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    await fs.access(path.join('out', decodeURIComponent(url), url.endsWith('/') ? 'index.html' : ''));
    references++;
  }
}
const sitemap = await fs.readFile('out/sitemap.xml', 'utf8');
assert.equal((sitemap.match(/<loc>/g) || []).length, routes.length);
assert(!sitemap.includes('/explore/') && !sitemap.includes('/colours/'));
const robots = await fs.readFile('out/robots.txt', 'utf8');
assert(robots.includes('Disallow: /explore/') && robots.includes(`Sitemap: ${siteOrigin}/sitemap.xml`));
assert((await fs.readFile('out/explore/index.html', 'utf8')).includes('noindex'));
assert((await fs.readFile('out/404.html', 'utf8')).includes('noindex'));
for (const asset of ['theme-toggle.wav', 'ultramarine-engraving-960.webp', 'ultramarine-engraving-1440.webp', 'footer-engraving-dark.svg', 'blocks/stairs.webp', 'blocks/stairs-small.webp', 'blocks/cube.webp', 'blocks/close.webp', 'blocks/your-piece.webp', 'blocks/loose-piece.webp']) await fs.access(`out/assets/${asset}`);
console.log(`${routes.length} prerendered pages verified; ${references} local references resolve; metadata, sitemap, robots, archives, and 404 checks pass.`);
