#!/usr/bin/env node
/**
 * Ping IndexNow with every URL from the live production sitemap.
 * Safe to re-run: IndexNow accepts duplicate submissions.
 *
 * Usage: npm run indexnow
 * Env (optional):
 *   INDEXNOW_KEY       — 32-char hex key (default: committed public key)
 *   INDEXNOW_HOST      — host without protocol (default: www.glowguide.love)
 *   INDEXNOW_SITEMAP   — sitemap URL (default: https://www.glowguide.love/sitemap.xml)
 */

import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

/** Committed IndexNow key (also served at public/<key>.txt). */
const DEFAULT_KEY = "36aa92fd35a411f411964d581507db86";

const HOST = process.env.INDEXNOW_HOST || "www.glowguide.love";
const SITEMAP_URL =
  process.env.INDEXNOW_SITEMAP || `https://${HOST}/sitemap.xml`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

function resolveKey() {
  const key = (process.env.INDEXNOW_KEY || DEFAULT_KEY).trim().toLowerCase();
  if (!/^[a-f0-9]{32}$/.test(key)) {
    throw new Error("INDEXNOW_KEY must be a 32-character hex string.");
  }

  const keyPath = join(ROOT, "public", `${key}.txt`);
  if (!existsSync(keyPath)) {
    throw new Error(`Missing key file at public/${key}.txt`);
  }

  const fileKey = readFileSync(keyPath, "utf8").trim().toLowerCase();
  if (fileKey !== key) {
    throw new Error(
      `public/${key}.txt contents do not match the expected IndexNow key.`,
    );
  }

  return key;
}

function extractLocs(xml) {
  const locs = [];
  const re = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
  let match;
  while ((match = re.exec(xml)) !== null) {
    locs.push(match[1].trim());
  }
  return [...new Set(locs)];
}

async function main() {
  const key = resolveKey();
  const keyLocation = `https://${HOST}/${key}.txt`;

  console.log(`Fetching sitemap: ${SITEMAP_URL}`);
  const sitemapRes = await fetch(SITEMAP_URL, {
    headers: { "user-agent": "GlowGuide-IndexNow/1.0" },
  });
  if (!sitemapRes.ok) {
    throw new Error(`Sitemap fetch failed: HTTP ${sitemapRes.status}`);
  }

  const xml = await sitemapRes.text();
  const urlList = extractLocs(xml);
  if (urlList.length === 0) {
    throw new Error("No <loc> URLs found in sitemap.");
  }

  console.log(`Submitting ${urlList.length} URL(s) to IndexNow…`);
  console.log(`keyLocation: ${keyLocation}`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key,
      keyLocation,
      urlList,
    }),
  });

  const text = await res.text().catch(() => "");
  console.log(`IndexNow HTTP status: ${res.status}`);
  if (text) {
    console.log(`IndexNow response: ${text.slice(0, 500)}`);
  }

  // 200 = OK, 202 = Accepted. Re-runs are fine.
  if (res.status !== 200 && res.status !== 202) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
