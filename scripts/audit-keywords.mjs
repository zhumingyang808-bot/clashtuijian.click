import fs from 'node:fs';
import path from 'node:path';
import { DIST_PROD, writeReport } from './audit-utils.mjs';

const kwRaw = fs.readFileSync(path.join(process.cwd(), 'src/data/keywords.ts'), 'utf8');
const urls = [...kwRaw.matchAll(/targetUrl:\s*'([^']+)'/g)].map((m) => m[1]);
const uniqueUrls = [...new Set(urls)];
const missingTargets = [];

for (const u of uniqueUrls) {
  const htmlPath = u === '/' ? path.join(DIST_PROD, 'index.html') : path.join(DIST_PROD, u.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(htmlPath)) {
    missingTargets.push(u);
  }
}

const report = {
  totalMappings: urls.length,
  uniqueTargetUrls: uniqueUrls.length,
  missingTargets,
  passed: urls.length >= 35 && missingTargets.length === 0,
};

writeReport('audit-keywords.json', report);
console.log(
  `[AUDIT-KEYWORDS] mappings=${report.totalMappings} uniqueUrls=${report.uniqueTargetUrls} missing=${missingTargets.length} => ${report.passed ? 'PASS' : 'FAIL'}`,
);
if (!report.passed) process.exit(1);
