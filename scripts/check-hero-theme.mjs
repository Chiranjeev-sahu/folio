import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:4323';
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    for (const reducedMotion of ['reduce', 'no-preference']) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: 'light', reducedMotion, deviceScaleFactor: 1.5 });
      const page = await context.newPage();
      await page.goto(origin);
      await page.evaluate(() => document.fonts.ready);
      if (reducedMotion === 'no-preference') await page.waitForTimeout(1800);
      const measure = () => page.evaluate(() => Object.fromEntries([
        '.hero-print', '.print-art', '.print-art img', '.print-topline', '.print-copy',
        '.print-copy h1', '.print-copy>p', '.hero-actions', '.print-baseline'
      ].map(selector => {
        const rect = document.querySelector(selector).getBoundingClientRect();
        return [selector, [rect.x, rect.y, rect.width, rect.height]];
      })));
      const light = await measure();
      const toggle = page.getByRole('button', { name: 'Dark theme', exact: true });
      for (const theme of ['dark', 'light']) {
        await toggle.click();
        await page.waitForFunction(() => !document.documentElement.hasAttribute('data-theme-transition'));
        assert.equal(await page.locator('html').getAttribute('data-theme'), theme);
        assert.deepEqual(await measure(), light, `Hero moved or resized in ${theme} at ${width}px (${reducedMotion}).`);
      }
      const button = await toggle.evaluate(el => ({ width: el.offsetWidth, height: el.offsetHeight, radius: getComputedStyle(el).borderRadius }));
      assert.deepEqual(button, { width: 44, height: 44, radius: '50%' });
      await context.close();
    }
    console.log(`Hero, artwork, text, and controls keep identical geometry in both themes at ${width}px; circular toggle passes.`);
  }
} finally {
  await browser.close();
}
