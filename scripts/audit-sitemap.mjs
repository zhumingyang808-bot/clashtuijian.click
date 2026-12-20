import fs from 'node:fs';
import path from 'node:path';
import { createStaticServer } from './serve-static.mjs';
import { DIST_PROD, walkHtmlFiles, relHtmlToUrlPath, SITE_URL, writeReport } from './audit-utils.mjs';

const server = createStaticServer(DIST_PROD);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

try {
  // 1. Fetch sitemap.xml
  const smRes = await fetch(`${base}/sitemap.xml`);
  const smText = await smRes.text();
  const smValid =
    smRes.status === 200 &&
    (smRes.headers.get('content-type') || '').includes('xml') &&
    smText.includes('<urlset');

  const smUrls = [...smText.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const smSet = new Set(smUrls);

  // 2. Build expected indexable set from dist-prod HTML
  const expectedSet = new Set();
  for (const f of walkHtmlFiles()) {
    const route = relHtmlToUrlPath(f.rel);
    if (route === '/404.html') continue;
    const html = fs.readFileSync(f.abs, 'utf8');
    if (/<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html)) continue;
    expectedSet.add(`${SITE_URL}${route}`);
  }

  const missingInSitemap = [...expectedSet].filter((u) => !smSet.has(u));
  const extraInSitemap = [...smSet].filter((u) => !expectedSet.has(u));

  // 3. Check robots.txt
  const robRes = await fetch(`${base}/robots.txt`);
  const robText = await robRes.text();
  const robotsValid = robRes.status === 200 && robText.includes(`${SITE_URL}/sitemap.xml`);

  // 4. Check RSS
  const rssRes = await fetch(`${base}/rss.xml`);
  const rssText = await rssRes.text();
  const rssValid = rssRes.status === 200 && rssText.includes('<rss') && rssText.includes('<item>');

  // 5. Check real 404 on 3 random missing URLs
  const notFoundChecks = [];
  for (const p of ['/non-existent-alpha-991/', '/brands/no-such-brand/', '/guides/missing-xyz/']) {
    const r = await fetch(`${base}${p}`);
    const body = await r.text();
    notFoundChecks.push({ path: p, status: r.status, has404Title: body.includes('404') });
  }
  const real404Ok = notFoundChecks.every((c) => c.status === 404 && c.has404Title);

  const passed =
    smValid &&
    smUrls.length === smSet.size &&
    missingInSitemap.length === 0 &&
    extraInSitemap.length === 0 &&
    robotsValid &&
    rssValid &&
    real404Ok;

  const report = {
    sitemapCount: smUrls.length,
    expectedIndexableCount: expectedSet.size,
    missingInSitemap,
    extraInSitemap,
    robotsValid,
    rssValid,
    notFoundChecks,
    passed,
  };
  writeReport('audit-sitemap.json', report);
  console.log(
    `[AUDIT-SITEMAP] sitemap=${smUrls.length} expected=${expectedSet.size} diff=${missingInSitemap.length + extraInSitemap.length} robots=${robotsValid} rss=${rssValid} real404=${real404Ok} => ${passed ? 'PASS' : 'FAIL'}`,
  );
  if (!passed) {
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
} finally {
  server.close();
}
