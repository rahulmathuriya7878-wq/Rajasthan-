import fs from 'node:fs/promises';
import path from 'node:path';

const ORIGIN = 'https://rajasthanvacancy.online';
const HOST = 'rajasthanvacancy.online';
const INDEXNOW_KEY = '8f4c2a9e7b1d4f60a3c5e9b2d7f148a0';

async function readSitemapUrls(filePath) {
  try {
    const xml = await fs.readFile(filePath, 'utf8');
    return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim());
  } catch {
    return [];
  }
}

async function pingWebSub() {
  const res = await fetch('https://pubsubhubbub.appspot.com/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      'hub.mode': 'publish',
      'hub.url': `${ORIGIN}/rss.xml`,
    }),
  });
  console.log(`WebSub (Google Feed Hub): HTTP ${res.status}`);
}

async function pingIndexNow(urlList) {
  if (urlList.length === 0) return;
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: `${ORIGIN}/${INDEXNOW_KEY}.txt`,
      urlList,
    }),
  });
  console.log(`IndexNow (${urlList.length} URLs): HTTP ${res.status}`);
}

async function main() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const postUrls = await readSitemapUrls(path.join(distDir, 'post-sitemap.xml'));
  const coreUrls = await readSitemapUrls(path.join(distDir, 'sitemap.xml'));
  const uniqueUrls = Array.from(new Set([...coreUrls, ...postUrls]));

  await Promise.all([pingWebSub(), pingIndexNow(uniqueUrls)]);
}

main().catch((err) => {
  console.error('Indexing ping failed:', err);
  process.exitCode = 1;
});
