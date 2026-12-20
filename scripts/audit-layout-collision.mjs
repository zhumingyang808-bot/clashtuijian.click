import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { createStaticServer } from './serve-static.mjs';
import { DIST_PROD, REPORTS_DIR, walkHtmlFiles, relHtmlToUrlPath, writeReport } from './audit-utils.mjs';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const ALL_16_VIEWPORTS = [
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
  { name: '1536x864', width: 1536, height: 864 },
  { name: '1600x900', width: 1600, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '2048x1152', width: 2048, height: 1152 },
  { name: '2560x1440', width: 2560, height: 1440 },
];

const SCROLL_DEPTHS = [0, 0.25, 0.5, 0.75, 0.9, 0.95, 1.0];

const DEEP_ROUTES = [
  '/',
  '/ranking/',
  '/brands/',
  '/brands/kuaili/',
  '/brands/jilianyun/',
  '/guides/2027-clash-airport-outlook/',
  '/clients/',
  '/ai/',
  '/faq/',
  '/coupons/',
  '/plans/',
  '/compare/',
  '/troubleshooting/',
  '/about/',
  '/editorial-policy/',
  '/404.html',
];

const afterDir = path.join(REPORTS_DIR, 'screenshots', 'after-v1.1.1');
fs.mkdirSync(afterDir, { recursive: true });

const server = createStaticServer(DIST_PROD);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true });

async function checkCollisionsOnPage(page, route, vpName, depthLabel) {
  return await page.evaluate(
    ({ route, vpName, depthLabel }) => {
      function isVisible(el) {
        if (!el) return false;
        const st = getComputedStyle(el);
        if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      }
      function getVisualRect(el) {
        let r = el.getBoundingClientRect();
        let top = r.top, bottom = r.bottom, left = r.left, right = r.right;
        let cur = el.parentElement;
        while (cur && cur !== document.body) {
          const st = getComputedStyle(cur);
          if (/(auto|scroll|hidden|clip)/.test(st.overflowY) || /(auto|scroll|hidden|clip)/.test(st.overflowX)) {
            const pr = cur.getBoundingClientRect();
            top = Math.max(top, pr.top);
            bottom = Math.min(bottom, pr.bottom);
            left = Math.max(left, pr.left);
            right = Math.min(right, pr.right);
          }
          cur = cur.parentElement;
        }
        return { top, bottom, left, right, width: Math.max(0, right - left), height: Math.max(0, bottom - top) };
      }
      function intersectArea(a, b) {
        const xOverlap = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
        const yOverlap = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
        return Math.round(xOverlap * yOverlap);
      }

      const issues = [];
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
      if (overflow) {
        issues.push({
          type: 'horizontal-overflow',
          route,
          vpName,
          depthLabel,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        });
      }

      const footer = document.querySelector('footer.ct-footer');
      const sidebar = document.querySelector('.ct-doc-sidebar');
      const aside = document.querySelector('.ct-doc-aside');
      const asidePick = document.querySelector('.ct-aside-pick');
      const header = document.querySelector('header.ct-header');
      const h1 = document.querySelector('h1');

      if (isVisible(footer)) {
        const fRect = footer.getBoundingClientRect();
        const pairs = [
          ['LeftSidebar', sidebar],
          ['RightAside', aside],
          ['KuailiAsideCard', asidePick],
        ];
        for (const [name, el] of pairs) {
          if (isVisible(el)) {
            const r = getVisualRect(el);
            if (r.width <= 0 || r.height <= 0) continue;
            const area = intersectArea(r, fRect);
            if (area > 4) {
              issues.push({
                type: 'footer-overlap',
                component: name,
                route,
                vpName,
                depthLabel,
                overlapArea: area,
                compRect: { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) },
                footerRect: { top: Math.round(fRect.top), bottom: Math.round(fRect.bottom), left: Math.round(fRect.left), right: Math.round(fRect.right) },
              });
            }
          }
        }
      }

      if (depthLabel === '0%' && isVisible(header) && isVisible(h1)) {
        const hRect = header.getBoundingClientRect();
        const h1Rect = h1.getBoundingClientRect();
        if (h1Rect.top < hRect.bottom - 2) {
          issues.push({
            type: 'header-h1-overlap',
            route,
            vpName,
            depthLabel,
            headerBottom: Math.round(hRect.bottom),
            h1Top: Math.round(h1Rect.top),
          });
        }
      }

      return issues;
    },
    { route, vpName, depthLabel },
  );
}

