import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ headless: true });
const baseline = process.env.BASELINE_URL || 'http://127.0.0.1:4324';
const candidate = process.env.PREVIEW_URL || 'http://127.0.0.1:4323';
const routes = process.env.VISUAL_ROUTES ? process.env.VISUAL_ROUTES.split(',') : ['/', '/work/', '/services/', '/about/', '/contact/', '/work/ai-gtm-engine/', '/work/ai-powered-outbound/', '/work/speed-to-lead/', '/missing/'];
const widths = (process.env.VISUAL_WIDTHS || '390,768,1440').split(',').map(Number);
const report = [], errors = [];
const output = process.env.VISUAL_OUTPUT || 'output/visual-comparison';
await fs.mkdir(output, { recursive: true });
try {
  for (const width of widths) for (const theme of ['light', 'dark']) for (const route of routes) {
    const label = `${width}-${theme}-${route.split('/').filter(Boolean).at(-1) || 'home'}`;
    const captures = [];
    for (const [name, origin] of [['baseline', baseline], ['next', candidate]]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
      await context.addInitScript(value => { localStorage.setItem('portfolio-theme', value); Math.random = () => .5; }, theme);
      const page = await context.newPage();
      page.on('pageerror', error => errors.push(`${name} ${route}: ${error.message}`));
      page.on('console', message => { if (message.type() === 'error' && /hydration|didn't match|mismatch/i.test(message.text())) errors.push(`${name} ${route}: ${message.text()}`); });
      await page.goto(origin + route);
      await page.locator('[data-theme-toggle]').waitFor({ state: 'visible' });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map(async image => { image.loading = 'eager'; try { await image.decode(); } catch {} }));
      });
      if (route === '/explore/') {
        await page.locator('[data-scenario]').waitFor();
        await page.locator('.proto-picker[data-ready]').waitFor();
        await page.waitForTimeout(200);
        // The archived picker overlaps the fixed blur; settle its compositor surface before measuring.
        await page.screenshot({ fullPage: true, animations: 'disabled' });
      }
      const geometry = await page.evaluate(() => [...document.querySelectorAll('.site-header,main>*,.project-card,.study-window,.tools-section,.scenario-lab,.case-layout,.case-body>*,.site-footer')].map(el => {
        const rect = el.getBoundingClientRect();
        return { name: el.tagName + '.' + el.className, x: rect.x, y: rect.y, width: rect.width, height: rect.height };
      }));
      const png = await page.screenshot({ path: `${output}/${label}-${name}.png`, fullPage: true, animations: 'disabled' });
      captures.push({ png: PNG.sync.read(png), geometry });
      await context.close();
    }
    const [a, b] = captures;
    let differingPixels = null;
    if (a.png.width === b.png.width && a.png.height === b.png.height) {
      const diff = new PNG({ width: a.png.width, height: a.png.height });
      differingPixels = pixelmatch(a.png.data, b.png.data, diff.data, a.png.width, a.png.height, { threshold: .05, includeAA: true });
      if (differingPixels) await fs.writeFile(`${output}/${label}-diff.png`, PNG.sync.write(diff));
    }
    const geometryDifferences = a.geometry.flatMap((original, index) => JSON.stringify(original) === JSON.stringify(b.geometry[index]) ? [] : [{ original, migrated: b.geometry[index] }]);
    const entry = { label, differingPixels, dimensions: [[a.png.width, a.png.height], [b.png.width, b.png.height]], geometryDifferences };
    report.push(entry);
    console.log(JSON.stringify({ label, differingPixels, geometryDifferences: geometryDifferences.length, dimensions: entry.dimensions }));
    await fs.writeFile(`${output}/results.json`, JSON.stringify({ report, errors }, null, 2));
  }
  if (report.some(entry => entry.differingPixels !== 0 || entry.geometryDifferences.length) || errors.length) process.exitCode = 1;
} finally { await browser.close(); }
