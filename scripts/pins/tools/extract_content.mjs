// Bundles the repo's TS data files (no Next/aliases needed) and dumps plain JSON for the pin generator.
// usage: node extract_content.mjs <repo-dir> <out.json>
import { build } from "esbuild";
import { existsSync, writeFileSync, mkdtempSync, writeFileSync as wf } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const repo = resolve(process.argv[2] || "../../repo-snapshot");
const out = resolve(process.argv[3] || "../content.json");
const tmp = mkdtempSync(join(tmpdir(), "pins-"));
const stub = join(tmp, "affiliate-stub.mjs");
wf(stub, `const f=(...a)=>String(a[a.length-1]??"");
export const amazonUrl=f, amazonCaUrl=f, awinGlowRecipeUrl=f, cjPaulasChoiceUrl=f, dermstoreSearchLink=f, dermstoreLink=f, misshaLink=f, rakutenSupergoopUrl=f, awinSolviUrl=f;
export const extractAmazonAsin=()=>null;
export const canadaOptionForAsin=(asin)=>({label:"Amazon.ca",url:String(asin??"")});
export const canadaOptionForAmazonUrl=()=>null;
export const BRANDS_NEEDING_APPROVAL=[];`);
const giftFile = join(repo, "src/data/gift-guides.ts");
const hasGifts = existsSync(giftFile);
const newYearFile = join(repo, "src/data/newyear-guides.ts");
const hasNewYear = existsSync(newYearFile);
const dupesBatch2File = join(repo, "src/data/dupes-batch2.ts");
const hasDupesBatch2 = existsSync(dupesBatch2File);
const glossaryFile = join(repo, "src/data/ingredient-glossary.ts");
const hasGlossary = existsSync(glossaryFile);
const entry = join(tmp, "entry.ts");
wf(entry, `
export { guides } from ${JSON.stringify(join(repo, "src/data/guides.ts"))};
export { dupes } from ${JSON.stringify(join(repo, "src/data/dupes.ts"))};
export { routineProfiles } from ${JSON.stringify(join(repo, "src/data/products.ts"))};
export { ingredients, conflictRules, seoPairPages, VERDICT_LABELS } from ${JSON.stringify(join(repo, "src/data/ingredient-conflicts.ts"))};
${hasGifts ? `export { giftGuides } from ${JSON.stringify(giftFile)};` : "export const giftGuides = [];"}
${hasNewYear ? `export { newYearGuides } from ${JSON.stringify(newYearFile)};` : "export const newYearGuides = [];"}
${hasDupesBatch2 ? `export { dupesBatch2 } from ${JSON.stringify(dupesBatch2File)};` : "export const dupesBatch2 = [];"}
${hasGlossary ? `export { ingredientGlossary } from ${JSON.stringify(glossaryFile)};` : "export const ingredientGlossary = [];"}
`);
const bundle = join(tmp, "bundle.mjs");
await build({
  entryPoints: [entry], bundle: true, format: "esm", platform: "node", outfile: bundle,
  alias: { "@/lib/affiliate": stub },
  plugins: [{ name: "ts-alias", setup(b) {
    b.onResolve({ filter: /^@\// }, (a) => {
      if (a.path === "@/lib/affiliate") return { path: stub };
      return { path: join(repo, "src", a.path.slice(2) + ".ts") };
    });
  }}],
  logLevel: "error",
});
const m = await import(pathToFileURL(bundle).href);
const guides = [...m.guides];
let giftAdded = 0;
for (const g of (m.giftGuides || [])) {
  if (!guides.some((x) => x.slug === g.slug)) {
    guides.push(g);
    giftAdded += 1;
  }
}
let newYearAdded = 0;
for (const g of (m.newYearGuides || [])) {
  if (!guides.some((x) => x.slug === g.slug)) {
    guides.push(g);
    newYearAdded += 1;
  }
}
const dupes = [...m.dupes];
let dupeAdded = 0;
for (const d of (m.dupesBatch2 || [])) {
  if (!dupes.some((x) => x.slug === d.slug)) {
    dupes.push(d);
    dupeAdded += 1;
  }
}
const ingredientGlossary = m.ingredientGlossary || [];
writeFileSync(out, JSON.stringify({
  guides, dupes, routines: m.routineProfiles,
  ingredients: m.ingredients, conflictRules: m.conflictRules, seoPairPages: m.seoPairPages,
  verdictLabels: m.VERDICT_LABELS,
  ingredientGlossary,
}, null, 1));
console.log(
  "wrote", out,
  "guides", guides.length,
  "giftGuides", (m.giftGuides || []).length, "newly merged", giftAdded,
  "newYearGuides", (m.newYearGuides || []).length, "newly merged", newYearAdded,
  "dupes", dupes.length, "dupesBatch2", (m.dupesBatch2 || []).length, "newly merged", dupeAdded,
  "routines", m.routineProfiles.length, "pairs", m.seoPairPages.length,
  "glossary", ingredientGlossary.length,
);
