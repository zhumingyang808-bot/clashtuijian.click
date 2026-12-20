import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const mode = process.argv[2] === 'prod' ? 'prod' : 'preview';
const isProd = mode === 'prod';
const rootDir = process.cwd();
const outDir = path.join(rootDir, isProd ? 'dist-prod' : 'dist-preview');
const SITE_URL = 'https://clashtuijian.click';
const INDEXNOW_KEY = '8f4c2a9e7b1d4056a3c8e91f204b7d6e';

function run(cmd, args, envExtra = {}) {
  const res = spawnSync(cmd, args, {
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, ...envExtra },
  });
  if (res.status !== 0) {
    console.error(`[BUILD FAIL] ${cmd} ${args.join(' ')} exited with ${res.status}`);
    process.exit(res.status ?? 1);
  }
}

function walkHtml(dir, base = dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === 'assets') continue;
      walkHtml(full, base, acc);
    } else if (entry.name.endsWith('.html')) {
      acc.push(path.relative(base, full).replace(/\\/g, '/'));
    }
  }
  return acc;
}

console.log(`\n=== Building clashtuijian.click [${mode.toUpperCase()}] ===`);
if (fs.existsSync(outDir)) {
  fs.rmSync(outDir, { recursive: true, force: true });
}

run('npx', ['vitepress', 'build', 'docs'], {
  PUBLIC_INDEXABLE: isProd ? 'true' : 'false',
});

// Ensure 404.html exists and has pre-rendered static fallback HTML (never blank even without JS)
const fourOhFourPath = path.join(outDir, '404.html');
if (!fs.existsSync(fourOhFourPath)) {
  console.error('[BUILD FAIL] Missing 404.html in output');
  process.exit(1);
}
const raw404 = fs.readFileSync(fourOhFourPath, 'utf8');
if (raw404.includes('<div id="app"></div>')) {
  const static404Body = `<div id="app" data-pagefind-ignore><main data-pagefind-ignore style="max-width:680px;margin:96px auto;padding:32px;background:#fff;border:1px solid #c9c9c5;border-radius:24px;font-family:system-ui,sans-serif"><h1>404 — 未找到您访问的页面</h1><p>您访问的链接不存在或已迁移。请返回首页或浏览以下核心栏目：</p><ul><li><a href="/">返回 Clash推荐官 首页</a></li><li><a href="/ranking/">Clash 机场排行榜（30 家）</a></li><li><a href="/brands/">30 家品牌独立档案</a></li><li><a href="/plans/">套餐价格大全</a></li><li><a href="/coupons/">机场优惠码查询中心</a></li><li><a href="/faq/">120 条高频 FAQ</a></li><li><a href="/sitemap/">HTML 网站地图</a></li></ul></main></div>`;
  fs.writeFileSync(fourOhFourPath, raw404.replace('<div id="app"></div>', static404Body), 'utf8');
}

if (!isProd) {
  // Preview environment: strict no-crawl robots.txt, NO sitemap
  fs.writeFileSync(
    path.join(outDir, 'robots.txt'),
    'User-agent: *\nDisallow: /\n',
    'utf8',
  );
  console.log('[OK] Preview build finished at dist-preview/ (noindex + Disallow: /)');
  process.exit(0);
}

// Production environment: scan HTML for indexable canonical URLs
const htmlFiles = walkHtml(outDir);
const indexablePages = [];

for (const rel of htmlFiles) {
  if (rel === '404.html') continue;
  const full = path.join(outDir, rel);
  const html = fs.readFileSync(full, 'utf8');
  if (/<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html)) {
    continue;
  }
  const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
  const modMatch = html.match(/"dateModified":"(\d{4}-\d{2}-\d{2})"/);
  const url = canonicalMatch
    ? canonicalMatch[1]
    : `${SITE_URL}/${rel.replace(/(^|\/)index\.html$/, '$1')}`;
  indexablePages.push({
    rel,
    url,
    title: titleMatch ? titleMatch[1] : url,
    description: descMatch ? descMatch[1] : '',
    lastmod: modMatch ? modMatch[1] : '2026-12-20',
  });
}

