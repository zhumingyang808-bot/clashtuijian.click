import fs from 'node:fs';
import { walkHtmlFiles, relHtmlToUrlPath, writeReport } from './audit-utils.mjs';

const files = walkHtmlFiles();
let totalSchemas = 0;
const errors = [];

for (const f of files) {
  const route = relHtmlToUrlPath(f.rel);
  if (route === '/404.html') continue;
  const html = fs.readFileSync(f.abs, 'utf8');
  const scripts = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (scripts.length === 0) {
    errors.push({ route, issue: 'missing JSON-LD' });
    continue;
  }
  for (const s of scripts) {
    try {
      const parsed = JSON.parse(s[1]);
      totalSchemas++;
      if (!parsed['@context'] || !parsed['@type']) {
        errors.push({ route, issue: 'JSON-LD missing @context or @type' });
      }
      if (parsed.aggregateRating || parsed.reviewRating) {
        errors.push({ route, issue: 'forbidden fake rating in JSON-LD' });
      }
    } catch (e) {
      errors.push({ route, issue: `JSON-LD parse error: ${e.message}` });
    }
  }
}

const report = { scannedPages: files.length - 1, totalSchemas, errors, passed: errors.length === 0 };
writeReport('audit-schema.json', report);
console.log(`[AUDIT-SCHEMA] pages=${report.scannedPages} schemas=${totalSchemas} errors=${errors.length} => ${report.passed ? 'PASS' : 'FAIL'}`);
if (!report.passed) {
  console.error(errors.slice(0, 20));
  process.exit(1);
}
