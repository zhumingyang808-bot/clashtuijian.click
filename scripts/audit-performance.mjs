import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import lighthouse from 'lighthouse';
import { createStaticServer } from './serve-static.mjs';
import { DIST_PROD, writeReport } from './audit-utils.mjs';
import { median } from '../src/lib/stats.mjs';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TARGETS = [
  { name: 'home', path: '/' },
  { name: 'ranking', path: '/ranking/' },
  { name: 'brand-kuaili', path: '/brands/kuaili/' },
  { name: 'article-pillar', path: '/guides/2027-clash-airport-outlook/' },
];

const RUNS = 3;
const DEBUG_PORT = 9231;

async function waitForChrome(port) {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Chrome remote debugging did not start in time');
}

const server = createStaticServer(DIST_PROD);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ct-lh-'));
const chromeProc = spawn(
  CHROME_PATH,
  [
    '--headless=new',
    `--remote-debugging-port=${DEBUG_PORT}`,
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

try {
  await waitForChrome(DEBUG_PORT);
  const summary = [];
  for (const t of TARGETS) {
    for (const formFactor of ['desktop', 'mobile']) {
      const scores = { perf: [], a11y: [], bp: [], seo: [], lcp: [], cls: [] };
      for (let i = 0; i < RUNS; i++) {
        const runner = await lighthouse(`${base}${t.path}`, {
          port: DEBUG_PORT,
          output: 'json',
          logLevel: 'error',
          onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
          formFactor,
          screenEmulation:
            formFactor === 'desktop'
              ? { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }
              : { mobile: true, width: 390, height: 844, deviceScaleFactor: 2, disabled: false },
          throttlingMethod: 'provided',
        });
        const lhr = runner.lhr;
        scores.perf.push(Math.round((lhr.categories.performance.score || 0) * 100));
        scores.a11y.push(Math.round((lhr.categories.accessibility.score || 0) * 100));
        scores.bp.push(Math.round((lhr.categories['best-practices'].score || 0) * 100));
        scores.seo.push(Math.round((lhr.categories.seo.score || 0) * 100));
        scores.lcp.push(Math.round(lhr.audits['largest-contentful-paint']?.numericValue || 0));
        scores.cls.push(Number((lhr.audits['cumulative-layout-shift']?.numericValue || 0).toFixed(4)));
      }
      const row = {
        page: t.name,
        formFactor,
        runs: RUNS,
        performance: median(scores.perf),
        accessibility: median(scores.a11y),
        bestPractices: median(scores.bp),
        seo: median(scores.seo),
        lcpMs: median(scores.lcp),
        cls: median(scores.cls),
      };
      summary.push(row);
      console.log(
        `  ${row.page.padEnd(15)} ${row.formFactor.padEnd(7)} Perf=${row.performance} A11y=${row.accessibility} BP=${row.bestPractices} SEO=${row.seo} LCP=${row.lcpMs}ms CLS=${row.cls}`,
      );
    }
  }

  const passed = summary.every(
    (s) => s.performance >= 90 && s.accessibility >= 95 && s.bestPractices >= 95 && s.seo >= 95 && s.cls <= 0.1,
  );
  writeReport('audit-performance.json', { runsPerTarget: RUNS, summary, passed });
  console.log(`[AUDIT-PERFORMANCE] passed=${passed}`);
} finally {
  chromeProc.kill();
  server.close();
  setTimeout(() => {
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore cleanup lock
    }
  }, 300);
}
