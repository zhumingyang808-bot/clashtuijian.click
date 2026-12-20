import { spawnSync } from 'node:child_process';

const mode = process.argv[2] === 'release' ? 'release' : 'static';

const staticScripts = [
  'scripts/audit-brands.mjs',
  'scripts/audit-plans.mjs',
  'scripts/audit-seo.mjs',
  'scripts/audit-keywords.mjs',
  'scripts/audit-content.mjs',
  'scripts/audit-brand-content.mjs',
  'scripts/audit-duplicates.mjs',
  'scripts/audit-affiliate.mjs',
  'scripts/audit-canonical.mjs',
  'scripts/audit-links.mjs',
  'scripts/audit-sitemap.mjs',
  'scripts/audit-schema.mjs',
  'scripts/audit-release.mjs',
];

const releaseScripts = [
  ...staticScripts,
  'scripts/audit-search.mjs',
  'scripts/audit-browser.mjs',
  'scripts/audit-layout-collision.mjs',
  'scripts/audit-footer.mjs',
  'scripts/audit-text-rendering.mjs',
  'scripts/audit-affiliate-live.mjs',
  'scripts/audit-performance.mjs',
];

const list = mode === 'release' ? releaseScripts : staticScripts;
for (const s of list) {
  console.log(`\n>>> Running ${s}`);
  const res = spawnSync('node', [s], { stdio: 'inherit' });
  if (res.status !== 0) {
    console.error(`[FAIL] Audit failed at ${s}`);
    process.exit(res.status ?? 1);
  }
}
console.log(`\n=== ALL ${list.length} AUDITS COMPLETED (${mode.toUpperCase()}) ===`);
