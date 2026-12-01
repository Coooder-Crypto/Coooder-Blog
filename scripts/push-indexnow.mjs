import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const SITE_HOST = process.env.INDEXNOW_HOST || 'coooder.space';
const SITE_URL = `https://${SITE_HOST}`;
const API_ENDPOINT = 'https://api.indexnow.org/indexnow';

function parseArgs(argv) {
  const urls = [];
  let dryRun = false;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--url' && argv[i + 1]) {
      urls.push(argv[i + 1]);
      i += 1;
    }
  }
  return { urls, dryRun };
}

function readSitemapUrls() {
  const sitemapPath = path.resolve('out/sitemap.xml');
  if (!existsSync(sitemapPath)) {
    throw new Error('Missing out/sitemap.xml — run `yarn build` first or pass --url <url>.');
  }
  const xml = readFileSync(sitemapPath, 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function main() {
  const { urls: cliUrls, dryRun } = parseArgs(process.argv.slice(2));
  const key = (process.env.INDEXNOW_KEY || '').trim();
  const urlList = cliUrls.length > 0 ? cliUrls : readSitemapUrls();

  if (urlList.length === 0) {
    console.log('No URLs to submit.');
    return;
  }

  const payload = {
    host: SITE_HOST,
    key: key || '<SET_INDEXNOW_KEY>',
    keyLocation: `${SITE_URL}/${key || '<SET_INDEXNOW_KEY>'}.txt`,
    urlList,
  };

  if (dryRun || !key) {
    if (!key) {
      console.log('INDEXNOW_KEY is not set; printing dry-run payload.');
      console.log('To enable: generate a 32-char hex key, save it to public/<KEY>.txt, deploy, then run:');
      console.log('  INDEXNOW_KEY=<KEY> yarn seo:indexnow');
    }
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const keyFile = path.resolve('public', `${key}.txt`);
  if (!existsSync(keyFile)) {
    throw new Error(`Missing verification file ${keyFile}. Create it containing only your key and deploy first.`);
  }

  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`IndexNow submission failed: HTTP ${response.status} — ${body}`);
  }

  console.log(`IndexNow accepted ${urlList.length} URL(s) for ${SITE_HOST} (HTTP ${response.status}).`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
