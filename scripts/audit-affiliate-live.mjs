import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { createStaticServer } from './serve-static.mjs';
import { DIST_PROD, writeReport } from './audit-utils.mjs';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

// 1. Low-frequency read-only HTTP check (including retry for Shandianshu)
const affSrc = fs.readFileSync(path.join(process.cwd(), 'src/data/affiliate.ts'), 'utf8');
const entries = [...affSrc.matchAll(/brandId:\s*'([^']+)',[\s\S]*?brandName:\s*'([^']+)',[\s\S]*?url:\s*'([^']+)',[\s\S]*?inviteCode:\s*'([^']+)'/g)].map(
  (m) => ({ brandId: m[1], brandName: m[2], url: m[3], inviteCode: m[4] }),
);

async function checkHttpOnce(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
    });
    return { status: res.status, finalUrl: res.url, note: res.status >= 200 && res.status < 400 ? 'reachable' : 'non200' };
  } catch (err) {
    return { status: null, finalUrl: null, note: `timeout_or_blocked: ${err.message}` };
  } finally {
    clearTimeout(t);
  }
}

const httpResults = [];
for (const e of entries) {
  let r = await checkHttpOnce(e.url, e.brandId === 'shandianshu' ? 15000 : 10000);
  if (r.status === null && e.brandId === 'shandianshu') {
    await new Promise((res) => setTimeout(res, 1500));
    r = await checkHttpOnce(e.url, 15000);
  }
  httpResults.push({ brandId: e.brandId, brandName: e.brandName, url: e.url, ...r });
  await new Promise((res) => setTimeout(res, 120));
}

// 2. Real headless Chrome read-only check from our own site's affiliate buttons (Top 6 + Hash routes)
const server = createStaticServer(DIST_PROD);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true });
const browserChecks = [];
const TOP_CHECK_IDS = ['kuaili', 'jilianyun', 'guangnianti', 'dalaoyun', 'guangsuyun', 'muguang'];

try {
  for (const id of TOP_CHECK_IDS) {
    const entry = entries.find((e) => e.brandId === id);
    const context = await browser.newContext({ viewport: { width: 1366, height: 800 } });
    const page = await context.newPage();
    try {
      await page.goto(`${base}/brands/${id}/`, { waitUntil: 'networkidle' });
      const popupPromise = context.waitForEvent('page', { timeout: 12000 });
      await page.locator(`a[data-affiliate-brand="${id}"]`).first().click();
      const popup = await popupPromise;
      await popup.waitForLoadState('domcontentloaded', { timeout: 15000 }).catch(() => {});
      await popup.waitForTimeout(2500);
      const finalUrl = popup.url();
      const info = await popup
        .evaluate((code) => {
          const textLen = (document.body?.innerText || '').trim().length;
          const inputs = [...document.querySelectorAll('input')];
          const hasForm = inputs.length > 0;
          const codePrefilled = inputs.some((el) => (el.value || '').includes(code));
          return {
            title: document.title,
            textLen,
            hasForm,
            codePrefilled,
            urlHasCode: location.href.includes(code),
          };
        }, entry.inviteCode)
        .catch(() => ({ title: '', textLen: 0, hasForm: false, codePrefilled: false, urlHasCode: finalUrl.includes(entry.inviteCode) }));
      browserChecks.push({
        brandId: id,
        brandName: entry.brandName,
        openedNewTab: true,
        finalUrl,
        ...info,
        redemptionTested: '未执行（遵循禁止注册/下单规范）',
      });
    } catch (err) {
      browserChecks.push({
        brandId: id,
        brandName: entry.brandName,
        openedNewTab: false,
        error: err.message,
      });
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}

const reachableCount = httpResults.filter((r) => r.status && r.status < 400).length;
const report = {
  checkedCount: httpResults.length,
  reachableCount,
  httpProtocolBrands: httpResults.filter((r) => r.url.startsWith('http://')).map((r) => r.brandName),
  shandianshuRetryResult: httpResults.find((r) => r.brandId === 'shandianshu'),
  topSixBrowserChecks: browserChecks,
  httpResults,
  passed: httpResults.length === 30,
};
writeReport('audit-affiliate-live.json', report);
console.log(
  `[AUDIT-AFFILIATE-LIVE] httpReachable=${reachableCount}/30 | topSixNewTabOpened=${browserChecks.filter((b) => b.openedNewTab).length}/6`,
);
