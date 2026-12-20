import fs from 'node:fs';
import path from 'node:path';

export const ROOT = process.cwd();
export const DIST_PROD = path.join(ROOT, 'dist-prod');
export const REPORTS_DIR = path.join(ROOT, 'reports');
export const SITE_URL = 'https://clashtuijian.click';

export function ensureReportsDir() {
  fs.mkdirSync(REPORTS_DIR, { recursive: true });
}

export function writeReport(name, data) {
  ensureReportsDir();
  fs.writeFileSync(path.join(REPORTS_DIR, name), JSON.stringify(data, null, 2), 'utf8');
}

export function walkHtmlFiles(dir = DIST_PROD, base = dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === 'assets') continue;
      walkHtmlFiles(full, base, acc);
    } else if (entry.name.endsWith('.html')) {
      acc.push({
        rel: path.relative(base, full).replace(/\\/g, '/'),
        abs: full,
      });
    }
  }
  return acc;
}

export function relHtmlToUrlPath(rel) {
  if (rel === '404.html') return '/404.html';
  if (rel === 'index.html') return '/';
  return '/' + rel.replace(/\/index\.html$/, '/').replace(/\.html$/, '/');
}

export function extractRenderedMainChineseChars(html) {
  // Extract main content area (either <main ...> or .vp-doc)
  let body = html;
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
  if (mainMatch) body = mainMatch[0];
  body = body
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<nav[\s\S]*?<\/nav>/gi, '')
    .replace(/<footer[\s\S]*?<\/footer>/gi, '')
    .replace(/<aside[\s\S]*?<\/aside>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<table[\s\S]*?<\/table>/gi, '')
    .replace(/<[^>]+>/g, '');
  return (body.match(/[\u4e00-\u9fff]/g) || []).length;
}
