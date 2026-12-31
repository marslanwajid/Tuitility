#!/usr/bin/env node
// Pings IndexNow (Bing, Yandex, Seznam, Naver, Yep) with the URLs in the site sitemap.
// Usage:
//   node scripts/indexnow.mjs                 -> submit every URL in the sitemap
//   node scripts/indexnow.mjs /math /contact  -> submit only the given paths or URLs
//   node scripts/indexnow.mjs --dry-run       -> print the payload without sending it
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://tuitility.vercel.app';
const HOST = new URL(SITE_URL).host;
const publicDir = path.join(process.cwd(), 'public');
const keyFile = fs.readdirSync(publicDir).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) {
  console.error('IndexNow key file (public/<32 hex chars>.txt) not found.');
  process.exit(1);
}
const key = keyFile.replace(/\.txt$/, '');
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const targets = args.filter((a) => !a.startsWith('--'));

async function sitemapUrls() {
  const res = await fetch(`${SITE_URL}/sitemap.xml`);
  if (!res.ok) throw new Error(`Could not fetch sitemap: HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const urlList = targets.length
  ? targets.map((t) => (t.startsWith('http') ? t : `${SITE_URL}${t.startsWith('/') ? '' : '/'}${t}`))
  : await sitemapUrls();

const payload = { host: HOST, key, keyLocation: `${SITE_URL}/${key}.txt`, urlList };
console.log(`IndexNow: ${urlList.length} URL(s), key file ${payload.keyLocation}`);
if (dryRun) {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
if (!res.ok && res.status !== 202) process.exit(1);
