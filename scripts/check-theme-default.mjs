import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { publicRoutes } from '../src/data/site.ts';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:4323';
const browser = await chromium.launch({ headless: true });
try {
  for (const colorScheme of ['light', 'dark']) {
    const context = await browser.newContext({ colorScheme, reducedMotion: 'reduce' });
    await context.addInitScript(() => {
      window.firstThemePaint = new Promise(resolve => {
        function sample() {
          if (!document.body) return requestAnimationFrame(sample);
          resolve({ theme: document.documentElement.dataset.theme, background: getComputedStyle(document.body).backgroundColor });
        }
        requestAnimationFrame(sample);
      });
    });
    const page = await context.newPage();
    for (const route of publicRoutes) {
      await page.goto(origin + route);
      assert.deepEqual(await page.evaluate(() => window.firstThemePaint), { theme: 'light', background: 'rgb(255, 255, 255)' });
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
    }
    await page.emulateMedia({ colorScheme: colorScheme === 'light' ? 'dark' : 'light' });
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
    await page.getByRole('button', { name: 'Dark theme', exact: true }).click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    await page.reload();
    assert.equal((await page.evaluate(() => window.firstThemePaint)).theme, 'dark');
    await page.goto(origin + '/about/');
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    const other = await context.newPage();
    await other.goto(origin);
    await other.evaluate(() => localStorage.removeItem('portfolio-theme'));
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
    await page.evaluate(() => localStorage.setItem('portfolio-theme', 'invalid'));
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
    await context.close();
    console.log(`Light first paint on all ${publicRoutes.length} pages with ${colorScheme} system appearance; saved dark preference, navigation, and storage reset pass.`);
  }
  const blocked = await browser.newContext({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await blocked.addInitScript(() => {
    Storage.prototype.getItem = Storage.prototype.setItem = () => { throw new DOMException('Unavailable', 'SecurityError'); };
  });
  const page = await blocked.newPage();
  await page.goto(origin);
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
  await page.getByRole('button', { name: 'Dark theme', exact: true }).click();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await blocked.close();
  console.log('Blocked storage still defaults to light and leaves the theme toggle working.');
} finally {
  await browser.close();
}
