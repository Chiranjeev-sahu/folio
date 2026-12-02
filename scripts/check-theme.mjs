import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import { publicRoutes } from '../src/data/site.ts';
import { projects } from '../src/data/content.ts';

// Use a locally available Playwright installation; no browser code ships to visitors.
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:4323';
const browser = await chromium.launch({ headless: true });
const errors = [], report = [];
await fs.mkdir('output/theme-review', { recursive: true });
const context = await browser.newContext({ colorScheme: 'dark', reducedMotion: 'reduce', viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
context.on('page', tab => tab.on('pageerror', error => errors.push(error.message)));
page.on('pageerror', error => errors.push(error.message));
page.on('response', response => {
  if (response.url().startsWith(origin) && response.status() >= 400 && !response.url().endsWith('/missing/')) errors.push(`${response.status()} ${response.url()}`);
});
const theme = () => page.locator('html').getAttribute('data-theme');
const toggle = () => page.getByRole('button', { name: 'Dark theme', exact: true });
async function visit(route) {
  await page.goto(origin + route);
  await page.evaluate(() => document.fonts.ready);
  await toggle().waitFor({ state: 'visible' });
}
async function assertTheme(expected) {
  await page.waitForFunction(value => document.documentElement.dataset.theme === value, expected);
  assert.equal(await toggle().getAttribute('aria-pressed'), String(expected === 'dark'));
  assert.equal(await page.locator('meta[name="theme-color"]').getAttribute('content'), expected === 'dark' ? '#101218' : '#ffffff');
}
async function capture(name) {
  // Exercise lazy assets through normal scrolling before capturing the whole page.
  for (const img of await page.locator('img[loading=lazy]:visible').all()) {
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(image => image.complete ? Promise.resolve() : new Promise(resolve => { image.onload = resolve; image.onerror = resolve; }));
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.screenshot({ path: `output/theme-review/${name}.png`, fullPage: true });
}

try {
  await visit('/');
  await assertTheme('light');
  await page.emulateMedia({ colorScheme: 'light' });
  await assertTheme('light');
  await page.emulateMedia({ colorScheme: 'dark' });
  await assertTheme('light');
  await toggle().click();
  await assertTheme('dark');
  await page.reload();
  await assertTheme('dark');
  await visit('/about/');
  await assertTheme('dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.emulateMedia({ colorScheme: 'dark' });
  await assertTheme('dark');
  const otherTab = await context.newPage();
  await otherTab.goto(origin + '/contact/');
  await otherTab.getByRole('button', { name: 'Dark theme' }).click();
  await assertTheme('light');
  await otherTab.close();
  report.push('Light default regardless of system appearance, explicit preference, reload, navigation, and cross-tab sync pass.');

  const routes = [...publicRoutes, '/explore/', '/missing/'];
  for (const mode of ['dark', 'light']) {
    if (await theme() !== mode) await toggle().click();
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
      for (const route of routes) {
        await visit(route);
        await assertTheme(mode);
        const layout = await page.evaluate(() => ({
          width: document.documentElement.clientWidth,
          scroll: document.documentElement.scrollWidth,
          missing: [...document.images].filter(img => img.complete && !img.naturalWidth).map(img => img.src)
        }));
        assert(layout.scroll <= layout.width + 1, `${mode} ${route} at ${width}px overflows: ${JSON.stringify(layout)}`);
        assert.deepEqual(layout.missing, [], `Broken images on ${route}`);
        if ([390, 1440].includes(width)) await capture(`${mode}-${width}-${route.split('/').filter(Boolean).at(-1) || 'home'}`);
      }
      console.log(`Passed ${mode} layouts at ${width}px.`);
    }
  }
  report.push('All 10 page layouts pass at 320, 390, 768, 1024, and 1440px in both themes.');

  await page.setViewportSize({ width: 390, height: 844 });
  for (const mode of ['dark', 'light']) {
    if (await theme() !== mode) await toggle().click();
    for (const project of projects) {
      await visit(`/work/${project.slug}/`);
      for (let index = 0; index < 3; index++) {
        await page.locator('.scenario-options label').nth(index).click();
        const answer = page.locator(`.scenario-answer[data-samples="${index}"]`);
        assert.equal(await answer.getAttribute('aria-hidden'), 'false');
        assert.equal(await page.locator('.scenario-answer[aria-hidden=false]').count(), 1);
        if (index > 0) assert(await page.locator('[data-scenario-status]').textContent());
        if (mode === 'dark') await page.locator('.case-cover').screenshot({ path: `output/theme-review/${project.theme}-scenario-${index}.png` });
      }
      const cover = page.locator('.case-player-cover');
      await cover.scrollIntoViewIfNeeded();
      assert.equal(await cover.locator(mode === 'dark' ? '.poster-dark' : '.poster-light').isVisible(), true);
      // Validate embed creation without sending a request to the external video service.
      await page.route('https://www.loom.com/embed/**', route => route.fulfill({ body: '<html><body>Walkthrough preview</body></html>', contentType: 'text/html' }));
      await cover.click();
      assert.equal(await page.locator('.case-player iframe').count(), 1);
    }
    await visit('/work/');
    await page.getByRole('button', { name: 'Outbound', exact: true }).click();
    assert.equal(await page.locator('.project-card:visible').count(), 1);
    assert.equal(await page.locator('.project-card:visible').getAttribute('data-category'), 'outbound');
    await page.getByRole('button', { name: 'All work', exact: true }).click();
    assert.equal(await page.locator('.project-card:visible').count(), 3);
    await visit('/explore/');
    for (const variant of ['Workbench', 'Editorial']) {
      await page.getByRole('button', { name: variant, exact: true }).click();
      await page.locator('[data-scenario]').waitFor();
      for (const [sample, state] of [['missing', 'hold'], ['invalid', 'fail'], ['qualified', 'pass']]) {
        await page.locator('[data-scenario]').selectOption(sample);
        assert.equal(await page.locator('[data-qualification]').getAttribute('data-state'), state);
      }
    }
  }
  report.push('Every case-study sample, both archived demos, all project filters, and walkthrough controls pass in both themes.');

  if (await theme() !== 'dark') await toggle().click();
  await visit('/');
  const menu = page.locator('.menu-toggle');
  await menu.click();
  assert.equal(await page.locator('main').evaluate(el => el.inert), true);
  await toggle().click();
  await assertTheme('light');
  assert.equal(await menu.getAttribute('aria-expanded'), 'true');
  await menu.focus();
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press('Tab');
    assert(await page.evaluate(() => document.activeElement.closest('.site-header') !== null), 'Focus escaped the open mobile menu');
  }
  await page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.equal(await menu.evaluate(el => el === document.activeElement), true);
  await toggle().focus();
  await page.keyboard.press('Space');
  await assertTheme('dark');
  await page.keyboard.press('Enter');
  await assertTheme('light');
  report.push('Mobile menu focus containment, theme access while open, Escape, and keyboard toggle activation pass.');

  await visit('/contact/');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copy email address' }).click();
  await page.waitForFunction(() => document.querySelector('[data-copy-status]').textContent === 'Email copied');
  assert.equal(await page.locator('[data-copy-status]').textContent(), 'Email copied');
  await toggle().click();
  assert.equal(await page.locator('[data-copy-status]').textContent(), 'Email copied');
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('body').evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(255, 255, 255)');
  assert.equal(await toggle().isVisible(), false);
  await page.emulateMedia({ media: 'screen', reducedMotion: 'reduce' });
  assert.equal(await toggle().evaluate(el => getComputedStyle(el).transitionDuration), '0s');
  report.push('Copy-email feedback survives theme changes; print uses white paper; reduced motion disables toggle motion.');

  const blocked = await browser.newContext({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await blocked.addInitScript(() => {
    Storage.prototype.getItem = Storage.prototype.setItem = () => { throw new DOMException('Storage unavailable', 'SecurityError'); };
  });
  const blockedPage = await blocked.newPage();
  await blockedPage.goto(origin);
  await blockedPage.getByRole('button', { name: 'Dark theme' }).click();
  assert.equal(await blockedPage.locator('html').getAttribute('data-theme'), 'dark');
  await blocked.close();
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const noJsPage = await noJs.newPage();
  await noJsPage.goto(origin);
  assert.equal(await noJsPage.locator('h1').isVisible(), true);
  assert.equal(await noJsPage.locator('[data-theme-toggle]').isVisible(), false);
  for (const project of projects) {
    await noJsPage.goto(origin + `/work/${project.slug}/`);
    await noJsPage.locator('.scenario-options label').nth(2).click();
    const answer = noJsPage.locator('.scenario-answer[data-samples="2"]');
    assert.equal(await answer.isVisible(), true);
    assert.equal(await answer.getAttribute('aria-hidden'), null);
  }
  await noJs.close();
  await visit('/work/ai-gtm-engine/');
  await page.locator('.scenario-options label').nth(2).click();
  await page.goto(origin + '/about/');
  await page.goBack();
  await page.locator('.scenario-choices.has-indicator').waitFor();
  const restored = await page.locator('.scenario-options input:checked').inputValue();
  assert.equal(await page.locator(`.scenario-answer[data-samples="${restored}"]`).getAttribute('aria-hidden'), 'false');
  report.push('Blocked storage, JavaScript-disabled content and case samples, and browser-history restoration pass.');

  assert.deepEqual(errors, [], 'Browser errors or missing local assets');
  report.push('No uncaught browser errors or missing local assets.');
  await fs.writeFile('output/theme-review/results.json', JSON.stringify({ passed: true, report }, null, 2));
  console.log(report.join('\n'));
} finally {
  await browser.close();
}
