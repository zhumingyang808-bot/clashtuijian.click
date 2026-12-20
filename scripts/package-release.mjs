import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const releasesDir = path.join(root, 'releases');
const distProd = path.join(root, 'dist-prod');

if (!fs.existsSync(distProd)) {
  console.error('[FAIL] dist-prod/ does not exist. Run npm run build:prod first.');
  process.exit(1);
}

fs.mkdirSync(releasesDir, { recursive: true });
const staging = path.join(releasesDir, '_staging');
if (fs.existsSync(staging)) fs.rmSync(staging, { recursive: true, force: true });
fs.mkdirSync(staging, { recursive: true });

function copyDir(src, dest, excludeNames = new Set()) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (excludeNames.has(entry.name)) continue;
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(s, d, excludeNames);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

function zipFolder(folderPath, zipPath) {
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
  const ps = `Compress-Archive -Path "${folderPath}\\*" -DestinationPath "${zipPath}" -Force`;
  const res = spawnSync('powershell', ['-NoProfile', '-Command', ps], { stdio: 'inherit' });
  if (res.status !== 0) {
    console.error(`[FAIL] Failed to zip ${zipPath}`);
    process.exit(1);
  }
}

function sha256(filePath) {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

// 1. GitHub Source Package (clean source without node_modules, dist-*, releases, private, reports)
const srcStage = path.join(staging, 'github-source');
copyDir(
  root,
  srcStage,
  new Set(['node_modules', 'dist-prod', 'dist-preview', 'releases', 'private', 'reports', '.git', '.vitepress']),
);
// Include docs/.vitepress (exclude cache/dist)
copyDir(
  path.join(root, 'docs', '.vitepress'),
  path.join(srcStage, 'docs', '.vitepress'),
  new Set(['cache', 'dist']),
);
const versionTag = process.argv[2] || 'v1.1-final';
const githubZip = path.join(releasesDir, `clashtuijian-click-github-source-${versionTag}.zip`);
zipFolder(srcStage, githubZip);

// 2. Apache Static Package (dist-prod without _headers)
const apacheStage = path.join(staging, 'apache');
copyDir(distProd, apacheStage, new Set(['_headers']));
const apacheZip = path.join(releasesDir, `clashtuijian-click-apache-${versionTag}.zip`);
zipFolder(apacheStage, apacheZip);

// 3. Cloudflare Pages Static Package (dist-prod without .htaccess)
const cfStage = path.join(staging, 'cloudflare-pages');
copyDir(distProd, cfStage, new Set(['.htaccess']));
const cfZip = path.join(releasesDir, `clashtuijian-click-cloudflare-pages-${versionTag}.zip`);
zipFolder(cfStage, cfZip);

// Clean staging
fs.rmSync(staging, { recursive: true, force: true });

// Write SHA256SUMS-v1.1.txt
const zips = [githubZip, apacheZip, cfZip];
const lines = zips.map((z) => {
  const h = sha256(z);
  const size = fs.statSync(z).size;
  console.log(`[ZIP] ${path.basename(z)} | ${(size / 1024 / 1024).toFixed(2)} MB | SHA256: ${h}`);
  return `${h}  ${path.basename(z)}`;
});
const sumsFile = `SHA256SUMS-${versionTag}.txt`;
fs.writeFileSync(path.join(releasesDir, sumsFile), lines.join('\n') + '\n', 'utf8');
console.log(`[OK] Wrote releases/${sumsFile}`);
