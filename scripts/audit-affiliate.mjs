import fs from 'node:fs';
import path from 'node:path';
import { walkHtmlFiles, relHtmlToUrlPath, writeReport } from './audit-utils.mjs';

// Load exact canonical affiliate URLs from src/data/affiliate.ts
const affSrc = fs.readFileSync(path.join(process.cwd(), 'src/data/affiliate.ts'), 'utf8');
const canonicalUrls = new Set([...affSrc.matchAll(/url:\s*'([^']+)'/g)].map((m) => m[1]));
const affiliateHosts = new Set([...canonicalUrls].map((u) => new URL(u).host));

const files = walkHtmlFiles();
let totalAffiliateLinks = 0;
let missingTargetBlank = 0;
let missingSponsored = 0;
let missingNofollow = 0;
let missingNoopener = 0;
let missingNoreferrer = 0;
let mutatedUrls = 0;
let badInternalNofollow = 0;
const failures = [];
const byCategory = {
  home: 0,
  ranking: 0,
  brands: 0,
  articles: 0,
  clients: 0,
  faq: 0,
  tools: 0,
  airportHubs: 0,
  troubleshooting: 0,
  other: 0,
};
const perPage = {};

function classifyRoute(route) {
  if (route === '/') return 'home';
  if (route === '/ranking/') return 'ranking';
  if (route.startsWith('/brands/')) return 'brands';
  if (route === '/clients/') return 'clients';
  if (route === '/faq/') return 'faq';
  if (route === '/compare/' || route === '/coupons/' || route === '/plans/') return 'tools';
  if (route.startsWith('/airport/')) return 'airportHubs';
  if (route.startsWith('/troubleshooting/')) return 'troubleshooting';
  if (
    route.startsWith('/guides/') ||
    route.startsWith('/nodes/') ||
    route.startsWith('/knowledge/') ||
    route.startsWith('/ai/') ||
    route.startsWith('/clients/')
  ) {
    return 'articles';
  }
  return 'other';
}

const aTagRegex = /<a\s+([^>]+)>/gi;

for (const f of files) {
  const html = fs.readFileSync(f.abs, 'utf8');
  const route = relHtmlToUrlPath(f.rel);
  let m;
  while ((m = aTagRegex.exec(html)) !== null) {
    const attrs = m[1];
    const hrefMatch = attrs.match(/href=["']([^"']+)["']/i);
    if (!hrefMatch) continue;
    const href = hrefMatch[1].replace(/&amp;/g, '&');
    const relMatch = attrs.match(/rel=["']([^"']*)["']/i);
    const relTokens = new Set((relMatch ? relMatch[1] : '').toLowerCase().split(/\s+/).filter(Boolean));
    const targetMatch = attrs.match(/target=["']([^"']*)["']/i);
    const target = targetMatch ? targetMatch[1] : '';

    const isExternal = /^https?:\/\//i.test(href);
    if (!isExternal) {
      // Internal link must NOT have nofollow or sponsored
      if (relTokens.has('nofollow') || relTokens.has('sponsored')) {
        badInternalNofollow++;
        failures.push({ route, href, issue: 'internal link has nofollow/sponsored' });
      }
      continue;
    }

    let parsed;
    try {
      parsed = new URL(href);
    } catch {
      continue;
    }

    if (affiliateHosts.has(parsed.host)) {
      totalAffiliateLinks++;
      const cat = classifyRoute(route);
      byCategory[cat] = (byCategory[cat] || 0) + 1;
      perPage[route] = (perPage[route] || 0) + 1;
      if (!canonicalUrls.has(href)) {
        mutatedUrls++;
        failures.push({ route, href, issue: 'affiliate URL mutated from source' });
      }
      if (target !== '_blank') {
        missingTargetBlank++;
        failures.push({ route, href, issue: 'missing target="_blank"' });
      }
      if (!relTokens.has('sponsored')) {
        missingSponsored++;
        failures.push({ route, href, issue: 'missing sponsored' });
      }
      if (!relTokens.has('nofollow')) {
        missingNofollow++;
        failures.push({ route, href, issue: 'missing nofollow' });
      }
      if (!relTokens.has('noopener')) {
        missingNoopener++;
        failures.push({ route, href, issue: 'missing noopener' });
      }
      if (!relTokens.has('noreferrer')) {
        missingNoreferrer++;
        failures.push({ route, href, issue: 'missing noreferrer' });
      }
    }
  }
}

const passed =
  totalAffiliateLinks > 0 &&
  missingTargetBlank === 0 &&
  missingSponsored === 0 &&
  missingNofollow === 0 &&
  missingNoopener === 0 &&
  missingNoreferrer === 0 &&
  mutatedUrls === 0 &&
  badInternalNofollow === 0;

const report = {
  scannedPages: files.length,
  totalAffiliateLinks,
  distributionByCategory: byCategory,
  perPageCount: perPage,
  missingTargetBlank,
  missingSponsored,
  missingNofollow,
  missingNoopener,
  missingNoreferrer,
  mutatedUrls,
  badInternalNofollow,
  failures,
  passed,
};

writeReport('audit-affiliate.json', report);
console.log(
  `[AUDIT-AFFILIATE] pages=${files.length} affLinks=${totalAffiliateLinks} missingTarget=${missingTargetBlank} missingSponsored=${missingSponsored} missingNofollow=${missingNofollow} missingNoopener=${missingNoopener} missingNoreferrer=${missingNoreferrer} mutated=${mutatedUrls} badIntNofollow=${badInternalNofollow} => ${passed ? 'PASS' : 'FAIL'}`,
);
if (!passed) {
  console.error(failures.slice(0, 20));
  process.exit(1);
}
