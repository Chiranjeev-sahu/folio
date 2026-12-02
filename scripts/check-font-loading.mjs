import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ headless: true });
try {
  for (const route of ['/', '/work/ai-gtm-engine/']) {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
    await page.goto((process.env.PREVIEW_URL || 'http://127.0.0.1:4323') + route);
    await page.evaluate(() => document.fonts.ready);
    const result = await page.evaluate(() => ({
      externalFontStylesheets: [...document.querySelectorAll('link[rel="stylesheet"]')].filter(link => new URL(link.href).pathname === '/fonts/fonts.css').length,
      fontRequests: performance.getEntriesByType('resource').filter(resource => resource.name.endsWith('.woff2')).map(resource => resource.name),
      earlyFonts: performance.getEntriesByType('resource').filter(resource => resource.initiatorType === 'link' && resource.name.endsWith('.woff2')).map(resource => new URL(resource.name).pathname),
      caslon: document.fonts.check('400 24px "Libre Caslon Text"', 'Chiranjeev'),
      jakarta: document.fonts.check('400 16px "Plus Jakarta Sans"', 'Research'),
    }));
    console.log(route, JSON.stringify(result));
    assert.equal(result.externalFontStylesheets, 0, 'Font definitions should not require a second blocking stylesheet');
    assert(result.caslon && result.jakarta, 'Approved fonts must load');
    assert(result.earlyFonts.includes('/fonts/caslon-1.woff2') && result.earlyFonts.includes('/fonts/jakarta-0.woff2'), 'Both primary fonts should be discovered from the initial document');
    assert.equal(new Set(result.fontRequests).size, result.fontRequests.length, 'A font should only download once');
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally { await browser.close(); }
