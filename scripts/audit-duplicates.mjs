import fs from 'node:fs';
import path from 'node:path';
import { writeReport } from './audit-utils.mjs';

function cleanChineseOnly(raw) {
  return raw
    .replace(/^---\n[\s\S]*?\n---\n?/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/https?:\/\/[^\s)\]]+/g, '')
    .replace(/[^\u4e00-\u9fff]/g, '');
}

function getNGrams(text, n = 10) {
  const set = new Set();
  for (let i = 0; i <= text.length - n; i++) {
    set.add(text.slice(i, i + n));
  }
  return set;
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  const [small, large] = a.size < b.size ? [a, b] : [b, a];
  for (const item of small) {
    if (large.has(item)) inter++;
  }
  return inter / (a.size + b.size - inter);
}

// Load 40 articles
const articlesSrc = fs.readFileSync(path.join(process.cwd(), 'src/data/articles.ts'), 'utf8');
const articleFiles = [...articlesSrc.matchAll(/filePath:\s*'([^']+)'/g)].map((m) => ({
  id: m[1],
  grams: getNGrams(cleanChineseOnly(fs.readFileSync(path.join(process.cwd(), 'docs', m[1]), 'utf8'))),
}));

// Load 30 brand pages
const rankingsSrc = fs.readFileSync(path.join(process.cwd(), 'src/data/rankings.ts'), 'utf8');
const brandIds = [
  ...[...rankingsSrc.match(/FIXED_TOP_SIX_IDS = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]),
  ...[...rankingsSrc.match(/FIXED_REMAINING_IDS = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]),
];
const brandFiles = brandIds.map((id) => ({
  id: `brands/${id}`,
  grams: getNGrams(cleanChineseOnly(fs.readFileSync(path.join(process.cwd(), 'docs/brands', id, 'index.md'), 'utf8'))),
}));

function compareGroup(items) {
  let pairs = 0;
  let maxSim = 0;
  const over8 = [];
  const over15 = [];
  const over30 = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      pairs++;
      const sim = jaccard(items[i].grams, items[j].grams);
      if (sim > maxSim) maxSim = sim;
      const pct = Number((sim * 100).toFixed(2));
      if (pct >= 30) over30.push({ a: items[i].id, b: items[j].id, pct });
      else if (pct >= 15) over15.push({ a: items[i].id, b: items[j].id, pct });
      else if (pct >= 8) over8.push({ a: items[i].id, b: items[j].id, pct });
    }
  }
  return { pairs, maxSimPct: Number((maxSim * 100).toFixed(2)), over8, over15, over30 };
}

const articleDup = compareGroup(articleFiles);
const brandDup = compareGroup(brandFiles);

// Cross-check articles vs brands
let crossMax = 0;
const crossOver15 = [];
for (const a of articleFiles) {
  for (const b of brandFiles) {
    const pct = Number((jaccard(a.grams, b.grams) * 100).toFixed(2));
    if (pct > crossMax) crossMax = pct;
    if (pct >= 15) crossOver15.push({ a: a.id, b: b.id, pct });
  }
}

const report = {
  articles: articleDup,
  brands: brandDup,
  crossMaxPct: crossMax,
  crossOver15,
  passed: articleDup.over30.length === 0 && brandDup.over30.length === 0 && crossOver15.length === 0,
};

writeReport('audit-duplicates.json', report);
console.log(
  `[AUDIT-DUPLICATES] articlePairs=${articleDup.pairs} (max=${articleDup.maxSimPct}%, >=30%:${articleDup.over30.length}) | brandPairs=${brandDup.pairs} (max=${brandDup.maxSimPct}%, >=30%:${brandDup.over30.length}) | crossMax=${crossMax}% => ${report.passed ? 'PASS' : 'FAIL'}`,
);
if (!report.passed) {
  console.error(JSON.stringify(report, null, 2));
  process.exit(1);
}
