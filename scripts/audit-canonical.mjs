import fs from 'node:fs';
import { walkHtmlFiles, relHtmlToUrlPath, SITE_URL, writeReport } from './audit-utils.mjs';

const files = walkHtmlFiles();
const seen = new Map();
const errors = [];

for (const f of files) {
  const route = relHtmlToUrlPath(f.rel);
  if (route === '/404.html') continue;
  const html = fs.readFileSync(f.abs, 'utf8');
  const matches = [...html.matchAll(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/gi)];
  if (matches.length !== 1) {
    errors.push({ route, issue: `expected 1 canonical, found ${matches.length}` });
    continue;
  }
  const href = matches[0][1];
  const expected = `${SITE_URL}${route}`;
  if (href !== expected) {
    errors.push({ route, href, expected, issue: 'canonical mismatch' });
  }
  if (seen.has(href)) {
    errors.push({ route, href, issue: `duplicate canonical with ${seen.get(href)}` });
  } else {
    seen.set(href, route);
  }
}

const report = { scannedPages: files.length - 1, errors, passed: errors.length === 0 };
writeReport('audit-canonical.json', report);
console.log(`[AUDIT-CANONICAL] pages=${report.scannedPages} errors=${errors.length} => ${report.passed ? 'PASS' : 'FAIL'}`);
if (!report.passed) {
  console.error(errors.slice(0, 20));
  process.exit(1);
}
