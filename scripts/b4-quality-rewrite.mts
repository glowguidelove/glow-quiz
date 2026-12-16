/**
 * B4 quality pass: phrase variation, title/meta length, comparison tables.
 * Run: npx tsx scripts/b4-quality-rewrite.mts
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

const HONEST_LIMITS_ALTS = [
  "What this won't do",
  "Keep expectations realistic",
  "Limits of this guide",
  "What we won't claim",
  "Straight talk on limits",
  "Where honesty matters",
  "Realistic boundaries",
  "What results language means here",
  "Caveats before you buy",
  "Stay clear-eyed about results",
];

const WHO_SUITS_ALTS = [
  "Who each pick fits",
  "Best match by skin situation",
  "Who these picks help",
  "Fit check for each pick",
  "Matching picks to skin",
];

const QUICK_COMPARE_ALTS = [
  "At-a-glance comparison",
  "Head-to-head snapshot",
  "Compare the options",
  "Side-by-side snapshot",
  "Quick product contrast",
];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function pick<T>(arr: T[], key: string): T {
  return arr[hash(key) % arr.length];
}

/** Phrase rewrites that keep meaning without inventing credentials. */
function rewritePhrases(text: string, key: string): string {
  let out = text;

  // Heading-only exact replacements handled separately for section.heading fields in TS.
  out = out.replace(/heading:\s*"Honest limits"/g, () => {
    return `heading: "${pick(HONEST_LIMITS_ALTS, key + "hl" + out.length)}"`;
  });
  out = out.replace(/heading:\s*"Who each pick suits"/g, () => {
    return `heading: "${pick(WHO_SUITS_ALTS, key + "ws" + out.length)}"`;
  });
  out = out.replace(/heading:\s*"Quick comparison"/g, () => {
    return `heading: "${pick(QUICK_COMPARE_ALTS, key + "qc" + out.length)}"`;
  });

  // "Suits " sentence starts / list items
  out = out.replace(/(^|[."]\s+|")Suits /g, (_m, pre) => {
    const alts = [
      "Works well for ",
      "A fit for ",
      "Best when you have ",
      "Good match for ",
      "Aimed at ",
      "Helpful if you have ",
    ];
    // "Best when you have " needs careful use — keep "Works well for" as safer default for most
    const safer = ["Works well for ", "A fit for ", "Good match for ", "Aimed at ", "Helpful for "];
    return pre + pick(safer, key + "suits" + _m.length);
  });

  // "the look of X" — keep cosmetic-safe wording
  out = out.replace(/\bthe look of\b/gi, (m) => {
    const alts = [
      "how",
      "visible",
      "the appearance of",
      "surface",
      "the visible signs of",
    ];
    // Grammar: "how X" needs "how X appears" — use appearance phrasing that fits mid-sentence
    const mid = [
      "the appearance of",
      "visible",
      "how we see",
      "surface-level",
      "the visible side of",
    ];
    // Prefer "the appearance of" / "visible" patterns that work mid-phrase
    const choice = pick(
      ["the appearance of", "visible", "the appearance of", "softening of", "the appearance of"],
      key + m + out.length,
    );
    if (choice === "visible") return "visible";
    if (choice === "softening of") return "softening of";
    return choice;
  });

  // Fix awkward "visible oil control" etc. by a second pass for common nouns after "visible "
  out = out.replace(
    /\bvisible (oil control|pores|uneven tone|firmness|redness|dark spots|dullness|fine lines|texture|pigment|marks|discoloration|clogged pores|barrier lipids)\b/gi,
    (_m, noun) => `the appearance of ${noun}`,
  );

  // "lane" metaphor (word boundary) — avoid breaking "Laneige"
  out = out.replace(/\blane\b/g, () =>
    pick(["path", "option", "direction", "route", "focus", "category"], key + "lane" + out.length),
  );

  // stock "brief" in brand-brief sense
  out = out.replace(/\bbrand brief\b/gi, "brand shortlist");
  out = out.replace(/\ba skin concern or brand brief\b/gi, "a skin concern or brand shortlist");

  // lab scores / awards stock lines
  out = out.replace(
    /We are not ranking with private lab scores[^.]*\./g,
    "We are not inventing private ranking scores — everyday wearability wins.",
  );
  out = out.replace(
    /We are not ranking SPF with private lab scores[^.]*\./g,
    "We are not inventing private SPF ranking scores — daily wearability wins.",
  );
  out = out.replace(
    /We do not invent lab scores or “niacinamide cancels retinol” myths as medical fact\./g,
    "We do not invent ranking scores or treat “niacinamide cancels retinol” myths as medical fact.",
  );
  out = out.replace(
    /We do not invent lab scores for foam height or “pore detox\.”/g,
    "We do not invent ranking scores for foam height or “pore detox.”",
  );
  out = out.replace(
    /not awards or lab scores/gi,
    "not trophy rankings or private scores",
  );

  return out;
}

/** Title shorteners: map slug -> new title (full composed with — GlowGuide must be ≤60). */
const TITLE_FIXES: Record<string, string> = {
  "best-skincare-products-2026-combination-skin":
    "Best combo-skin products (2026)",
  "best-skincare-products-2026-acne-prone-skin":
    "Best acne-prone products (2026)",
  "best-skincare-products-2026-sensitive-skin":
    "Best sensitive-skin products (2026)",
  "best-skincare-products-2026-oily-skin": "Best oily-skin products (2026)",
  "best-skincare-products-2026-dry-skin": "Best dry-skin products (2026)",
  "paulas-choice-azelaic-acid-vs-the-ordinary-azelaic-acid":
    "Paula's Choice vs Ordinary azelaic",
  "cerave-resurfacing-retinol-vs-paulas-choice-1-retinol":
    "CeraVe vs Paula's Choice retinol",
  "azelaic-acid-and-vitamin-c": "Azelaic acid with vitamin C?",
  "is-la-roche-posay-toleriane-worth-it": "Is LRP Toleriane worth it?",
  "fragrance-free-skincare-routine-for-sensitive-skin":
    "Fragrance-free sensitive routine",
  "benzoyl-peroxide-and-retinol": "Benzoyl peroxide with retinol?",
};

function clampDesc(desc: string, slug: string): string {
  const t = desc.replace(/\s+/g, " ").trim();
  if (t.length >= 120 && t.length <= 155) return t;

  if (t.length > 155) {
    // Trim at sentence or word boundary near 150
    const cut = t.slice(0, 152);
    const lastStop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "));
    if (lastStop >= 110) return cut.slice(0, lastStop + 1).trim();
    const lastSpace = cut.lastIndexOf(" ");
    let trimmed = (lastSpace > 100 ? cut.slice(0, lastSpace) : cut).trim();
    if (!/[.!?]$/.test(trimmed)) trimmed += ".";
    // Ensure still >= 120 when possible by not over-trimming
    if (trimmed.length < 120) {
      // take more of original
      const longer = t.slice(0, 155);
      const sp = longer.lastIndexOf(" ");
      trimmed = (sp > 120 ? longer.slice(0, sp) : longer).trim();
      if (!/[.!?]$/.test(trimmed)) trimmed += ".";
    }
    return trimmed.slice(0, 155);
  }

  // Too short — extend with unique, natural closer
  const closers = [
    ` GlowGuide compares fit, texture, and shopping reality without medical claims.`,
    ` Written for everyday shoppers building a short routine — not a clinic visit.`,
    ` Affiliate links may earn a commission; you pay the same price.`,
    ` Take the free GlowGuide quiz when you want a full matched routine.`,
    ` Patch-test new actives and keep daily SPF in the plan.`,
  ];
  let extended = t;
  let i = 0;
  while (extended.length < 120 && i < closers.length * 2) {
    const bit = pick(closers, slug + "d" + i);
    if (!extended.includes(bit.trim())) {
      extended = (extended.replace(/[.!?]?$/, "") + bit).replace(/\s+/g, " ").trim();
    }
    i++;
  }
  if (extended.length > 155) {
    return clampDesc(extended, slug + "-trim");
  }
  if (extended.length < 120) {
    extended =
      extended.replace(/[.!?]?$/, "") +
      " See related GlowGuide routines and ingredient notes for next steps.";
  }
  return extended.length > 155 ? extended.slice(0, 154).replace(/\s+\S*$/, "") + "." : extended;
}

/** Comparison tables to inject after Side-by-side comparison section paragraphs. */
const COMPARISON_TABLES: Record<
  string,
  { caption: string; headers: string[]; rows: string[][] }
> = {
  "cerave-vs-la-roche-posay-moisturizer": {
    caption: "CeraVe Moisturizing Cream vs La Roche-Posay Toleriane Double Repair.",
    headers: ["Factor", "CeraVe Moisturizing Cream", "LRP Toleriane Double Repair"],
    rows: [
      ["Price tier", "Budget drugstore tub", "Mid drugstore face lotion"],
      ["Key extras", "Ceramides + HA", "Ceramide-3 + niacinamide"],
      ["Texture", "Thick, velvety cream", "Lighter cream-lotion"],
      ["Best when", "Very dry / rich seal needed", "Faster absorb under makeup"],
      ["Skip when", "Oily T-zone hates richness", "Cheeks need heavy cushion"],
    ],
  },
  "paulas-choice-bha-vs-ordinary-salicylic-acid": {
    caption: "Paula's Choice 2% BHA vs The Ordinary Salicylic Acid 2% Anhydrous.",
    headers: ["Factor", "Paula's Choice 2% BHA", "The Ordinary SA 2% Anhydrous"],
    rows: [
      ["Price tier", "Mid-range brand site", "Budget Amazon pick"],
      ["Base", "Watery liquid exfoliant", "Anhydrous (oil-like) solution"],
      ["Feel", "Thin, easy to pat", "Slicker until it settles"],
      ["Best when", "You want classic BHA liquid", "Budget + oil-serum texture OK"],
      ["Skip when", "Price is the blocker", "You need a watery toner feel"],
    ],
  },
  "supergoop-unseen-vs-la-roche-posay-anthelios": {
    caption: "Supergoop Unseen SPF 50 vs La Roche-Posay Anthelios UV Hydra SPF 50.",
    headers: ["Factor", "Supergoop Unseen", "LRP Anthelios UV Hydra"],
    rows: [
      ["Finish", "Primer-like, invisible grip", "Hydrating lotion"],
      ["Price tier", "Prestige / specialty", "Easier drugstore entry"],
      ["Best when", "Makeup underlayer priority", "Comfort lotion SPF on a budget"],
      ["Skip when", "Silicone feel bothers you", "You specifically want Unseen grip"],
    ],
  },
  "glow-recipe-dew-drops-vs-ordinary-niacinamide": {
    caption: "Glow Recipe Dew Drops vs The Ordinary Niacinamide 10% + Zinc 1%.",
    headers: ["Factor", "Glow Recipe Dew Drops", "The Ordinary Niacinamide"],
    rows: [
      ["Niacinamide level", "Lower % in emulsion", "10% with zinc"],
      ["Finish", "Dewy, primer-adjacent", "Plain watery serum"],
      ["Fragrance", "Scented watermelon story", "Fragrance-free"],
      ["Best when", "Glow + pleasant texture", "Budget treatment strength"],
      ["Skip when", "Fragrance bothers you", "You want a glamorous finish"],
    ],
  },
  "azelaic-acid-vs-niacinamide-for-redness": {
    caption: "Azelaic acid vs niacinamide when redness is part of the picture.",
    headers: ["Factor", "Azelaic acid", "Niacinamide"],
    rows: [
      ["Typical role", "Texture + tone + calm look", "Oil look, pores, barrier support"],
      ["Texture", "Often thicker suspension", "Usually thin watery serum"],
      ["Best when", "Uneven texture + redness share stage", "You want a simple watery step"],
      ["Skip when", "Thick textures irritate you", "10% strength itches you"],
    ],
  },
  "retinol-vs-bakuchiol": {
    caption: "Retinol vs bakuchiol for texture-focused night routines.",
    headers: ["Factor", "Retinol", "Bakuchiol"],
    rows: [
      ["Reputation", "Most discussed night active", "Plant-derived alternative"],
      ["Irritation risk", "Higher if rushed", "Often gentler reputation"],
      ["Best when", "You can go slow with SPF", "Retinol repeatedly fails comfort"],
      ["Shared rule", "Moisturizer + morning SPF", "Moisturizer + morning SPF"],
    ],
  },
  "cerave-vs-cetaphil-cleanser": {
    caption: "CeraVe cleansers vs Cetaphil Gentle Skin Cleanser.",
    headers: ["Factor", "CeraVe (hydrating/foaming)", "Cetaphil Gentle"],
    rows: [
      ["Range", "Hydrating and foaming options", "One classic milky wash"],
      ["Best when", "You want ceramides in the cleanse", "You want the simplest gentle wash"],
      ["Skip when", "Foam strips you", "You need a foaming oily-skin cleanse"],
    ],
  },
  "tranexamic-acid-vs-alpha-arbutin": {
    caption: "Tranexamic acid vs alpha arbutin for uneven tone shopping.",
    headers: ["Factor", "Tranexamic path", "Alpha arbutin path"],
    rows: [
      ["Common pick", "Good Molecules discoloration serum", "The Ordinary Alpha Arbutin 2% + HA"],
      ["Feel", "Varies by brand base", "Simple watery serum"],
      ["Best when", "Discoloration / post-mark focus", "Simple dark-spot serum trial"],
      ["Shared rule", "Daily SPF required", "Daily SPF required"],
    ],
  },
  "paulas-choice-azelaic-acid-vs-the-ordinary-azelaic-acid": {
    caption: "Paula's Choice 10% Azelaic Booster vs The Ordinary Azelaic 10% Suspension.",
    headers: ["Factor", "Paula's Choice 10% Azelaic", "The Ordinary Azelaic 10%"],
    rows: [
      ["Format", "Booster / treatment texture", "Thick suspension"],
      ["Price tier", "Mid-range brand path", "Budget Amazon pick"],
      ["Best when", "You want PC routine fit", "Budget 10% azelaic trial"],
      ["Skip when", "Budget is tight", "You dislike thick suspensions"],
    ],
  },
  "cerave-resurfacing-retinol-vs-paulas-choice-1-retinol": {
    caption: "CeraVe Resurfacing Retinol vs Paula's Choice CLINICAL 1% Retinol.",
    headers: ["Factor", "CeraVe Resurfacing Retinol", "Paula's Choice 1% Retinol"],
    rows: [
      ["Strength story", "Drugstore encapsulated beginner", "Clinical 1% treatment"],
      ["Support extras", "Niacinamide + ceramides", "Treatment-focused formula"],
      ["Best when", "First retinol bottle", "Ready for stronger PC path"],
      ["Skip when", "You already tolerate 1%", "You are still barrier-fragile"],
    ],
  },
  "centella-vs-niacinamide-for-redness": {
    caption: "Centella vs niacinamide when calming is the shopping goal.",
    headers: ["Factor", "Centella", "Niacinamide"],
    rows: [
      ["Typical role", "Soothing hydration story", "Oil / pore / barrier support"],
      ["Best when", "Reactive, dryness-prone calm", "Shine and pore look share the goal"],
      ["Skip when", "You need oil-control first", "Higher % niacinamide itches"],
    ],
  },
  "vitamin-c-vs-niacinamide-for-dull-skin": {
    caption: "Vitamin C vs niacinamide for dull-looking skin.",
    headers: ["Factor", "Vitamin C", "Niacinamide"],
    rows: [
      ["Typical role", "Brightness / tone support", "Oil look, pores, barrier support"],
      ["Timing", "Often morning under SPF", "Morning or night flexibility"],
      ["Best when", "Dullness is the main complaint", "Oil and pores share the stage"],
      ["Skip when", "Unstable C stings you", "High % itches on night one"],
    ],
  },
  "aha-vs-bha-for-dull-skin": {
    caption: "AHA vs BHA when dullness is the shopping question.",
    headers: ["Factor", "AHA (glycolic-style)", "BHA (salicylic)"],
    rows: [
      ["Primary job", "Surface exfoliation / glow", "Oil-friendly congestion help"],
      ["Best when", "Rough dull surface, less clog-prone", "Dullness with blackheads / clogs"],
      ["Shared rule", "Slow schedule + SPF", "Slow schedule + SPF"],
    ],
  },
};

function injectTable(fileText: string, slug: string, table: (typeof COMPARISON_TABLES)[string]): string {
  // Find slug block and Side-by-side comparison section; insert table before closing of that section object
  const slugIdx = fileText.indexOf(`slug: "${slug}"`);
  if (slugIdx < 0) {
    console.warn("slug not found", slug);
    return fileText;
  }
  // Limit search to this guide object (until next "slug: " at similar indent or end)
  const nextSlug = fileText.indexOf('\n  {\n    slug: "', slugIdx + 10);
  const blockEnd = nextSlug > 0 ? nextSlug : fileText.length;
  const block = fileText.slice(slugIdx, blockEnd);
  if (block.includes("table: {")) {
    console.log("already has table", slug);
    return fileText;
  }

  const sideMarkers = [
    'heading: "Side-by-side comparison"',
    'heading: "Quick comparison"',
    'heading: "At-a-glance comparison"',
    'heading: "Head-to-head snapshot"',
    'heading: "Compare the options"',
    'heading: "Side-by-side snapshot"',
    'heading: "Quick product contrast"',
  ];
  let sidePos = -1;
  for (const m of sideMarkers) {
    sidePos = block.indexOf(m);
    if (sidePos >= 0) break;
  }
  if (sidePos < 0) {
    // Fall back: inject after Quick verdict section by adding new section — or after first section
    console.warn("no side-by-side heading", slug, "— injecting after Quick verdict paragraphs");
  }

  const tableLiteral = `
        table: {
          caption: ${JSON.stringify(table.caption)},
          headers: ${JSON.stringify(table.headers)},
          rows: ${JSON.stringify(table.rows, null, 12).replace(/\n/g, "\n          ")},
        },`;

  // Find the paragraphs array end within the comparison section
  const searchFrom = sidePos >= 0 ? sidePos : block.indexOf('heading: "Quick verdict"');
  if (searchFrom < 0) {
    console.warn("cannot inject", slug);
    return fileText;
  }
  const paragraphsKey = block.indexOf("paragraphs: [", searchFrom);
  if (paragraphsKey < 0) {
    console.warn("no paragraphs", slug);
    return fileText;
  }
  // Walk to matching close of paragraphs array
  let i = paragraphsKey + "paragraphs: [".length;
  let depth = 1;
  let inStr: string | null = null;
  let escape = false;
  for (; i < block.length && depth > 0; i++) {
    const c = block[i];
    if (inStr) {
      if (escape) escape = false;
      else if (c === "\\") escape = true;
      else if (c === inStr) inStr = null;
      continue;
    }
    if (c === '"' || c === "`" || c === "'") {
      inStr = c;
      continue;
    }
    if (c === "[") depth++;
    else if (c === "]") depth--;
  }
  // i is just after closing ]
  const insertAt = slugIdx + i;
  // Check if next non-space is already table or closing brace
  return fileText.slice(0, insertAt) + "," + tableLiteral + fileText.slice(insertAt);
}

function fixTitleInFile(text: string, slug: string, newTitle: string): string {
  const slugToken = `slug: "${slug}"`;
  const idx = text.indexOf(slugToken);
  if (idx < 0) return text;
  const titleIdx = text.indexOf("title:", idx);
  if (titleIdx < 0 || titleIdx - idx > 200) return text;
  return text.replace(
    new RegExp(`(slug: "${slug}"[\\s\\S]*?title:\\s*)"[^"]*"`),
    `$1${JSON.stringify(newTitle)}`,
  );
}

function fixDescriptionInFile(text: string, slug: string, newDesc: string): string {
  const re = new RegExp(
    `(slug: "${slug}"[\\s\\S]*?description:\\s*)(?:"(?:\\\\.|[^"\\\\])*"|\`(?:\\\\.|[^\\\`\\\\])*\`)`,
  );
  if (!re.test(text)) {
    console.warn("desc not found", slug);
    return text;
  }
  return text.replace(re, `$1${JSON.stringify(newDesc)}`);
}

function extractGuidesMeta(text: string): { slug: string; title: string; description: string }[] {
  const out: { slug: string; title: string; description: string }[] = [];
  const re =
    /slug:\s*"([^"]+)"\s*,\s*title:\s*"([^"]*)"\s*,\s*description:\s*("(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    let desc = m[3];
    if (desc.startsWith('"')) desc = JSON.parse(desc);
    else {
      // template literal — strip backticks and ${} roughly for length only
      desc = desc.slice(1, -1).replace(/\$\{[^}]+\}/g, "X");
    }
    out.push({ slug: m[1], title: m[2], description: desc });
  }
  return out;
}

