import { guides } from "../src/data/guides.ts";
import { dupes } from "../src/data/dupes.ts";
import { dupesBatch2 } from "../src/data/dupes-batch2.ts";
import { ingredientGlossary } from "../src/data/ingredient-glossary.ts";
import { routineProfiles } from "../src/data/products.ts";
import { getShopBoxProducts } from "../src/data/shop-boxes.ts";
import fs from "node:fs";
import path from "node:path";

type Row = { path: string; title: string; tlen: number; desc: string; dlen: number };
const rows: Row[] = [];
function add(path: string, title: string, desc: string) {
  rows.push({ path, title, tlen: title.length, desc, dlen: (desc || "").length });
}

for (const g of guides) {
  add("/guides/" + g.slug, `${g.title} — GlowGuide`, g.description);
}
for (const d of [...dupes, ...dupesBatch2]) {
  add("/dupes/" + d.slug, `${d.title} — GlowGuide`, d.description);
}
for (const e of ingredientGlossary) {
  add("/ingredients/" + e.slug, `${e.name} — GlowGuide`, e.description || "");
}
for (const r of routineProfiles) {
  add("/routines/" + r.id, `${r.title} — GlowGuide`, r.subtitle || "");
}

// Also scan static page metadata titles from app/**/page.tsx
function walk(dir: string, out: string[] = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (ent.name === "page.tsx") out.push(p);
  }
  return out;
}
const pages = walk("src/app");
for (const file of pages) {
  if (file.includes("[")) continue; // dynamic handled via data
  const src = fs.readFileSync(file, "utf8");
  const titleMatch = src.match(/title:\s*["'`]([^"'`]+)["'`]/);
  const descMatch = src.match(/description:\s*["'`]([^"'`]+)["'`]/);
  if (titleMatch) {
    const rel = file.replace(/^src\/app/, "").replace(/\/page\.tsx$/, "") || "/";
    const webPath = rel === "" ? "/" : rel;
    add(webPath, titleMatch[1], descMatch?.[1] || "");
  }
}

const longT = rows.filter((r) => r.tlen > 60).sort((a, b) => b.tlen - a.tlen);
const shortD = rows.filter((r) => r.dlen > 0 && r.dlen < 120).sort((a, b) => a.dlen - b.dlen);
const longD = rows.filter((r) => r.dlen > 155).sort((a, b) => b.dlen - a.dlen);
const bareLong = guides.filter((g) => g.title.length > 60);

console.log(JSON.stringify({
  pages: rows.length,
  longTitles: longT.length,
  bareGuideTitlesOver60: bareLong.length,
  shortDesc: shortD.length,
  longDesc: longD.length,
}, null, 2));
console.log("\nLONG TITLES:");
for (const r of longT) console.log(r.tlen, r.path, "|", r.title);
console.log("\nSHORT DESC count", shortD.length);
for (const r of shortD) console.log(r.dlen, r.path);
console.log("\nLONG DESC count", longD.length);
for (const r of longD) console.log(r.dlen, r.path);

const comps = guides.filter((g) => g.eyebrow === "Comparison");
const compsNoTable = comps.filter((g) => !g.sections.some((s) => s.table));
console.log("\ncomparison", comps.length, "no table", compsNoTable.length);
for (const g of compsNoTable) console.log("NOTABLE", g.slug);

let both = 0;
for (const g of guides) {
  if (g.quickPicks?.length && getShopBoxProducts(g.slug)?.length) {
    both++;
    console.log("DUAL", g.slug);
  }
}
console.log("dual", both);

// phrase samples in guide section headings
const headings = new Map<string, number>();
for (const g of guides) for (const s of g.sections) {
  headings.set(s.heading, (headings.get(s.heading) || 0) + 1);
}
console.log("\nRepeated headings (>=5):");
[...headings.entries()].filter(([,n]) => n >= 5).sort((a,b)=>b[1]-a[1]).forEach(([h,n]) => console.log(n, h));
