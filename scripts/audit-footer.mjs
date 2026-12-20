import { chromium } from 'playwright-core';
import { createStaticServer } from './serve-static.mjs';
import { DIST_PROD, writeReport } from './audit-utils.mjs';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const TARGETS = [
  { route: '/brands/kuaili/', vp: { width: 1440, height: 900 }, dark: false },
  { route: '/guides/2027-clash-airport-outlook/', vp: { width: 1920, height: 1080 }, dark: false },
  { route: '/ranking/', vp: { width: 2048, height: 1152 }, dark: false },
  { route: '/brands/kuaili/', vp: { width: 768, height: 1024 }, dark: false },
  { route: '/brands/kuaili/', vp: { width: 390, height: 844 }, dark: false },
  { route: '/brands/kuaili/', vp: { width: 320, height: 568 }, dark: false },
  { route: '/brands/kuaili/', vp: { width: 1440, height: 900 }, dark: true },
];

const server = createStaticServer(DIST_PROD);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true });

try {
  const occludedLinks = [];
  let totalLinksTested = 0;

  for (const t of TARGETS) {
    const ctx = await browser.newContext({ viewport: t.vp });
    const page = await ctx.newPage();
    await page.goto(`${base}${t.route}`, { waitUntil: 'networkidle' });
    if (t.dark) {
      await page.click('.ct-theme-toggle');
      await page.waitForTimeout(200);
    }

    // Scroll to footer
    await page.evaluate(() => {
      const f = document.querySelector('footer.ct-footer');
      if (f) f.scrollIntoView({ behavior: 'instant', block: 'end' });
    });
    await page.waitForTimeout(150);

    const res = await page.evaluate(
      ({ route, vp, dark }) => {
        const footer = document.querySelector('footer.ct-footer');
        if (!footer) return { tested: 0, occluded: [{ route, vp, reason: 'missing footer' }] };

        const links = [...footer.querySelectorAll('a')].filter((a) => {
          const st = getComputedStyle(a);
          const r = a.getBoundingClientRect();
          return st.display !== 'none' && st.visibility !== 'hidden' && r.width > 0 && r.height > 0;
        });

        const occluded = [];
        for (const a of links) {
          a.scrollIntoView({ behavior: 'instant', block: 'center' });
          const r = a.getBoundingClientRect();
          const points = [
            [r.left + r.width * 0.5, r.top + r.height * 0.5],
            [r.left + Math.min(8, r.width * 0.25), r.top + r.height * 0.5],
            [r.right - Math.min(8, r.width * 0.25), r.top + r.height * 0.5],
          ];
          for (const [x, y] of points) {
            const hit = document.elementFromPoint(x, y);
            const ok = hit && (hit === a || a.contains(hit) || hit.contains(a));
            if (!ok) {
              occluded.push({
                route,
                vp: `${vp.width}x${vp.height}${dark ? '-dark' : ''}`,
                linkText: (a.textContent || '').trim(),
                href: a.getAttribute('href'),
                hitTag: hit ? `${hit.tagName}.${hit.className}` : 'null',
              });
              break;
            }
          }
        }
        return { tested: links.length, occluded };
      },
      t,
    );

    totalLinksTested += res.tested;
    occludedLinks.push(...res.occluded);
    await ctx.close();
  }

  const report = {
    scenariosTested: TARGETS.length,
    totalLinksTested,
    occludedCount: occludedLinks.length,
    occludedLinks,
    passed: totalLinksTested > 0 && occludedLinks.length === 0,
  };
  writeReport('audit-footer.json', report);
  console.log(
    `[AUDIT-FOOTER] scenarios=${TARGETS.length} linksTested=${totalLinksTested} occluded=${occludedLinks.length} => ${report.passed ? 'PASS' : 'FAIL'}`,
  );
  if (!report.passed) {
    console.error(JSON.stringify(occludedLinks.slice(0, 15), null, 2));
    process.exit(1);
  }
} finally {
  await browser.close();
  server.close();
}