function processDataFile(rel: string): void {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) return;
  let text = fs.readFileSync(abs, "utf8");
  const before = text;
  text = rewritePhrases(text, rel);

  // Title fixes
  for (const [slug, title] of Object.entries(TITLE_FIXES)) {
    if (text.includes(`slug: "${slug}"`)) {
      text = fixTitleInFile(text, slug, title);
    }
  }

  // Description length fixes for string descriptions
  const metas = extractGuidesMeta(text);
  for (const meta of metas) {
    const composed = `${meta.title} — GlowGuide`;
    // If still long and not in TITLE_FIXES, trim title
    if (composed.length > 60 && !TITLE_FIXES[meta.slug]) {
      let t = meta.title;
      while (`${t} — GlowGuide`.length > 60 && t.length > 20) {
        t = t.replace(/\s+\S+$/, "");
      }
      if (t !== meta.title) {
        text = fixTitleInFile(text, meta.slug, t);
        console.log("auto-trim title", meta.slug, meta.title, "->", t);
      }
    }
    if (meta.description.length < 120 || meta.description.length > 155) {
      // Skip template-literal descriptions (affiliate helpers) — too risky
      const slugPos = text.indexOf(`slug: "${meta.slug}"`);
      const descPos = text.indexOf("description:", slugPos);
      const slice = text.slice(descPos, descPos + 20);
      if (slice.includes("description:\n") || text[descPos + "description:".length] === "`" || text.slice(descPos).match(/^description:\s*`/)) {
        // try still if it's a plain string in extract — extract only got plain or backtick
        if (text.slice(descPos).match(/^description:\s*`/)) {
          console.log("skip template desc", meta.slug);
          continue;
        }
      }
      const fixed = clampDesc(meta.description, meta.slug);
      if (fixed !== meta.description) {
        text = fixDescriptionInFile(text, meta.slug, fixed);
      }
    }
  }

  // Comparison tables (guides.ts mainly)
  if (rel.endsWith("guides.ts") && !rel.includes("brand") && !rel.includes("worth")) {
    for (const [slug, table] of Object.entries(COMPARISON_TABLES)) {
      text = injectTable(text, slug, table);
    }
  }

  if (text !== before) {
    fs.writeFileSync(abs, text);
    console.log("updated", rel);
  } else {
    console.log("unchanged", rel);
  }
}

const DATA_FILES = [
  "src/data/guides.ts",
  "src/data/worth-it-guides.ts",
  "src/data/brand-guides.ts",
  "src/data/dupes.ts",
  "src/data/dupes-batch2.ts",
  "src/data/audience-guides.ts",
  "src/data/body-guides.ts",
  "src/data/budget-guides.ts",
  "src/data/canada-guides.ts",
  "src/data/gift-guides.ts",
  "src/data/situation-guides.ts",
  "src/data/shelf-life-guides.ts",
  "src/data/best-of-2026.ts",
  "src/data/ingredient-glossary.ts",
  "src/data/quick-answers.ts",
  "src/data/ingredient-conflicts.ts",
  "src/data/newyear-guides.ts",
  "src/data/sales-guides.ts",
  "src/data/valentines-guides.ts",
  "src/app/how-we-pick/page.tsx",
];

for (const f of DATA_FILES) processDataFile(f);

console.log("done");
