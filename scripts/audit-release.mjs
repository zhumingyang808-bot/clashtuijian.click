import fs from 'node:fs';
import path from 'node:path';
import { REPORTS_DIR, writeReport } from './audit-utils.mjs';

const requiredReports = [
  'audit-seo.json',
  'audit-keywords.json',
  'audit-content.json',
  'audit-brand-content.json',
  'audit-duplicates.json',
  'audit-brands.json',
  'audit-plans.json',
  'audit-affiliate.json',
  'audit-canonical.json',
  'audit-links.json',
  'audit-sitemap.json',
  'audit-schema.json',
];

const status = {};
let allPass = true;
for (const file of requiredReports) {
  const full = path.join(REPORTS_DIR, file);
  if (!fs.existsSync(full)) {
    status[file] = { exists: false, passed: false };
    allPass = false;
  } else {
    const data = JSON.parse(fs.readFileSync(full, 'utf8'));
    status[file] = { exists: true, passed: Boolean(data.passed) };
    if (!data.passed) allPass = false;
  }
}

writeReport('audit-release.json', { allPass, status });
console.log(`[AUDIT-RELEASE] allStaticAuditsPass=${allPass}`);
if (!allPass) process.exit(1);
