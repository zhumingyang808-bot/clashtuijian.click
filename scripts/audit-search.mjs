import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { createStaticServer } from './serve-static.mjs';
import { DIST_PROD, writeReport } from './audit-utils.mjs';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const QUERIES = [
  'Clash机场推荐',
  'Clash节点推荐',
  'Clash订阅',
  '快狸',
  '极连云',
  '机场优惠码',
  'Clash Verge Rev',
  'Shadowrocket',
  'IEPL',
  'IPLC',
  '节点超时',
  '订阅更新失败',
];

const pfDir = path.join(DIST_PROD, 'pagefind');
if (!fs.existsSync(path.join(pfDir, 'pagefind.js'))) {
  console.error('[AUDIT-SEARCH] Missing dist-prod/pagefind/pagefind.js');
  process.exit(1);
}

const server = createStaticServer(DIST_PROD);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true });
try {
  const page = await browser.newPage();
  await page.goto(`${base}/`, { waitUntil: 'networkidle' });

  const results = [];
  for (const q of QUERIES) {
    const r = await page.evaluate(async (term) => {
      const pf = await import('/pagefind/pagefind.js');
      await pf.init();
      const search = await pf.search(term);
      const top5 = await Promise.all(search.results.slice(0, 5).map((item) => item.data()));
      return {
        term,
        totalHits: search.results.length,
        top5: top5.map((d) => ({ url: d.url, title: d.meta?.title || '' })),
      };
    }, q);
    results.push(r);
  }

  // Also test zero-hit query
  const zero = await page.evaluate(async () => {
    const pf = await import('/pagefind/pagefind.js');
    const search = await pf.search('不存在的随机词xyz998877');
    return search.results.length;
  });

  const failedQueries = results.filter((r) => r.totalHits === 0);
  const passed = failedQueries.length === 0 && zero === 0;
  const report = { queries: results, zeroHitCheck: zero, failedQueries, passed };
  writeReport('audit-search.json', report);
  console.log(
    `[AUDIT-SEARCH] tested=${QUERIES.length} zeroHits=${failedQueries.length} nonexistentHits=${zero} => ${passed ? 'PASS' : 'FAIL'}`,
  );
  if (!passed) process.exit(1);
} finally {
  await browser.close();
  server.close();
}
