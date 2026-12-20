import fs from 'node:fs';
import path from 'node:path';
import { countMarkdownChineseChars } from './count-words.mjs';
import { DIST_PROD, extractRenderedMainChineseChars, writeReport } from './audit-utils.mjs';
import { summarizeNumbers } from '../src/lib/stats.mjs';

const rankingsSrc = fs.readFileSync(path.join(process.cwd(), 'src/data/rankings.ts'), 'utf8');
const topSix = [...rankingsSrc.match(/FIXED_TOP_SIX_IDS = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const rest = [...rankingsSrc.match(/FIXED_REMAINING_IDS = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const allIds = [...topSix, ...rest];

const results = [];
const failures = [];

allIds.forEach((id, idx) => {
  const rank = idx + 1;
  const minChars = rank === 1 ? 8000 : rank <= 6 ? 4000 : 1500;
  const mdPath = path.join(process.cwd(), 'docs/brands', id, 'index.md');
  const htmlPath = path.join(DIST_PROD, 'brands', id, 'index.html');
  if (!fs.existsSync(mdPath)) {
    failures.push({ id, rank, reason: 'missing file' });
    return;
  }
  const { withTables, withoutTables } = countMarkdownChineseChars(fs.readFileSync(mdPath, 'utf8'));
  const renderedChars = fs.existsSync(htmlPath)
    ? extractRenderedMainChineseChars(fs.readFileSync(htmlPath, 'utf8'))
    : 0;
  const ok = withoutTables >= minChars;
  if (!ok) failures.push({ id, rank, withoutTables, minChars });
  results.push({ rank, id, minChars, withoutTables, withTables, renderedChars, passed: ok });
});

const stats = summarizeNumbers(results.map((r) => r.withoutTables));
const totalWithoutTables = stats.sum;

const report = {
  brandCount: results.length,
  expectedCount: 30,
  totalWithoutTables,
  min: stats.min || 0,
  max: stats.max || 0,
  avg: stats.mean || 0,
  median: stats.median || 0,
  failures,
  items: results,
  passed: results.length === 30 && failures.length === 0,
};

writeReport('audit-brand-content.json', report);
console.log(
  `[AUDIT-BRAND-CONTENT] brands=${report.brandCount}/30 totalWithoutTables=${totalWithoutTables} avg=${report.avg} median=${report.median} failures=${failures.length} => ${report.passed ? 'PASS' : 'FAIL'}`,
);
if (!report.passed) {
  console.error('Brand content failures:', failures);
  process.exit(1);
}
