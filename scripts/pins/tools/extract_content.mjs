// Bundles the repo's TS data files (no Next/aliases needed) and dumps plain JSON for the pin generator.
// usage: node extract_content.mjs <repo-dir> <out.json>
import { build } from "esbuild";
import { writeFileSync, mkdtempSync, writeFileSync as wf } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const repo = resolve(process.argv[2] || "../../repo-snapshot");
const out = resolve(process.argv[3] || "../content.json");
const tmp = mkdtempSync(join(tmpdir(), "pins-"));
const stub = join(tmp, "affiliate-stub.mjs");
wf(stub, `const f=(...a)=>String(a[a.length-1]??"");
export const amazonUrl=f, amazonCaUrl=f, awinGlowRecipeUrl=f, cjPaulasChoiceUrl=f, dermstoreSearchLink=f, dermstoreLink=f, misshaLink=f, rakutenSupergoopUrl=f, awinSolviUrl=f;
export const BRANDS_NEEDING_APPROVAL=[];`);
const entry = join(tmp, "entry.ts");
wf(entry, `
export { guides } from ${JSON.stringify(join(repo, "src/data/guides.ts"))};
export { dupes } from ${JSON.stringify(join(repo, "src/data/dupes.ts"))};
export { routineProfiles } from ${JSON.stringify(join(repo, "src/data/products.ts"))};
export { ingredients, conflictRules, seoPairPages, VERDICT_LABELS } from ${JSON.stringify(join(repo, "src/data/ingredient-conflicts.ts"))};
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
writeFileSync(out, JSON.stringify({
  guides: m.guides, dupes: m.dupes, routines: m.routineProfiles,
  ingredients: m.ingredients, conflictRules: m.conflictRules, seoPairPages: m.seoPairPages,
  verdictLabels: m.VERDICT_LABELS,
}, null, 1));
console.log("wrote", out, "guides", m.guides.length, "dupes", m.dupes.length, "routines", m.routineProfiles.length, "pairs", m.seoPairPages.length);
