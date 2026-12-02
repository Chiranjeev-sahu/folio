import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const report = [];
const output = process.env.PERFORMANCE_OUTPUT || 'output/performance-review';
const runs = Number(process.env.PERFORMANCE_RUNS || 5);
assert(Number.isInteger(runs) && runs > 0, 'PERFORMANCE_RUNS must be a positive integer');
await fs.mkdir(output, { recursive: true });
for (let run = 1; run <= runs; run++) for (const [name, origin] of [['baseline', process.env.BASELINE_URL || 'http://127.0.0.1:4324'], ['next', process.env.PREVIEW_URL || 'http://127.0.0.1:4323']]) {
  const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless', '--no-sandbox', '--disable-dev-shm-usage'] });
  try {
    const result = await lighthouse(origin, { port: chrome.port, output: 'html', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] });
    if (!result) throw new Error('Lighthouse did not return a report');
    assert(!result.lhr.runtimeError, result.lhr.runtimeError?.message);
    const requests = result.lhr.audits['network-requests'].details?.items || [];
    const failedRequests = requests.filter(request => request.statusCode >= 400 || request.failed);
    assert.equal(failedRequests.length, 0, `Failed resource requests: ${JSON.stringify(failedRequests)}`);
    assert.equal(result.lhr.audits['http-status-code'].score, 1, 'Document must return a successful status');
    assert(result.lhr.audits['largest-contentful-paint'].numericValue > 0, 'Page must render its main content');
    await fs.writeFile(`${output}/${name}-${run}.html`, result.report);
    const { categories, audits } = result.lhr;
    const entry = { name, run, failedRequests: failedRequests.length, scores: Object.fromEntries(Object.entries(categories).map(([id, category]) => [id, Math.round((category.score || 0) * 100)])), lcp: audits['largest-contentful-paint'].numericValue, cls: audits['cumulative-layout-shift'].numericValue, tbt: audits['total-blocking-time'].numericValue, bytes: audits['total-byte-weight'].numericValue };
    report.push(entry);
    console.log(JSON.stringify(entry));
    await fs.writeFile(`${output}/results.json`, JSON.stringify(report, null, 2));
  } finally { await chrome.kill(); }
}