indexablePages.sort((a, b) => a.url.localeCompare(b.url));

// 1. Generate XML Sitemap
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexablePages
  .map(
    (p) => `  <url>
    <loc>${p.url}</loc>
    <lastmod>${p.lastmod}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml, 'utf8');

// 2. Generate robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(outDir, 'robots.txt'), robotsTxt, 'utf8');

// 3. Generate RSS Feed (articles + top brands)
function xmlEscape(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const HUB_SECTION_URLS = new Set([
  `${SITE_URL}/guides/`,
  `${SITE_URL}/nodes/`,
  `${SITE_URL}/knowledge/`,
  `${SITE_URL}/clients/`,
  `${SITE_URL}/troubleshooting/`,
  `${SITE_URL}/ai/`,
]);

const rssItems = indexablePages.filter(
  (p) =>
    !HUB_SECTION_URLS.has(p.url) &&
    (p.url.includes('/guides/') ||
      p.url.includes('/nodes/') ||
      p.url.includes('/knowledge/') ||
      p.url.includes('/clients/') ||
      p.url.includes('/troubleshooting/') ||
      p.url.includes('/ai/')),
);

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Clash推荐官 — Clash机场推荐与技术知识库</title>
    <link>${SITE_URL}/</link>
    <description>面向中文用户的Clash机场推荐、套餐对比、品牌独立档案与客户端使用知识平台。</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>Sun, 20 Dec 2026 08:00:00 GMT</lastBuildDate>
${rssItems
  .slice(0, 50)
  .map(
    (item) => `    <item>
      <title>${xmlEscape(item.title)}</title>
      <link>${xmlEscape(item.url)}</link>
      <guid isPermaLink="true">${xmlEscape(item.url)}</guid>
      <pubDate>Sun, 20 Dec 2026 08:00:00 GMT</pubDate>
      <description>${xmlEscape(item.description)}</description>
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(outDir, 'rss.xml'), rssXml, 'utf8');

// 4. Generate IndexNow key file + local dry-run payload (NO live submission!)
fs.writeFileSync(path.join(outDir, `${INDEXNOW_KEY}.txt`), `${INDEXNOW_KEY}\n`, 'utf8');
const privateDir = path.join(rootDir, 'private');
fs.mkdirSync(privateDir, { recursive: true });
fs.writeFileSync(
  path.join(privateDir, 'indexnow-dry-run.json'),
  JSON.stringify(
    {
      note: 'Local dry-run payload only. Do not submit until formally authorized.',
      endpoint: 'https://api.indexnow.org/indexnow',
      payload: {
        host: 'clashtuijian.click',
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: indexablePages.map((p) => p.url),
      },
    },
    null,
    2,
  ),
  'utf8',
);

// 5. Generate Apache .htaccess (real 404, no SPA fallback, cache & compression & security headers)
const htaccess = `Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json application/xml image/svg+xml
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 10 minutes"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType application/wasm "access plus 1 year"
</IfModule>

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
</IfModule>
`;
fs.writeFileSync(path.join(outDir, '.htaccess'), htaccess, 'utf8');

// 6. Generate Cloudflare Pages _headers
const cfHeaders = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/pagefind/*
  Cache-Control: public, max-age=86400
`;
fs.writeFileSync(path.join(outDir, '_headers'), cfHeaders, 'utf8');

// 7. Run Pagefind on final dist-prod output (default glob is already **/*.html; avoids Linux bash glob expansion)
run('npx', ['pagefind', '--site', `"${outDir}"`]);

console.log(
  `[OK] Production build finished at dist-prod/: ${indexablePages.length} indexable URLs in sitemap.xml, ${rssItems.length} RSS items, Pagefind indexed.`,
);
