import { readFileSync } from "fs";
import { pathToFileURL } from "url";

// Dynamic import compiled-ish via tsx recommended; this mjs parses guides.ts lightly.
const guidesSrc = readFileSync(new URL("../src/data/guides.ts", import.meta.url), "utf8");
const productsSrc = readFileSync(new URL("../src/data/products.ts", import.meta.url), "utf8");
const routineRelatedSrc = readFileSync(
  new URL("../src/data/routine-related-guides.ts", import.meta.url),
  "utf8",
);

const guideSlugs = new Set(
  [...guidesSrc.matchAll(/slug:\s*"([a-z0-9\-]+)"/g)].map((m) => m[1]),
);
// routines use id: in routineProfiles — filter by context roughly
const routineIds = new Set(
  [...productsSrc.matchAll(/^\s+id:\s*"([a-z0-9\-]+)"/gm)].map((m) => m[1]),
);

const broken = [];
const linkRe = /\]\((\/(?:guides|routines)\/[a-z0-9\-]+)\)/g;
for (const m of guidesSrc.matchAll(linkRe)) {
  const href = m[1];
  if (href.startsWith("/guides/")) {
    const slug = href.slice(8);
    if (!guideSlugs.has(slug)) broken.push(`guides.ts markdown -> ${href}`);
  } else {
    const id = href.slice(10);
    if (!routineIds.has(id)) broken.push(`guides.ts markdown -> ${href}`);
  }
}
for (const m of guidesSrc.matchAll(/relatedGuides:\s*\[[\s\S]*?\]/g)) {
  for (const s of m[0].matchAll(/slug:\s*"([a-z0-9\-]+)"/g)) {
    if (!guideSlugs.has(s[1])) broken.push(`relatedGuides -> ${s[1]}`);
  }
}
for (const m of routineRelatedSrc.matchAll(/slug:\s*"([a-z0-9\-]+)"/g)) {
  if (!guideSlugs.has(m[1])) broken.push(`routine-related-guides -> ${m[1]}`);
}

if (broken.length) {
  console.error("Broken internal links:\n" + broken.join("\n"));
  process.exit(1);
}
console.log(
  `OK: ${guideSlugs.size} guide slugs, ${routineIds.size} routine ids, no broken internal hrefs.`,
);