try {
  const allIssues = [];
  const consoleErrors = [];

  // 1. Scan ALL 101 pages at desktop 1440x900 (top + bottom scroll)
  const allRoutes = walkHtmlFiles().map((f) => relHtmlToUrlPath(f.rel));
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => consoleErrors.push({ scope: '101-pages', msg: e.message }));

  for (const r of allRoutes) {
    await page.goto(`${base}${r}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    allIssues.push(...(await checkCollisionsOnPage(page, r, '1440x900', '0%')));
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    allIssues.push(...(await checkCollisionsOnPage(page, r, '1440x900', '100%')));
  }
  console.log(`[COLLISION] Stage 1 done: scanned all ${allRoutes.length} pages.`);

  // 2. Deep multi-depth scroll checks (0/25/50/75/90/95/100%) on 16 key pages at 1440x900 & 1920x1080
  for (const vp of [
    { name: '1440x900', width: 1440, height: 900 },
    { name: '1920x1080', width: 1920, height: 1080 },
  ]) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    for (const r of DEEP_ROUTES) {
      await page.goto(`${base}${r}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
      const maxScroll = await page.evaluate(() => Math.max(0, document.documentElement.scrollHeight - window.innerHeight));
      for (const d of SCROLL_DEPTHS) {
        await page.evaluate((y) => window.scrollTo(0, y), Math.round(maxScroll * d));
        allIssues.push(...(await checkCollisionsOnPage(page, r, vp.name, `${Math.round(d * 100)}%`)));
      }
    }
  }
  console.log(`[COLLISION] Stage 2 done: 16 routes x 7 scroll depths x 2 desktop viewports.`);

  // 3. All 16 viewports (320 -> 2560) bottom-of-page collision check on Kuaili + Article + Home
  for (const vp of ALL_16_VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    for (const r of ['/', '/brands/kuaili/', '/guides/2027-clash-airport-outlook/']) {
      await page.goto(`${base}${r}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      allIssues.push(...(await checkCollisionsOnPage(page, r, vp.name, '100%')));
    }
  }
  console.log(`[COLLISION] Stage 3 done: all 16 viewports (320px-2560px).`);

  // 4. Viewport-equivalent zoom simulation (1440 / zoomFactor for 80%, 90%, 100%, 110%, 125%, 150%)
  const zoomLevels = [0.8, 0.9, 1.0, 1.1, 1.25, 1.5];
  for (const z of zoomLevels) {
    const w = Math.round(1440 / z);
    const h = Math.round(900 / z);
    await page.setViewportSize({ width: w, height: h });
    await page.goto(`${base}/brands/kuaili/`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    allIssues.push(...(await checkCollisionsOnPage(page, '/brands/kuaili/', `zoom-equiv-${Math.round(z * 100)}% (${w}x${h})`, '100%')));
  }
  console.log(`[COLLISION] Stage 4 done: 6 zoom-equivalent viewports.`);

  // 5. Capture all 12 required AFTER screenshots
  const shots = [
    { file: '01-kuaili-bottom.png', route: '/brands/kuaili/', w: 1440, h: 900, dark: false },
    { file: '02-jilianyun-bottom.png', route: '/brands/jilianyun/', w: 1440, h: 900, dark: false },
    { file: '03-article-bottom.png', route: '/guides/2027-clash-airport-outlook/', w: 1440, h: 900, dark: false },
    { file: '04-ranking-bottom.png', route: '/ranking/', w: 1440, h: 900, dark: false },
    { file: '05-clients-bottom.png', route: '/clients/', w: 1440, h: 900, dark: false },
    { file: '06-faq-bottom.png', route: '/faq/', w: 1440, h: 900, dark: false },
    { file: '07-footer-1440.png', route: '/brands/kuaili/', w: 1440, h: 900, dark: false },
    { file: '08-footer-1920.png', route: '/brands/kuaili/', w: 1920, h: 1080, dark: false },
    { file: '09-footer-2048.png', route: '/brands/kuaili/', w: 2048, h: 1152, dark: false },
    { file: '10-footer-390.png', route: '/brands/kuaili/', w: 390, h: 844, dark: false },
    { file: '11-footer-320.png', route: '/brands/kuaili/', w: 320, h: 568, dark: false },
    { file: '12-footer-dark-1440.png', route: '/brands/kuaili/', w: 1440, h: 900, dark: true },
  ];

  for (const s of shots) {
    await page.setViewportSize({ width: s.w, height: s.h });
    await page.goto(`${base}${s.route}`, { waitUntil: 'load', timeout: 15000 });
    await page.evaluate((wantDark) => {
      document.documentElement.classList.toggle('dark', wantDark);
    }, s.dark);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(afterDir, s.file) });
  }
  await ctx.close();

  const report = {
    allPagesScanned: allRoutes.length,
    viewportsTested: ALL_16_VIEWPORTS.length,
    scrollDepthsTested: SCROLL_DEPTHS,
    zoomNote: 'Simulated via equivalent CSS viewport dimensions (1440/zoom) + DPR; native OS browser zoom not invoked directly in headless Chromium.',
    issuesCount: allIssues.length,
    consoleErrorsCount: consoleErrors.length,
    issues: allIssues,
    consoleErrors,
    screenshotsCaptured: shots.map((s) => path.join(afterDir, s.file)),
    passed: allIssues.length === 0 && consoleErrors.length === 0,
  };

  writeReport('audit-layout-collision.json', report);
  console.log(
    `[AUDIT-COLLISION] pages=${allRoutes.length} viewports=${ALL_16_VIEWPORTS.length} issues=${allIssues.length} consoleErr=${consoleErrors.length} => ${report.passed ? 'PASS' : 'FAIL'}`,
  );
  if (!report.passed) {
    console.error(JSON.stringify(allIssues.slice(0, 15), null, 2));
    process.exit(1);
  }
} finally {
  await browser.close();
  server.close();
}
