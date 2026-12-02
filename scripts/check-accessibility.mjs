import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import AxeBuilder from '@axe-core/playwright';
import { publicRoutes } from '../src/data/site.ts';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ headless: true });
const report = [];
try {
  for (const width of [390, 1440]) for (const theme of ['light', 'dark']) for (const route of publicRoutes) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    await context.addInitScript(value => { localStorage.setItem('portfolio-theme', value); }, theme);
    const page = await context.newPage();
    await page.goto((process.env.PREVIEW_URL || 'http://127.0.0.1:4323') + route);
    await page.locator('[data-theme-toggle]').waitFor({ state: 'visible' });
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    report.push({ route, width, theme, violations: result.violations.map(({ id, impact, nodes }) => ({ id, impact, elements: nodes.map(node => node.target) })) });
    console.log(`${width}px ${theme} ${route}: ${result.violations.length} accessibility violations`);
    await context.close();
  }
  await fs.mkdir('output/accessibility-review', { recursive: true });
  await fs.writeFile('output/accessibility-review/results.json', JSON.stringify(report, null, 2));
  assert(report.every(entry => entry.violations.length === 0), 'Review accessibility violations in output/accessibility-review/results.json');
} finally { await browser.close(); }
