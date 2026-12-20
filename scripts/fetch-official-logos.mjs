import fs from 'node:fs';
import path from 'node:path';

const clientDir = path.resolve('docs/public/assets/logos/clients');
const aiDir = path.resolve('docs/public/assets/logos/ai');
fs.mkdirSync(clientDir, { recursive: true });
fs.mkdirSync(aiDir, { recursive: true });

function isValidImageBuffer(buf, ext) {
  if (!buf || buf.length < 100) return false;
  if (ext === '.svg') {
    const str = buf.toString('utf8');
    return str.includes('<svg') && !str.includes('<!DOCTYPE html');
  }
  if (ext === '.png') {
    return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  return false;
}

async function tryDownload(urls, destBase) {
  for (const url of urls) {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ClashTuijianLogoFetch/1.0)' },
      });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      let ext = '.png';
      if (ct.includes('svg') || url.endsWith('.svg')) ext = '.svg';
      else if (ct.includes('jpeg') || ct.includes('jpg') || url.endsWith('.jpg')) ext = '.jpg';
      else if (ct.includes('png') || url.endsWith('.png')) ext = '.png';
      if (!isValidImageBuffer(buf, ext)) continue;
      const filePath = `${destBase}${ext}`;
      fs.writeFileSync(filePath, buf);
      return { ok: true, url, filePath, bytes: buf.length, ext };
    } catch {
      // try next
    } finally {
      clearTimeout(t);
    }
  }
  return { ok: false };
}

async function fetchItunesIcon(appId) {
  try {
    const res = await fetch(`https://itunes.apple.com/lookup?id=${appId}`);
    if (!res.ok) return [];
    const data = await res.json();
    const item = data.results?.[0];
    if (!item) return [];
    return [item.artworkUrl512, item.artworkUrl100].filter(Boolean);
  } catch {
    return [];
  }
}

const CLIENT_SOURCES = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    urls: [
      'https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev/dev/src-tauri/icons/128x128.png',
      'https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev/main/src-tauri/icons/128x128.png',
    ],
  },
  {
    id: 'mihomo',
    name: 'Mihomo',
    urls: [
      'https://raw.githubusercontent.com/MetaCubeX/mihomo/Meta/docs/logo.png',
      'https://avatars.githubusercontent.com/u/115926843?v=4',
    ],
  },
  {
    id: 'mihomo-party',
    name: 'Mihomo Party',
    urls: [
      'https://raw.githubusercontent.com/mihomo-party-org/mihomo-party/main/resources/icon.png',
      'https://avatars.githubusercontent.com/u/176902387?v=4',
    ],
  },
  {
    id: 'clash-nyanpasu',
    name: 'Clash Nyanpasu',
    urls: [
      'https://raw.githubusercontent.com/libnyanpasu/clash-nyanpasu/main/backend/tauri/icons/128x128.png',
      'https://avatars.githubusercontent.com/u/157592023?v=4',
    ],
  },
  {
    id: 'flclash',
    name: 'FlClash',
    urls: [
      'https://raw.githubusercontent.com/chen08209/FlClash/main/assets/images/icon.png',
      'https://raw.githubusercontent.com/chen08209/FlClash/main/windows/runner/resources/app_icon.png',
    ],
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    urls: [
      'https://raw.githubusercontent.com/2dust/v2rayN/master/v2rayN/v2rayN.Desktop/Assets/v2rayN.png',
      'https://avatars.githubusercontent.com/u/31833384?v=4',
    ],
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    urls: [
      'https://raw.githubusercontent.com/2dust/v2rayNG/master/V2rayNG/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png',
      'https://raw.githubusercontent.com/2dust/v2rayNG/master/V2rayNG/app/src/main/ic_launcher-playstore.png',
    ],
  },
  {
    id: 'sing-box',
    name: 'sing-box',
    urls: [
      'https://raw.githubusercontent.com/SagerNet/sing-box/dev-next/docs/assets/icon.svg',
      'https://raw.githubusercontent.com/SagerNet/sing-box/main/docs/assets/icon.svg',
      'https://avatars.githubusercontent.com/u/86657396?v=4',
    ],
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket',
    itunesId: '932747118',
    urls: [],
  },
  {
    id: 'stash',
    name: 'Stash',
    itunesId: '1596063349',
    urls: [],
  },
  {
    id: 'quantumult-x',
    name: 'Quantumult X',
    itunesId: '1443988620',
    urls: [],
  },
  {
    id: 'openclash',
    name: 'OpenClash',
    urls: [
      'https://raw.githubusercontent.com/vernesong/OpenClash/master/img/logo.png',
      'https://avatars.githubusercontent.com/u/42875168?v=4',
    ],
  },
];

// Official SVG brand marks via jsDelivr lobehub/lobe-icons (official brand SVGs) & simple-icons
const AI_SOURCES = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    urls: [
      'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/openai.svg',
      'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/openai.svg',
    ],
  },
  {
    id: 'claude',
    name: 'Claude',
    urls: [
      'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/claude-color.svg',
      'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/anthropic.svg',
    ],
  },
  {
    id: 'gemini',
    name: 'Gemini',
    urls: [
      'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/gemini-color.svg',
      'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/googlegemini.svg',
    ],
  },
  {
    id: 'copilot',
    name: 'Microsoft Copilot',
    urls: [
      'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/copilot-color.svg',
      'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/microsoft.svg',
    ],
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    urls: [
      'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/perplexity-color.svg',
      'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/perplexity.svg',
    ],
  },
  {
    id: 'grok',
    name: 'Grok',
    urls: [
      'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/grok.svg',
      'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/xai.svg',
    ],
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    urls: [
      'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/deepseek-color.svg',
      'https://avatars.githubusercontent.com/u/148330874?v=4',
    ],
  },
];

const results = { clients: [], ai: [] };

for (const c of CLIENT_SOURCES) {
  let urls = [...c.urls];
  if (c.itunesId) {
    const itunesUrls = await fetchItunesIcon(c.itunesId);
    urls = [...itunesUrls, ...urls];
  }
  const res = await tryDownload(urls, path.join(clientDir, c.id));
  results.clients.push({ id: c.id, name: c.name, ...res });
  console.log(`[CLIENT] ${c.id.padEnd(16)} => ${res.ok ? `OK (${res.ext}, ${res.bytes}B) ${res.url}` : 'FALLBACK_TEXT'}`);
}

for (const a of AI_SOURCES) {
  const res = await tryDownload(a.urls, path.join(aiDir, a.id));
  results.ai.push({ id: a.id, name: a.name, ...res });
  console.log(`[AI]     ${a.id.padEnd(16)} => ${res.ok ? `OK (${res.ext}, ${res.bytes}B) ${res.url}` : 'FALLBACK_TEXT'}`);
}

fs.mkdirSync(path.resolve('reports'), { recursive: true });
fs.writeFileSync(path.resolve('reports/logo-fetch.json'), JSON.stringify(results, null, 2), 'utf8');
