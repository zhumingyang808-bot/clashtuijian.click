import fs from 'node:fs';
import { walkHtmlFiles, relHtmlToUrlPath, writeReport } from './audit-utils.mjs';

const FORBIDDEN_FRONTEND_PHRASES = [
  '未核实',
  '未测试',
  '商业指定顺序',
  '非实测排名',
  '本站尚未独立实测',
  '尚未实测',
  '规则待核实',
  'Site DNA',
  'Answer-First',
  'SEO战略',
  '内容矩阵',
  '工程版本号',
  '资料库',
  '审计规则',
  '内部推荐顺序',
  '规划文章',
  '验收门槛',
];

const files = walkHtmlFiles();
const titles = new Map();
const descriptions = new Map();
const duplicateTitles = [];
const duplicateDescriptions = [];
const missingTitle = [];
const missingDescription = [];
const badH1 = [];
const forbiddenHits = [];
const oldDomainHits = [];

const OLD_DOMAINS = [
  'clashdingyue.mom',
  'jiasuqipaihang.blog',
  'jiasuqituijian.wiki',
  'pobizhe.wiki',
  'jichangwangzhan.blog',
  'shadowguide.click',
];

for (const f of files) {
  const html = fs.readFileSync(f.abs, 'utf8');
  const route = relHtmlToUrlPath(f.rel);

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) missingTitle.push(route);
  else {
    if (titles.has(title)) duplicateTitles.push({ title, pages: [titles.get(title), route] });
    else titles.set(title, route);
  }

  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (!desc) missingDescription.push(route);
  else {
    if (descriptions.has(desc)) duplicateDescriptions.push({ desc, pages: [descriptions.get(desc), route] });
    else descriptions.set(desc, route);
  }

  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    badH1.push({ route, count: h1Matches.length });
  }

  // Strip scripts & styles before checking visible text
  const visible = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ');

  for (const phrase of FORBIDDEN_FRONTEND_PHRASES) {
    if (visible.includes(phrase)) {
      forbiddenHits.push({ route, phrase });
    }
  }
  for (const oldDom of OLD_DOMAINS) {
    if (html.includes(oldDom)) {
      oldDomainHits.push({ route, oldDom });
    }
  }
}

const report = {
  scannedPages: files.length,
  missingTitle,
  duplicateTitles,
  missingDescription,
  duplicateDescriptions,
  badH1,
  forbiddenHits,
  oldDomainHits,
  passed:
    missingTitle.length === 0 &&
    duplicateTitles.length === 0 &&
    missingDescription.length === 0 &&
    duplicateDescriptions.length === 0 &&
    badH1.length === 0 &&
    forbiddenHits.length === 0 &&
    oldDomainHits.length === 0,
};

writeReport('audit-seo.json', report);
console.log(
  `[AUDIT-SEO] pages=${report.scannedPages} dupTitle=${duplicateTitles.length} dupDesc=${duplicateDescriptions.length} badH1=${badH1.length} forbidden=${forbiddenHits.length} oldDomain=${oldDomainHits.length} => ${report.passed ? 'PASS' : 'FAIL'}`,
);
if (!report.passed) {
  console.error(JSON.stringify(report, null, 2));
  process.exit(1);
}
