import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { createStaticServer } from './serve-static.mjs';
import { DIST_PROD, REPORTS_DIR, writeReport } from './audit-utils.mjs';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const VIEWPORTS = [
  { name: '320x568', width: 320, height: 568 },
  { name: '360x800', width: 360, height: 800 },
  { name: '375x812', width: 375, height: 812 },
  { name: '390x844', width: 390, height: 844 },
  { name: '414x896', width: 414, height: 896 },
  { name: '430x932', width: 430, height: 932 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1024x768', width: 1024, height: 768 },
  { name: '1280x800', width: 1280, height: 800 },
  { name: '1366x768', width: 1366, height: 768 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
];

const PAGES_TO_CHECK = [
  '/',
  '/ranking/',
  '/brands/kuaili/',
  '/guides/2027-clash-airport-outlook/',
  '/compare/',
  '/coupons/',
  '/clients/',
];

const screenshotsDir = path.join(REPORTS_DIR, 'screenshots');
fs.mkdirSync(screenshotsDir, { recursive: true });

const server = createStaticServer(DIST_PROD);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true });

try {
  const consoleErrors = [];
  const failedRequests = [];
  const viewportResults = [];

  // 1. Test all 12 viewports on homepage + key templates
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push({ vp: vp.name, text: msg.text() });
    });
    page.on('pageerror', (err) => {
      consoleErrors.push({ vp: vp.name, text: err.message });
    });
    page.on('response', (res) => {
      if (res.status() >= 400 && !res.url().includes('non-existent')) {
        failedRequests.push({ vp: vp.name, url: res.url(), status: res.status() });
      }
    });

    const targetPaths = vp.width === 390 || vp.width === 1440 ? PAGES_TO_CHECK : ['/'];
    for (const p of targetPaths) {
      await page.goto(`${base}${p}`, { waitUntil: 'networkidle' });
      const metrics = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
        const h1 = document.querySelector('h1');
        const h1Rect = h1 ? h1.getBoundingClientRect() : null;
        const header = document.querySelector('header');
        const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
        const h1Hidden = h1Rect ? h1Rect.bottom < headerBottom : true;

        // Check dynamic DOM affiliate links
        const affNodes = [...document.querySelectorAll('a[data-affiliate-brand]')];
        const badAff = affNodes.filter((a) => {
          const rel = (a.getAttribute('rel') || '').split(/\s+/);
          return (
            a.getAttribute('target') !== '_blank' ||
            !rel.includes('sponsored') ||
            !rel.includes('nofollow') ||
            !rel.includes('noopener') ||
            !rel.includes('noreferrer')
          );
        }).length;

        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          overflow,
          h1Hidden,
          affCount: affNodes.length,
          badAff,
        };
      });
      viewportResults.push({ vp: vp.name, path: p, ...metrics });
    }

    // Capture required flagship screenshots
    if (vp.name === '1440x900') {
      await page.goto(`${base}/`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: path.join(screenshotsDir, 'home-desktop.png'), fullPage: false });
      await page.screenshot({ path: path.join(screenshotsDir, 'home-desktop-full.png'), fullPage: true });

      // Dark mode screenshot
      await page.click('.ct-theme-toggle');
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(screenshotsDir, 'home-dark.png'), fullPage: false });
      await page.click('.ct-theme-toggle');
      await page.waitForTimeout(200);

      // Ranking screenshot
      await page.goto(`${base}/ranking/`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: path.join(screenshotsDir, 'ranking-desktop.png'), fullPage: false });

      // Clients showcase screenshot (verify all 12 logos loaded)
      await page.goto(`${base}/clients/`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: path.join(screenshotsDir, 'clients-desktop.png'), fullPage: false });

      // AI tools showcase screenshot (verify all 7 logos loaded)
      await page.goto(`${base}/ai/`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: path.join(screenshotsDir, 'ai-desktop.png'), fullPage: false });

      // Brand archive screenshot
      await page.goto(`${base}/brands/kuaili/`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: path.join(screenshotsDir, 'brand-kuaili.png'), fullPage: false });

      // 3-column article screenshot
      await page.goto(`${base}/guides/2027-clash-airport-outlook/`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: path.join(screenshotsDir, 'article-3col.png'), fullPage: false });
    }
    if (vp.name === '390x844') {
      await page.goto(`${base}/`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: path.join(screenshotsDir, 'home-mobile.png'), fullPage: false });
    }

    await context.close();
  }

  // 2. Full VitePress SPA route-switching SEO integrity:
  // Home -> Ranking -> Brand -> Article -> Clients -> AI -> Back -> Forward -> Direct Reload
  const navCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const navPage = await navCtx.newPage();
  const routeSteps = [];

  async function snapSeo(label) {
    return await navPage.evaluate((lbl) => ({
      label: lbl,
      path: location.pathname,
      title: document.title,
      h1: document.querySelector('h1')?.textContent?.trim() || '',
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '',
      canonicalCount: document.querySelectorAll('link[rel="canonical"]').length,
      ogTitle: document.querySelector('meta[property="og:title"]')?.getAttribute('content') || '',
      desc: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
      jsonLdCount: document.querySelectorAll('script[type="application/ld+json"]').length,
      brokenImages: [...document.querySelectorAll('img')].filter((img) => img.complete && img.naturalWidth === 0).length,
    }), label);
  }

  await navPage.goto(`${base}/`, { waitUntil: 'networkidle' });
  routeSteps.push(await snapSeo('home'));

  await navPage.click('a[href="/ranking/"]');
  await navPage.waitForURL('**/ranking/**');
  await navPage.waitForTimeout(200);
  routeSteps.push(await snapSeo('ranking'));

  await navPage.click('a[href="/brands/kuaili/"]');
  await navPage.waitForURL('**/brands/kuaili/**');
  await navPage.waitForTimeout(200);
  routeSteps.push(await snapSeo('brand-kuaili'));

  await navPage.goto(`${base}/guides/2027-clash-airport-outlook/`, { waitUntil: 'networkidle' });
  routeSteps.push(await snapSeo('article'));

  await navPage.click('header a[href="/clients/"]');
  await navPage.waitForURL('**/clients/**');
  await navPage.waitForTimeout(300);
  routeSteps.push(await snapSeo('clients'));

  await navPage.goto(`${base}/ai/`, { waitUntil: 'networkidle' });
  await navPage.waitForTimeout(300);
  routeSteps.push(await snapSeo('ai'));

  await navPage.goBack({ waitUntil: 'networkidle' });
  await navPage.waitForTimeout(200);
  routeSteps.push(await snapSeo('back-to-clients'));

  await navPage.goForward({ waitUntil: 'networkidle' });
  await navPage.waitForTimeout(200);
  routeSteps.push(await snapSeo('forward-to-ai'));

  await navPage.reload({ waitUntil: 'networkidle' });
  await navPage.waitForTimeout(200);
  routeSteps.push(await snapSeo('reload-ai'));

  // Test 3D terminal mode switch + kl888 copy feedback
  await navPage.goto(`${base}/`, { waitUntil: 'networkidle' });
  await navPage.waitForTimeout(300);
  const beforeScreen = await navPage.textContent('.ct-oled-screen');
  await navPage.locator('.ct-chassis .ct-mech-key').nth(1).click();
  await navPage.waitForTimeout(250);
  const yearlyScreen = await navPage.textContent('.ct-oled-screen');
  await navPage.locator('.ct-chassis .ct-mech-key').nth(2).click();
  await navPage.waitForTimeout(250);
  const onetimeScreen = await navPage.textContent('.ct-oled-screen');
  await navPage.locator('.ct-chassis .ct-coupon-btn').click();
  await navPage.waitForTimeout(150);
  const couponBtnText = await navPage.locator('.ct-chassis .ct-coupon-btn').textContent();
  const couponCopiedOk = (couponBtnText || '').includes('kl888') && (couponBtnText || '').includes('已复制');
  const terminalInteractive =
    (beforeScreen || '').includes('17.60') &&
    (yearlyScreen || '').includes('森狸') &&
    (onetimeScreen || '').includes('狸王') &&
    couponCopiedOk;
  if (!terminalInteractive) {
    console.error('[DEBUG TERMINAL]', { beforeScreen, yearlyScreen, onetimeScreen, couponBtnText });
  }

  await navCtx.close();

  const overflows = viewportResults.filter((r) => r.overflow);
  const badAff = viewportResults.filter((r) => r.badAff > 0);
  const h1Issues = viewportResults.filter((r) => r.h1Hidden);
  const brokenLogos = routeSteps.reduce((s, r) => s + (r.brokenImages || 0), 0);
  const routeSeoDistinct = new Set(routeSteps.slice(0, 6).map((s) => s.title)).size === 6;

  const passed =
    overflows.length === 0 &&
    badAff.length === 0 &&
    h1Issues.length === 0 &&
    consoleErrors.length === 0 &&
    failedRequests.length === 0 &&
    brokenLogos === 0 &&
    terminalInteractive &&
    routeSeoDistinct;

  const report = {
    viewportsTested: VIEWPORTS.length,
    checksRun: viewportResults.length,
    overflows,
    badAff,
    h1Issues,
    consoleErrors,
    failedRequests,
    terminalInteractive,
    routeSeoDistinct,
    routeSteps,
    screenshots: fs.readdirSync(screenshotsDir).map((f) => path.join(screenshotsDir, f)),
    passed,
  };

  writeReport('audit-browser.json', report);
  console.log(
    `[AUDIT-BROWSER] viewports=${VIEWPORTS.length} checks=${viewportResults.length} overflows=${overflows.length} consoleErr=${consoleErrors.length} req4xx=${failedRequests.length} terminal=${terminalInteractive} routeSeo=${routeSeoDistinct} => ${passed ? 'PASS' : 'FAIL'}`,
  );
  if (!passed) {
    console.error(JSON.stringify({ overflows, badAff, h1Issues, consoleErrors, failedRequests }, null, 2));
    process.exit(1);
  }
} finally {
  await browser.close();
  server.close();
}
