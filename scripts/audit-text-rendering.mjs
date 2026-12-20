import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { createStaticServer } from './serve-static.mjs';
import { DIST_PROD, walkHtmlFiles, relHtmlToUrlPath, writeReport } from './audit-utils.mjs';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

// 1. Static UTF-8 & garbled text scan across all 101 HTML files + sitemap + rss
const htmlFiles = walkHtmlFiles();
const encodingIssues = [];

const BAD_PATTERNS = [
  { name: 'unicode-replacement-fffd', re: /\uFFFD/ },
  { name: 'vue-template-leak', re: /\{\{\s*[a-zA-Z0-9_.]+\s*\}\}/ },
  { name: 'object-object-leak', re: /\[object Object\]/ },
];

for (const f of htmlFiles) {
  const html = fs.readFileSync(f.abs, 'utf8');
  const route = relHtmlToUrlPath(f.rel);
  // Strip script, style, and pre/code blocks before scanning visible text
  const visible = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<code[\s\S]*?<\/code>/gi, '')
    .replace(/<[^>]+>/g, ' ');

  for (const p of BAD_PATTERNS) {
    if (p.re.test(visible)) {
      encodingIssues.push({ route, issue: p.name });
    }
  }
  if (/\b(undefined|NaN|Infinity)\b/.test(visible)) {
    encodingIssues.push({ route, issue: 'js-primitive-leak' });
  }
}

for (const xmlName of ['sitemap.xml', 'rss.xml']) {
  const p = path.join(DIST_PROD, xmlName);
  if (fs.existsSync(p)) {
    const content = fs.readFileSync(p, 'utf8');
    if (content.includes('\uFFFD')) {
      encodingIssues.push({ route: `/${xmlName}`, issue: 'unicode-replacement-fffd' });
    }
  }
}

// 2. Real browser rendered text & image audit on key pages
const server = createStaticServer(DIST_PROD);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true });

const browserTextIssues = [];
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  for (const r of ['/', '/ranking/', '/brands/kuaili/', '/clients/', '/ai/', '/faq/', '/guides/2027-clash-airport-outlook/']) {
    await page.goto(`${base}${r}`, { waitUntil: 'networkidle' });
    const check = await page.evaluate((route) => {
      const text = document.body.innerText || '';
      const issues = [];
      if (text.includes('\uFFFD')) issues.push({ route, issue: 'rendered-fffd' });
      if (text.includes('[object Object]')) issues.push({ route, issue: 'rendered-object-object' });
      const brokenImgs = [...document.querySelectorAll('img')]
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'));
      if (brokenImgs.length > 0) issues.push({ route, issue: 'broken-images', brokenImgs });
      return issues;
    }, r);
    browserTextIssues.push(...check);
  }
  await ctx.close();
} finally {
  await browser.close();
  server.close();
}

const report = {
  htmlFilesScanned: htmlFiles.length,
  encodingIssuesCount: encodingIssues.length,
  browserTextIssuesCount: browserTextIssues.length,
  encodingIssues,
  browserTextIssues,
  passed: encodingIssues.length === 0 && browserTextIssues.length === 0,
};
writeReport('audit-text-rendering.json', report);
console.log(
  `[AUDIT-TEXT-RENDERING] files=${htmlFiles.length} encodingIssues=${encodingIssues.length} browserIssues=${browserTextIssues.length} => ${report.passed ? 'PASS' : 'FAIL'}`,
);
if (!report.passed) {
  console.error(JSON.stringify(report, null, 2));
  process.exit(1);
}
