import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ headless: true });
const baseline = process.env.BASELINE_URL || 'http://127.0.0.1:4324';
const candidate = process.env.PREVIEW_URL || 'http://127.0.0.1:4323';
const report = [];
try {
  for (const width of [390, 1440]) for (const route of ['/', '/work/ai-gtm-engine/', '/work/ai-powered-outbound/', '/work/speed-to-lead/']) {
    const captures = [];
    for (const origin of [baseline, candidate]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'no-preference' });
      await context.addInitScript(() => { Math.random = () => .5; });
      const page = await context.newPage();
      await page.goto(origin + route);
      await page.locator('[data-theme-toggle]').waitFor({ state: 'visible' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(100);
      const rules = await page.evaluate(() => {
        const properties = ['animationName', 'animationDuration', 'animationDelay', 'animationTimingFunction', 'animationFillMode', 'transitionProperty', 'transitionDuration', 'transitionDelay', 'transitionTimingFunction'];
        return [...document.querySelectorAll('.site-header *, .hero-print *, .project-card, .project-visual *, .reveal, .scenario-lab *, .site-footer *')]
          .filter(el => !el.classList.contains('scenario-indicator'))
          .map(el => ({ element: `${el.tagName}.${el.getAttribute('class') || ''}`, motion: Object.fromEntries(properties.map(property => [property, getComputedStyle(el)[property]])) }));
      });
      let samples;
      if (route !== '/') {
        await page.locator('.scenario-lab').scrollIntoViewIfNeeded();
        await page.waitForTimeout(400);
        await page.locator('.scenario-options label').nth(2).click();
        await page.waitForTimeout(40);
        samples = await page.locator('.scenario-indicator').evaluate(el => {
          const animations = el.getAnimations();
          if (!animations.length) throw new Error('Scenario indicator did not animate');
          animations.forEach(animation => animation.pause());
          return [0, 75, 150, 225, 299].map(time => {
            animations.forEach(animation => { animation.currentTime = time; });
            const style = getComputedStyle(el), matrix = new DOMMatrix(style.transform);
            return { time, values: [matrix.m41, matrix.m42, parseFloat(style.width), parseFloat(style.height)] };
          });
        });
      }
      captures.push({ rules, samples });
      await context.close();
    }
    assert.deepEqual(captures[1].rules, captures[0].rules, `CSS motion changed: ${route} at ${width}`);
    if (captures[0].samples) captures[0].samples.forEach((sample, index) => sample.values.forEach((value, column) => {
      const migrated = captures[1].samples[index].values[column];
      assert(Math.abs(value - migrated) < .06, `Indicator curve changed: ${route} at ${width}, ${sample.time}ms: ${value} vs ${migrated}`);
    }));
    report.push({ route, width, motionElements: captures[0].rules.length, indicatorSamples: captures[0].samples?.length || 0 });
    console.log(`Exact CSS motion rules and matching indicator trajectory: ${width}px ${route}`);
  }
  await fs.mkdir('output/motion-review', { recursive: true });
  await fs.writeFile('output/motion-review/results.json', JSON.stringify({ passed: true, report }, null, 2));
} finally { await browser.close(); }
