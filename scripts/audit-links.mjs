import fs from 'node:fs';
import path from 'node:path';
import { DIST_PROD, walkHtmlFiles, relHtmlToUrlPath, writeReport } from './audit-utils.mjs';

const files = walkHtmlFiles();
const validRoutes = new Set(files.map((f) => relHtmlToUrlPath(f.rel)));
const inbound = new Map([...validRoutes].map((r) => [r, 0]));
const deadLinks = [];
const emptyLinks = [];
const badAnchors = [];
const localhostLeaks = [];

for (const f of files) {
  const html = fs.readFileSync(f.abs, 'utf8');
  const route = relHtmlToUrlPath(f.rel);

  const aRegex = /<a\s+([^>]+)>/gi;
  let m;
  while ((m = aRegex.exec(html)) !== null) {
    const attrs = m[1];
    const hrefMatch = attrs.match(/href=["']([^"']*)["']/i);
    if (!hrefMatch) continue;
    const rawHref = hrefMatch[1].trim();
    if (rawHref === '' || rawHref === 'javascript:void(0)') {
      emptyLinks.push({ route, href: rawHref });
      continue;
    }
    if (rawHref.startsWith('http://') || rawHref.startsWith('https://')) {
      if (/^https?:\/\/(localhost|127\.0\.0\.1)/i.test(rawHref)) {
        localhostLeaks.push({ route, href: rawHref });
      }
      continue;
    }
    if (rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) continue;

    if (rawHref.startsWith('#')) {
      if (rawHref.length > 1) {
        const id = decodeURIComponent(rawHref.slice(1));
        if (!html.includes(`id="${id}"`) && !html.includes(`id='${id}'`)) {
          badAnchors.push({ route, href: rawHref });
        }
      }
      continue;
    }

    const [pathPart] = rawHref.split('#');
    const cleanPath = pathPart.split('?')[0];
    // Allow static files like /sitemap.xml, /rss.xml
    if (/\.(xml|txt|svg|png|json)$/i.test(cleanPath)) {
      const staticFile = path.join(DIST_PROD, cleanPath.replace(/^\//, ''));
      if (!fs.existsSync(staticFile)) {
        deadLinks.push({ route, href: rawHref });
      }
      continue;
    }

    const normalized = cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`;
    if (validRoutes.has(normalized)) {
      inbound.set(normalized, (inbound.get(normalized) || 0) + 1);
    } else if (validRoutes.has(cleanPath)) {
      inbound.set(cleanPath, (inbound.get(cleanPath) || 0) + 1);
    } else {
      deadLinks.push({ route, href: rawHref });
    }
  }
}

const orphans = [];
for (const [r, count] of inbound.entries()) {
  if (r === '/' || r === '/404.html') continue;
  if (count === 0) orphans.push(r);
}

const report = {
  scannedPages: files.length,
  deadLinks,
  emptyLinks,
  badAnchors,
  localhostLeaks,
  orphans,
  passed:
    deadLinks.length === 0 &&
    emptyLinks.length === 0 &&
    badAnchors.length === 0 &&
    localhostLeaks.length === 0 &&
    orphans.length === 0,
};

writeReport('audit-links.json', report);
console.log(
  `[AUDIT-LINKS] pages=${files.length} dead=${deadLinks.length} empty=${emptyLinks.length} badAnchor=${badAnchors.length} orphans=${orphans.length} => ${report.passed ? 'PASS' : 'FAIL'}`,
);
if (!report.passed) {
  console.error(JSON.stringify(report, null, 2).slice(0, 2000));
  process.exit(1);
}
