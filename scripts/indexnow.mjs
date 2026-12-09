/**
 * Submit the live sitemap to IndexNow.
 *
 * Usage:
 *   node scripts/indexnow.mjs
 *   node scripts/indexnow.mjs --dry-run
 *
 * The key is the single public/<32 hex chars>.txt file. Its contents must
 * match the file name. IndexNow checks https://www.benfordcpa.com/<key>.txt
 * on www, so run this after that file is live in production.
 *
 * SITEMAP_URL overrides the sitemap address. The default is the production
 * sitemap.
 */

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const HOST = "www.benfordcpa.com";
const SITEMAP_URL =
  process.env.SITEMAP_URL ?? `https://${HOST}/sitemap.xml`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const DRY_RUN = process.argv.includes("--dry-run");

function loadKey() {
  const publicDir = join(process.cwd(), "public");
  const keyFiles = readdirSync(publicDir).filter((name) =>
    /^[a-f0-9]{32}\.txt$/.test(name),
  );

  if (keyFiles.length !== 1) {
    throw new Error(
      `Expected exactly one 32-character hex key file in public/, found ${keyFiles.length}.`,
    );
  }

  const fileName = keyFiles[0];
  const key = fileName.slice(0, -4);
  const contents = readFileSync(join(publicDir, fileName), "utf8").trim();

  if (contents !== key) {
    throw new Error(
      `Key file public/${fileName} must contain only the key ${key}.`,
    );
  }

  return key;
}

function sitemapUrls(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)]
    .map((match) => match[1].replaceAll("&amp;", "&"))
    .filter((url) => {
      try {
        return new URL(url).host === HOST;
      } catch {
        return false;
      }
    });
}

async function main() {
  const key = loadKey();
  const keyLocation = `https://${HOST}/${key}.txt`;

  const sitemapResponse = await fetch(SITEMAP_URL);
  if (!sitemapResponse.ok) {
    throw new Error(
      `Sitemap request failed: ${sitemapResponse.status} ${SITEMAP_URL}`,
    );
  }

  const urlList = sitemapUrls(await sitemapResponse.text());
  if (urlList.length === 0) {
    throw new Error(`No ${HOST} URLs found in ${SITEMAP_URL}.`);
  }

  const body = {
    host: HOST,
    key,
    keyLocation,
    urlList,
  };

  console.log(`IndexNow key location: ${keyLocation}`);
  console.log(`Sitemap: ${SITEMAP_URL}`);
  console.log(`URLs: ${urlList.length}`);

  if (DRY_RUN) {
    for (const url of urlList) console.log(url);
    console.log("Dry run: no request sent.");
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(body),
  });
  const responseText = await response.text();

  console.log(`HTTP ${response.status}`);
  if (responseText) console.log(responseText);

  if (response.status !== 200 && response.status !== 202) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
