import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:4322';
const browser = await chromium.launch({ headless: true });
const errors = [];
await fs.mkdir('output/theme-toggle', { recursive: true });
try {
  for (const width of [390, 1440]) {
    const context = await browser.newContext({ colorScheme: 'light', viewport: { width, height: 900 }, deviceScaleFactor: 1.5 });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(origin);
    const toggle = page.getByRole('button', { name: 'Dark theme', exact: true });
    await toggle.waitFor();
    await page.evaluate(() => {
      const root = document.documentElement, animate = root.animate.bind(root);
      root.animate = (frames, options) => {
        const animation = animate(frames, options);
        if (options.pseudoElement === '::view-transition-new(root)') {
          window.themeAnimation = animation;
          window.themeFrames = frames.clipPath;
          animation.pause();
          animation.currentTime = 200;
        }
        return animation;
      };
    });
    for (const mode of ['dark', 'light']) {
      const bounds = await toggle.boundingBox();
      await toggle.click();
      await page.waitForFunction(() => window.themeAnimation?.playState === 'paused');
      const snapshot = await page.evaluate(() => ({
        theme: document.documentElement.dataset.theme,
        frames: window.themeFrames,
        viewport: [innerWidth, innerHeight],
        mainName: getComputedStyle(document.querySelector('main')).viewTransitionName,
        headerName: getComputedStyle(document.querySelector('.site-header')).viewTransitionName,
        pressed: document.querySelector('[data-theme-toggle]').getAttribute('aria-pressed')
      }));
      assert.equal(snapshot.theme, mode);
      assert.equal(snapshot.pressed, String(mode === 'dark'));
      assert.equal(snapshot.mainName, 'none');
      assert.equal(snapshot.headerName, 'none');
      assert(snapshot.frames.every(frame => frame.startsWith('polygon(') && !frame.includes('px')));
      const [x, y] = snapshot.frames[0].match(/-?[\d.]+/g).map(Number);
      assert(Math.abs(x / 100 * snapshot.viewport[0] - (bounds.x + bounds.width / 2)) < .01);
      assert(Math.abs(y / 100 * snapshot.viewport[1] - (bounds.y + bounds.height / 2)) < .01);
      await page.screenshot({ path: `output/theme-toggle/diamond-${width}-${mode}-midpoint.png` });
      await page.evaluate(() => window.themeAnimation.play());
      await page.waitForFunction(() => !document.documentElement.hasAttribute('data-theme-transition'));
      assert.equal(await page.locator('html').getAttribute('data-theme'), mode);
      assert.equal(await page.locator('html').evaluate(el => el.style.getPropertyValue('--theme-clip-from')), '');
      // Clear the intercepted handle before starting the next transition.
      await page.evaluate(() => { window.themeAnimation = null; });
    }
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
    if (width === 390) {
      await page.locator('.menu-toggle').click();
      await toggle.click();
      await page.waitForFunction(() => !document.documentElement.hasAttribute('data-theme-transition'));
      assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'true');
      await page.keyboard.press('Escape');
    }
    // Rapid input is ignored while the reveal runs, then the control remains usable.
    await toggle.evaluate(button => { button.click(); button.click(); });
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-theme-transition'));
    const settled = await page.locator('html').getAttribute('data-theme');
    await toggle.focus();
    await page.keyboard.press('Space');
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-theme-transition'));
    assert.notEqual(await page.locator('html').getAttribute('data-theme'), settled);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await toggle.click();
    assert.equal(await page.locator('html').evaluate(el => el.hasAttribute('data-theme-transition')), false);
    assert.equal(await toggle.evaluate(el => getComputedStyle(el).transitionDuration), '0s');
    await context.close();
    console.log(`Diamond reveal, fractional scale, mobile menu, persistence, rapid input, keyboard, and reduced motion pass at ${width}px.`);
  }
  const fallback = await browser.newContext({ colorScheme: 'light' });
  await fallback.addInitScript(() => { document.startViewTransition = undefined; });
  const page = await fallback.newPage();
  await page.goto(origin);
  await page.getByRole('button', { name: 'Dark theme', exact: true }).click();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  assert.equal(await page.locator('html').evaluate(el => el.hasAttribute('data-theme-transition')), false);
  await fallback.close();
  assert.deepEqual(errors, []);
  console.log('Unsupported-browser fallback passes; no uncaught browser errors.');
} finally {
  await browser.close();
}
