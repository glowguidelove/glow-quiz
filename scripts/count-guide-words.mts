import { guides } from "../src/data/guides.ts";
import { dupes } from "../src/data/dupes.ts";
import { routineProfiles } from "../src/data/products.ts";

function strip(s: string) {
  return s
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_#>]/g, " ");
}
function words(s: string) {
  return strip(s).split(/\s+/).filter(Boolean).length;
}

function guideWords(g: (typeof guides)[0]) {
  let n = words(g.intro);
  for (const sec of g.sections) {
    for (const p of sec.paragraphs) n += words(p);
    if (sec.table) {
      for (const h of sec.table.headers) n += words(h);
      for (const row of sec.table.rows) for (const c of row) n += words(c);
      if (sec.table.caption) n += words(sec.table.caption);
    }
  }
  if (g.faqs) for (const f of g.faqs) n += words(f.question) + words(f.answer);
  return n;
}

function dupeWords(d: (typeof dupes)[0]) {
  let n = words(d.intro);
  for (const sec of d.sections) for (const p of sec.paragraphs) n += words(p);
  for (const f of d.faqs) n += words(f.question) + words(f.answer);
  return n;
}

const ranked = guides
  .map((g) => ({ slug: g.slug, words: guideWords(g), title: g.title }))
  .sort((a, b) => a.words - b.words);

const under400 = ranked.filter((g) => g.words < 400);
const under600 = ranked.filter((g) => g.words < 600);

console.log("TOTAL GUIDES", ranked.length);
console.log("UNDER 400", under400.length);
console.log("UNDER 600", under600.length);
console.log("\n=== UNDER 400 ===");
for (const g of under400) console.log(`${g.words}\t${g.slug}`);
console.log("\n=== 400-599 ===");
for (const g of ranked.filter((g) => g.words >= 400 && g.words < 600))
  console.log(`${g.words}\t${g.slug}`);

console.log("\n=== DUPES ===");
for (const d of dupes.map((d) => ({ slug: d.slug, words: dupeWords(d) })).sort((a,b)=>a.words-b.words))
  console.log(`${d.words}\t${d.slug}`);

console.log("\n=== ROUTINES (profile text only) ===");
for (const r of routineProfiles) {
  let n = words(r.title) + words(r.subtitle) + words(r.description);
  const any = r as Record<string, unknown>;
  if (Array.isArray(any.products)) {
    for (const p of any.products as Array<Record<string, string>>) {
      n += words(p.reason || "") + words(p.name || "") + words(p.category || "");
    }
  }
  if (Array.isArray(any.steps)) {
    for (const s of any.steps as Array<Record<string, string>>) {
      n += words(s.reason || "") + words(s.name || "") + words(JSON.stringify(s));
    }
  }
  console.log(`${n}\t${r.id}`);
}
console.log("\n=== ROUTINE SAMPLE KEYS ===");
console.log(Object.keys(routineProfiles[0]));
