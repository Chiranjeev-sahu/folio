import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const report = [];
await fs.mkdir('output/performance-review', { recursive: true });
for (let run = 1; run <= 3; run++) for (const [name, origin] of [['baseline', process.env.BASELINE_URL || 'http://127.0.0.1:4324'], ['next', process.env.PREVIEW_URL || 'http://127.0.0.1:4323']]) {
  const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless', '--no-sandbox', '--disable-dev-shm-usage'] });
  try {
    const result = await lighthouse(origin, { port: chrome.port, output: 'html', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] });
    if (!result) throw new Error('Lighthouse did not return a report');
    await fs.writeFile(`output/performance-review/${name}-${run}.html`, result.report);
    const { categories, audits } = result.lhr;
    const entry = { name, run, scores: Object.fromEntries(Object.entries(categories).map(([id, category]) => [id, Math.round((category.score || 0) * 100)])), lcp: audits['largest-contentful-paint'].numericValue, cls: audits['cumulative-layout-shift'].numericValue, tbt: audits['total-blocking-time'].numericValue, bytes: audits['total-byte-weight'].numericValue };
    report.push(entry);
    console.log(JSON.stringify(entry));
    await fs.writeFile('output/performance-review/results.json', JSON.stringify(report, null, 2));
  } finally { await chrome.kill(); }
}
