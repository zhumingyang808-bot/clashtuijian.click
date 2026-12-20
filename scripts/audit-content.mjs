import fs from 'node:fs';
import path from 'node:path';
import { countMarkdownChineseChars } from './count-words.mjs';
import { DIST_PROD, extractRenderedMainChineseChars, writeReport } from './audit-utils.mjs';
import { summarizeNumbers } from '../src/lib/stats.mjs';

const articlesSrc = fs.readFileSync(path.join(process.cwd(), 'src/data/articles.ts'), 'utf8');
const entries = [];
const regex =
  /num:\s*(\d+),[\s\S]*?slug:\s*'([^']+)',[\s\S]*?url:\s*'([^']+)',[\s\S]*?filePath:\s*'([^']+)',[\s\S]*?group:\s*'([A-E])',[\s\S]*?title:\s*'([^']+)',[\s\S]*?minChars:\s*(\d+)/g;

let m;
while ((m = regex.exec(articlesSrc)) !== null) {
  entries.push({
    num: Number(m[1]),
    slug: m[2],
    url: m[3],
    filePath: m[4],
    group: m[5],
    title: m[6],
    minChars: Number(m[7]),
  });
}

const results = [];
const failures = [];

for (const art of entries) {
  const mdPath = path.join(process.cwd(), 'docs', art.filePath);
  const htmlPath = path.join(DIST_PROD, art.url.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(mdPath)) {
    failures.push({ ...art, reason: 'missing markdown file' });
    continue;
  }
  const md = fs.readFileSync(mdPath, 'utf8');
  const { withTables, withoutTables } = countMarkdownChineseChars(md);
  const renderedChars = fs.existsSync(htmlPath)
    ? extractRenderedMainChineseChars(fs.readFileSync(htmlPath, 'utf8'))
    : 0;
  const ok = withoutTables >= art.minChars;
  if (!ok) {
    failures.push({ num: art.num, slug: art.slug, withoutTables, minChars: art.minChars });
  }
  results.push({
    num: art.num,
    group: art.group,
    slug: art.slug,
    title: art.title,
    url: art.url,
    minChars: art.minChars,
    withoutTables,
    withTables,
    renderedChars,
    passed: ok,
  });
}

const stats = summarizeNumbers(results.map((r) => r.withoutTables));
const totalWithoutTables = stats.sum;
const totalWithTables = results.reduce((s, r) => s + r.withTables, 0);

const report = {
  articleCount: results.length,
  expectedCount: 40,
  totalWithoutTables,
  totalWithTables,
  min: stats.min || 0,
  max: stats.max || 0,
  avg: stats.mean || 0,
  median: stats.median || 0,
  failures,
  items: results,
  passed: results.length === 40 && failures.length === 0 && totalWithoutTables >= 200000,
};

writeReport('audit-content.json', report);
console.log(
  `[AUDIT-CONTENT] articles=${report.articleCount}/40 totalWithoutTables=${totalWithoutTables} totalWithTables=${totalWithTables} avg=${report.avg} median=${report.median} failures=${failures.length} => ${report.passed ? 'PASS' : 'FAIL'}`,
);
if (!report.passed) {
  console.error('Content failures:', failures);
  process.exit(1);
}
