import fs from 'node:fs';
import path from 'node:path';

const HOST = 'clashtuijian.click';
const SITE_URL = `https://${HOST}`;
const KEY = '8f4c2a9e7b1d4056a3c8e91f204b7d6e';
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

async function loadUrls() {
  // Prefer live sitemap.xml; fallback to local dist-prod/sitemap.xml
  try {
    const res = await fetch(`${SITE_URL}/sitemap.xml`, { signal: AbortSignal.timeout(10000) });
    if (res.ok) {
      const xml = await res.text();
      const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
      if (urls.length > 0) return { source: 'live-sitemap', urls };
    }
  } catch {
    // fallback to local
  }
  const localPath = path.resolve('dist-prod/sitemap.xml');
  if (fs.existsSync(localPath)) {
    const xml = fs.readFileSync(localPath, 'utf8');
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    return { source: 'local-sitemap', urls };
  }
  return { source: 'none', urls: [] };
}

async function main() {
  // 1. Verify live key file is reachable on the public domain first
  let keyLive = false;
  let keyStatus = null;
  try {
    const keyRes = await fetch(KEY_LOCATION, { signal: AbortSignal.timeout(10000) });
    keyStatus = keyRes.status;
    const text = (await keyRes.text()).trim();
    keyLive = keyRes.ok && text === KEY;
  } catch (err) {
    console.log(`[INDEXNOW] Key file not reachable yet at ${KEY_LOCATION} (${err.message}).`);
  }

  if (!keyLive) {
    console.log(
      `[INDEXNOW] Skipped live push: ${KEY_LOCATION} returned status=${keyStatus ?? 'unreachable'}. Once ${SITE_URL} is deployed live, this script/workflow will automatically submit to Bing IndexNow.`,
    );
    process.exit(0);
  }

  const { source, urls } = await loadUrls();
  if (urls.length === 0) {
    console.error('[INDEXNOW] No URLs found in sitemap.xml.');
    process.exit(1);
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });

  const body = await res.text().catch(() => '');
  console.log(`[INDEXNOW] source=${source} urls=${urls.length} httpStatus=${res.status} body=${body || '(empty)'}`);
  if (res.status !== 200 && res.status !== 202) {
    console.error('[INDEXNOW] Submission returned unexpected status.');
    process.exit(1);
  }
  console.log('[INDEXNOW] Successfully notified Bing / IndexNow endpoint.');
}

main();
