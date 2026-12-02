import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs/promises';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:4323';
const browser = await chromium.launch({ headless: true });
try {
  const wave = await fs.readFile(new URL('../public/assets/theme-toggle.wav', import.meta.url));
  let peak = 0;
  for (let index = 44; index < wave.length; index += 2) peak = Math.max(peak, Math.abs(wave.readInt16LE(index)) / 32768);
  assert(peak > .15 && peak < .161, 'Sound must be audible but intrinsically quiet.');
  for (const touch of [false, true]) {
    const context = await browser.newContext({
      viewport: { width: touch ? 390 : 1440, height: 900 }, hasTouch: touch, isMobile: touch
    });
    await context.addInitScript(() => {
      window.soundPlays = [];
      window.soundEnds = 0;
      const original = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        window.soundPlays.push({ source: this.src, volume: this.volume, audio: this });
        this.addEventListener('ended', () => window.soundEnds++, { once: true });
        return original.call(this);
      };
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(origin);
    const button = page.getByRole('button', { name: 'Dark theme', exact: true });
    await button.waitFor();
    assert.equal(await page.evaluate(() => window.soundPlays.length), 0);
    if (touch) await button.tap(); else await button.click();
    await page.waitForFunction(() => window.soundEnds === 1);
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-theme-transition'));
    const playback = await page.evaluate(() => ({
      volume: window.soundPlays[0].volume,
      duration: window.soundPlays[0].audio.duration,
      error: window.soundPlays[0].audio.error,
      theme: document.documentElement.dataset.theme
    }));
    assert.equal(playback.theme, 'dark');
    assert.equal(playback.volume, 1);
    assert(Math.abs(playback.duration - .075) < .001);
    assert.equal(playback.error, null);
    await button.focus();
    await page.keyboard.press('Space');
    await page.waitForFunction(() => window.soundEnds === 2);
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-theme-transition'));
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
    await page.reload();
    await button.waitFor();
    assert.equal(await page.evaluate(() => window.soundPlays.length), 0);
    await button.evaluate(el => { el.click(); el.click(); });
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-theme-transition'));
    assert.equal(await page.evaluate(() => window.soundPlays.length), 1);
    assert.deepEqual(errors, []);
    await context.close();
    console.log(`${touch ? 'Touch' : 'Mouse'}: real 75ms playback, quiet waveform, keyboard activation, silent reload, and one cue per accepted toggle pass.`);
  }
  for (const unavailable of [false, true]) {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    await context.addInitScript(flag => {
      if (flag) window.Audio = undefined;
      else HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('Playback denied', 'NotAllowedError'));
    }, unavailable);
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(origin);
    await page.getByRole('button', { name: 'Dark theme', exact: true }).click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    await page.waitForTimeout(100);
    assert.deepEqual(errors, []);
    await context.close();
  }
  console.log('Denied or unsupported audio leaves the theme toggle working without browser errors.');
} finally {
  await browser.close();
}
