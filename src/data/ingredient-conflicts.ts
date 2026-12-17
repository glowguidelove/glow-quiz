/**
 * Skincare ingredient compatibility rules.
 * Conservative summaries of mainstream dermatology guidance for educational use —
 * not a diagnosis, prescription, or personalized medical advice.
 */

export type ConflictVerdict =
  | "fine"
  | "caution"
  | "avoid";

export const VERDICT_LABELS: Record<ConflictVerdict, string> = {
  fine: "Fine together",
  caution: "Use with care / alternate AM-PM",
  avoid: "Avoid layering",
};

export type IngredientCategory =
  | "retinoid"
  | "antioxidant"
  | "exfoliant"
  | "soothing"
  | "hydrating"
  | "brightening"
  | "acne"
  | "barrier"
  | "sunscreen"
  | "peptide";

export interface Ingredient {
  id: string;
  name: string;
  /** Shorter label for chips / pair titles */
  shortName: string;
  aliases: string[];
  category: IngredientCategory;
  notes?: string;
  /** Soft / supportive — defaults to Fine with almost everything */
  supportive?: boolean;
}

export interface ConflictRule {
  a: string;
  b: string;
  verdict: ConflictVerdict;
  reason: string;
  routineTip: string;
}

export interface SeoPairProductRec {
  /** Routine profile id from products.ts */
  routineId: string;
  /** Exact product name as stored on that routine */
  productName: string;
}

export interface SeoPairSection {
  heading: string;
  paragraphs: string[];
}

export interface SeoPairSource {
  title: string;
  url: string;
  publisher?: string;
}

/** Long-form copy merged onto SEO pair pages at read time. */
export interface PairPageDeepContent {
  intro: string;
  sections: SeoPairSection[];
  sources: SeoPairSource[];
  faqs?: { question: string; answer: string }[];
}

export interface SeoPairPage {
  /** URL segment, e.g. retinol-and-vitamin-c */
  slug: string;
  a: string;
  b: string;
  /** Pair-specific intro replacing the shared boilerplate sentence. */
  intro?: string;
  /** Long-form practical sections (layering, formulation, skin type, irritation). */
  sections?: SeoPairSection[];
  /** Verifiable citations for SourcesBlock. */
  sources?: SeoPairSource[];
  /** Extra FAQ beyond the default can-you-use / how-to-layer questions */
  faqs?: { question: string; answer: string }[];
  relatedGuideSlugs: string[];
  productRecs?: SeoPairProductRec[];
}

export const ingredients: Ingredient[] = [
  {
    id: "retinol",
    name: "Retinol",
    shortName: "Retinol",
    aliases: ["vitamin a", "retinoid"],
    category: "retinoid",
  },
  {
    id: "retinal",
    name: "Retinal (retinaldehyde)",
    shortName: "Retinal",
    aliases: ["retinaldehyde"],
    category: "retinoid",
  },
  {
    id: "tretinoin",
    name: "Tretinoin (prescription)",
    shortName: "Tretinoin",
    aliases: ["retin-a", "prescription retinol", "rx retinoid"],
    category: "retinoid",
    notes: "Prescription only — follow your dermatologist’s instructions.",
  },
  {
    id: "adapalene",
    name: "Adapalene (OTC retinoid)",
    shortName: "Adapalene",
    aliases: ["differin", "otc retinoid"],
    category: "retinoid",
  },
  {
    id: "bakuchiol",
    name: "Bakuchiol",
    shortName: "Bakuchiol",
    aliases: ["retinol alternative"],
    category: "retinoid",
  },
  {
    id: "vitamin-c",
    name: "Vitamin C (L-ascorbic acid)",
    shortName: "Vitamin C",
    aliases: ["l-ascorbic acid", "ascorbic acid", "pure vitamin c"],
    category: "antioxidant",
  },
  {
    id: "vitamin-c-derivatives",
    name: "Vitamin C derivatives",
    shortName: "Vit C derivatives",
    aliases: [
      "ascorbyl glucoside",
      "sodium ascorbyl phosphate",
      "mapa",
      "ethyl ascorbic acid",
      "tetrahexyldecyl ascorbate",
      "thda",
    ],
    category: "antioxidant",
  },
  {
    id: "niacinamide",
    name: "Niacinamide",
    shortName: "Niacinamide",
    aliases: ["vitamin b3", "nicotinamide"],
    category: "soothing",
  },
  {
    id: "aha",
    name: "AHA (glycolic, lactic, mandelic)",
    shortName: "AHA",
    aliases: [
      "glycolic acid",
      "lactic acid",
      "mandelic acid",
      "alpha hydroxy acid",
      "aha exfoliant",
    ],
    category: "exfoliant",
  },
  {
    id: "salicylic-acid",
    name: "BHA (salicylic acid)",
    shortName: "Salicylic acid",
    aliases: ["bha", "beta hydroxy acid", "salicylic"],
    category: "exfoliant",
  },
  {
    id: "azelaic-acid",
    name: "Azelaic acid",
    shortName: "Azelaic acid",
    aliases: ["azelaic"],
    category: "acne",
  },
  {
    id: "benzoyl-peroxide",
    name: "Benzoyl peroxide",
    shortName: "Benzoyl peroxide",
    aliases: ["bp", "bpo"],
    category: "acne",
  },
  {
    id: "tranexamic-acid",
    name: "Tranexamic acid",
    shortName: "Tranexamic acid",
    aliases: ["txa"],
    category: "brightening",
  },
  {
    id: "alpha-arbutin",
    name: "Alpha arbutin",
    shortName: "Alpha arbutin",
    aliases: ["arbutin"],
    category: "brightening",
  },
  {
    id: "kojic-acid",
    name: "Kojic acid",
    shortName: "Kojic acid",
    aliases: ["kojic"],
    category: "brightening",
  },
  {
    id: "hyaluronic-acid",
    name: "Hyaluronic acid",
    shortName: "Hyaluronic acid",
    aliases: ["ha", "sodium hyaluronate", "hyaluronan"],
    category: "hydrating",
    supportive: true,
  },
  {
    id: "ceramides",
    name: "Ceramides",
    shortName: "Ceramides",
    aliases: ["ceramide"],
    category: "barrier",
    supportive: true,
  },
  {
    id: "peptides",
    name: "Peptides",
    shortName: "Peptides",
    aliases: ["peptide serum", "signal peptides", "matrixyl"],
    category: "peptide",
    supportive: true,
  },
  {
    id: "copper-peptides",
    name: "Copper peptides",
    shortName: "Copper peptides",
    aliases: ["ghk-cu", "copper peptide"],
    category: "peptide",
  },
  {
    id: "centella",
    name: "Centella (cica)",
    shortName: "Centella",
    aliases: ["cica", "centella asiatica", "madecassoside", "asiaticoside"],
    category: "soothing",
    supportive: true,
  },
  {
    id: "zinc",
    name: "Zinc",
    shortName: "Zinc",
    aliases: ["zinc pca", "zinc oxide topical", "zinc serum"],
    category: "acne",
    supportive: true,
  },
  {
    id: "sulfur",
    name: "Sulfur",
    shortName: "Sulfur",
    aliases: ["sulphur"],
    category: "acne",
  },
  {
    id: "squalane",
    name: "Squalane",
    shortName: "Squalane",
    aliases: ["squalene"],
    category: "hydrating",
    supportive: true,
  },
  {
    id: "spf",
    name: "SPF (sunscreen)",
    shortName: "SPF",
    aliases: ["sunscreen", "sun cream", "uv filter", "zinc oxide spf", "mineral spf"],
    category: "sunscreen",
    supportive: true,
  },
  {
    id: "snail-mucin",
    name: "Snail mucin",
    shortName: "Snail mucin",
    aliases: ["snail secretion filtrate", "snail essence"],
    category: "hydrating",
    supportive: true,
  },
  {
    id: "panthenol",
    name: "Panthenol (vitamin B5)",
    shortName: "Panthenol",
    aliases: ["vitamin b5", "dexpanthenol"],
    category: "hydrating",
    supportive: true,
  },
  {
    id: "urea",
    name: "Urea",
    shortName: "Urea",
    aliases: ["carbamide"],
    category: "hydrating",
    supportive: true,
  },
  {
    id: "allantoin",
    name: "Allantoin",
    shortName: "Allantoin",
    aliases: [],
    category: "soothing",
    supportive: true,
  },
];

/**
 * Explicit pair rules. Keys are looked up in either order.
 * When no rule exists, resolveConflict() applies conservative defaults.
 */
export const conflictRules: ConflictRule[] = [
  // ── Retinoids × vitamin C ──
  {
    a: "retinol",
    b: "vitamin-c",
    verdict: "caution",
    reason:
      "Both can irritate, and low-pH L-ascorbic acid plus retinol in one session often stings sensitive skin. Many people do fine separating them.",
    routineTip:
      "AM: vitamin C → moisturizer → SPF. PM: retinol. Buffer retinol with moisturizer if you’re new to it.",
  },
  {
    a: "retinal",
    b: "vitamin-c",
    verdict: "caution",
    reason:
      "Retinal is potent; stacking it with acidic vitamin C raises irritation risk without clear extra benefit in one sitting.",
    routineTip:
      "Use vitamin C in the morning with SPF; keep retinal for nighttime only.",
  },
  {
    a: "tretinoin",
    b: "vitamin-c",
    verdict: "caution",
    reason:
      "Prescription tretinoin already challenges the barrier. Adding L-ascorbic acid the same night often worsens peeling and redness.",
    routineTip:
      "Ask your derm, but a common approach is vitamin C + SPF by day and tretinoin alone at night.",
  },
  {
    a: "adapalene",
    b: "vitamin-c",
    verdict: "caution",
    reason:
      "Adapalene plus pure vitamin C can dry or sting, especially while you’re still adjusting to the retinoid.",
    routineTip:
      "AM vitamin C and SPF; PM adapalene. Wait until your skin is calm before testing same-night layering.",
  },

  // ── Retinoids × vitamin C derivatives ──
  {
    a: "retinol",
    b: "vitamin-c-derivatives",
    verdict: "fine",
    reason:
      "Gentler vitamin C derivatives are usually better tolerated with retinol than pure L-ascorbic acid, especially once your barrier is stable.",
    routineTip:
      "Derivative in the morning, retinol at night — or layer the derivative under moisturizer before retinol if your skin handles it.",
  },
  {
    a: "adapalene",
    b: "vitamin-c-derivatives",
    verdict: "fine",
    reason:
      "Stable vitamin C derivatives rarely clash with adapalene the way low-pH L-ascorbic acid can.",
    routineTip:
      "Morning derivative + SPF; night adapalene. Patch-test if both are new.",
  },

  // ── Retinoids × niacinamide ──
  {
    a: "retinol",
    b: "niacinamide",
    verdict: "fine",
    reason:
      "Niacinamide is widely used with retinol and can help support the barrier and calm the appearance of redness while you build tolerance.",
    routineTip:
      "Apply niacinamide first (or use a moisturizer that contains it), then retinol at night. Continue SPF every morning.",
  },
  {
    a: "retinal",
    b: "niacinamide",
    verdict: "fine",
    reason:
      "Niacinamide pairs well with retinal and is a common buffer for retinoid dryness.",
    routineTip:
      "Niacinamide serum or moisturizer, then retinal. Moisturize again if skin feels tight.",
  },
  {
    a: "tretinoin",
    b: "niacinamide",
    verdict: "fine",
    reason:
      "Dermatologists often encourage niacinamide alongside tretinoin to support comfort — it does not cancel tretinoin.",
    routineTip:
      "Niacinamide (serum or cream), wait, then tretinoin. Sandwich with moisturizer if prescribed that way.",
  },
  {
    a: "adapalene",
    b: "niacinamide",
    verdict: "fine",
    reason:
      "Niacinamide and adapalene are commonly used together for acne-prone skin with less irritation than stacking acids.",
    routineTip:
      "Niacinamide after cleansing, then adapalene at night. SPF in the morning.",
  },

  // ── Retinoids × AHA ──
  {
    a: "retinol",
    b: "aha",
    verdict: "caution",
    reason:
      "AHAs and retinol both speed cell turnover. Using them in the same routine often means flaking, burning, or a compromised barrier.",
    routineTip:
      "Alternate nights (AHA one night, retinol the next) or keep AHA to 1–2 nights weekly and retinol on other nights. Never skip SPF.",
  },
  {
    a: "retinal",
    b: "aha",
    verdict: "caution",
    reason:
      "Retinal plus glycolic or lactic acid is a frequent over-exfoliation combo.",
    routineTip:
      "Pick one exfoliating focus per night. If you love AHAs, drop retinal frequency rather than stacking.",
  },
  {
    a: "tretinoin",
    b: "aha",
    verdict: "avoid",
    reason:
      "Tretinoin plus leave-on AHAs is a classic irritation stack and can worsen peeling and sensitivity.",
    routineTip:
      "Pause leave-on AHAs while using tretinoin unless your dermatologist explicitly cleared a schedule.",
  },
  {
    a: "adapalene",
    b: "aha",
    verdict: "caution",
    reason:
      "Adapalene already exfoliates via retinoid pathways; adding AHA the same night often tips skin into irritation.",
    routineTip:
      "Use AHA on non-adapalene nights, or stick to a rinse-off AHA cleanser a few mornings a week.",
  },

  // ── Retinoids × BHA ──
  {
    a: "retinol",
    b: "salicylic-acid",
    verdict: "caution",
    reason:
      "Salicylic acid and retinol together can dry and sting, especially on acne-prone or barrier-compromised skin.",
    routineTip:
      "BHA in the morning or on alternate nights; retinol on other nights. Moisturize generously and wear SPF.",
  },
  {
    a: "retinal",
    b: "salicylic-acid",
    verdict: "caution",
    reason:
      "Two strong actives in one leave-on session raise the odds of tightness and peeling.",
    routineTip:
      "Alternate: BHA nights for pores, retinal nights for texture. Buffer both with moisturizer.",
  },
  {
    a: "tretinoin",
    b: "salicylic-acid",
    verdict: "caution",
    reason:
      "Leave-on BHA with tretinoin is often too much unless a clinician mapped a plan for stubborn congestion.",
    routineTip:
      "Prefer BHA cleanser a few times weekly, or alternate nights — confirm with your prescribing derm.",
  },
  {
    a: "adapalene",
    b: "salicylic-acid",
    verdict: "caution",
    reason:
      "Both target acne; stacking leave-ons can overdry. Some routines still use them carefully on alternate nights.",
    routineTip:
      "Adapalene most nights; BHA 2–3 non-consecutive nights or as a short-contact treatment. Hydrate well.",
  },

  // ── Retinoids × benzoyl peroxide ──
  {
    a: "retinol",
    b: "benzoyl-peroxide",
    verdict: "caution",
    reason:
      "Benzoyl peroxide can oxidize some retinoids and both dry skin. Same-time layering is often discouraged for OTC retinol.",
    routineTip:
      "BP in the morning (or short contact), retinol at night — or alternate nights. Moisturize and use SPF.",
  },
  {
    a: "retinal",
    b: "benzoyl-peroxide",
    verdict: "caution",
    reason:
      "Potent retinal plus BP is harsh for most DIY routines; separation reduces irritation and stability concerns.",
    routineTip:
      "AM BP (thin layer) + SPF; PM retinal. Stop one if skin cracks or burns.",
  },
  {
    a: "tretinoin",
    b: "benzoyl-peroxide",
    verdict: "caution",
    reason:
      "Older advice said BP inactivates tretinoin; newer data is mixed, but irritation is still common. Many derms still separate them.",
    routineTip:
      "Follow your prescription plan. If self-timing: BP AM, tretinoin PM, never on broken skin.",
  },
  {
    a: "adapalene",
    b: "benzoyl-peroxide",
    verdict: "fine",
    reason:
      "Adapalene is relatively BP-stable, and FDA-approved adapalene/BP combination gels exist — still introduce slowly if using separate products.",
    routineTip:
      "You can use both, but start slowly (e.g. BP AM, adapalene PM) and moisturize. Patch-test if either is new.",
  },

  // ── Retinoids × azelaic ──
  {
    a: "retinol",
    b: "azelaic-acid",
    verdict: "fine",
    reason:
      "Azelaic acid is generally compatible with retinol and is often used for redness or marks alongside a nighttime retinoid.",
    routineTip:
      "Azelaic AM and/or PM; retinol at night. If sensitive, use azelaic mornings only.",
  },
  {
    a: "adapalene",
    b: "azelaic-acid",
    verdict: "fine",
    reason:
      "A popular acne and rosacea-adjacent pairing when introduced gradually.",
    routineTip:
      "Azelaic first, then adapalene at night, or azelaic AM / adapalene PM.",
  },
  {
    a: "tretinoin",
    b: "azelaic-acid",
    verdict: "caution",
    reason:
      "Many tolerate this duo, but tretinoin plus another leave-on active can still irritate — go slow.",
    routineTip:
      "Often azelaic AM, tretinoin PM. Add moisturizer between if skin feels hot or tight.",
  },

  // ── Retinoids × copper peptides ──
  {
    a: "retinol",
    b: "copper-peptides",
    verdict: "caution",
    reason:
      "Copper peptides and strong retinoids are often separated because they may work against each other and can irritate when stacked.",
    routineTip:
      "Use copper peptides on non-retinol nights or in the morning; keep retinol for evening alone.",
  },
  {
    a: "tretinoin",
    b: "copper-peptides",
    verdict: "avoid",
    reason:
      "Prescription tretinoin plus copper peptides in one routine step is commonly discouraged for both comfort and theoretical interference.",
    routineTip:
      "Alternate nights or use copper peptides only after your derm clears a plan.",
  },
  {
    a: "adapalene",
    b: "copper-peptides",
    verdict: "caution",
    reason:
      "Safer to keep copper peptides away from retinoid nights until skin is fully tolerant.",
    routineTip:
      "Copper peptides AM or off-nights; adapalene PM.",
  },

  // ── Retinoids × bakuchiol ──
  {
    a: "retinol",
    b: "bakuchiol",
    verdict: "fine",
    reason:
      "Bakuchiol is often layered with or used instead of retinol; they are not a classic conflict pair.",
    routineTip:
      "You can combine lightly, but if irritation appears, use bakuchiol alone or on alternate nights.",
  },

  // ── Retinoids × hydrating / SPF (explicit for SEO) ──
  {
    a: "retinol",
    b: "hyaluronic-acid",
    verdict: "fine",
    reason:
      "Hyaluronic acid is a hydrating support ingredient and does not cancel retinol. It can make retinoid routines more comfortable.",
    routineTip:
      "Apply HA on damp skin, seal with moisturizer, then retinol (or moisturizer sandwich). SPF every morning.",
  },
  {
    a: "retinol",
    b: "spf",
    verdict: "fine",
    reason:
      "Retinol increases sun sensitivity — daytime SPF is essential, not optional. They are meant to be used in the same overall routine.",
    routineTip:
      "Retinol only at night. Every morning: cleanser → (optional serum) → moisturizer → SPF as the last step.",
  },
  {
    a: "retinol",
    b: "ceramides",
    verdict: "fine",
    reason:
      "Ceramides support the barrier while you use retinol and are one of the best “buffer” partners.",
    routineTip:
      "Ceramide moisturizer before and/or after retinol (sandwich method) as needed.",
  },
  {
    a: "retinol",
    b: "peptides",
    verdict: "fine",
    reason:
      "Standard signaling peptides are generally fine with retinol; use copper peptides more carefully (see that pair).",
    routineTip:
      "Peptide serum or cream, then retinol — or peptides in the morning, retinol at night.",
  },
  {
    a: "retinol",
    b: "squalane",
    verdict: "fine",
    reason:
      "Squalane is an emollient that can reduce retinol dryness without known ingredient conflict.",
    routineTip:
      "Use squalane after retinol or mixed into moisturizer on retinol nights.",
  },
  {
    a: "retinol",
    b: "centella",
    verdict: "fine",
    reason:
      "Centella is soothing and barrier-friendly alongside retinoids.",
    routineTip:
      "Centella serum or cream under/over retinol is usually fine; keep the rest of the routine simple.",
  },

  // ── Vitamin C pairs ──
  {
    a: "vitamin-c",
    b: "niacinamide",
    verdict: "fine",
    reason:
      "The old “they cancel each other” warning is outdated for modern leave-on strengths. Most people can use both.",
    routineTip:
      "Either order after cleansing in the morning; finish with moisturizer and SPF. If you tingle, separate AM/PM.",
  },
  {
    a: "vitamin-c",
    b: "aha",
    verdict: "caution",
    reason:
      "Both prefer low pH and can sting. Stacking leave-on AHA with L-ascorbic acid often over-exfoliates.",
    routineTip:
      "Vitamin C + SPF most mornings; use AHA a few evenings weekly instead of the same session.",
  },
  {
    a: "vitamin-c",
    b: "salicylic-acid",
    verdict: "caution",
    reason:
      "Acidic vitamin C plus BHA can irritate and is unnecessary every day for most routines.",
    routineTip:
      "Vitamin C mornings; BHA on alternate nights or as a spot/cleanser step.",
  },
  {
    a: "vitamin-c",
    b: "benzoyl-peroxide",
    verdict: "avoid",
    reason:
      "Benzoyl peroxide oxidizes L-ascorbic acid, reducing antioxidant benefit and often increasing dryness.",
    routineTip:
      "Do not layer. Vitamin C AM without BP, or BP on acne spots at a different time of day than vitamin C.",
  },
  {
    a: "vitamin-c",
    b: "copper-peptides",
    verdict: "avoid",
    reason:
      "Copper ions can oxidize pure vitamin C, dulling both the serum and the peptide step.",
    routineTip:
      "Use vitamin C in the morning and copper peptides at night — never in the same layer.",
  },
  {
    a: "vitamin-c",
    b: "azelaic-acid",
    verdict: "fine",
    reason:
      "Azelaic acid and vitamin C are often combined for tone and texture when the barrier is healthy.",
    routineTip:
      "Vitamin C first, then azelaic, then moisturizer and SPF — or split AM/PM if sensitive.",
  },
  {
    a: "vitamin-c",
    b: "alpha-arbutin",
    verdict: "fine",
    reason:
      "Brightening partners that are commonly layered without a known hard conflict.",
    routineTip:
      "Vitamin C, then alpha arbutin (or reverse if product instructions say so), then SPF.",
  },
  {
    a: "vitamin-c",
    b: "tranexamic-acid",
    verdict: "fine",
    reason:
      "Tranexamic acid is generally compatible with vitamin C in tone-focused routines.",
    routineTip:
      "Layer thinnest to thickest in the morning; always end with SPF for pigment goals.",
  },
  {
    a: "vitamin-c",
    b: "kojic-acid",
    verdict: "caution",
    reason:
      "Both target pigment and can irritate; not a chemical “cancel,” but easy to overdo.",
    routineTip:
      "Introduce one at a time. Consider vitamin C AM and kojic a few PM nights weekly.",
  },
  {
    a: "vitamin-c",
    b: "spf",
    verdict: "fine",
    reason:
      "Vitamin C and sunscreen are a classic daytime duo — antioxidant support under UV filters.",
    routineTip:
      "Vitamin C → moisturizer if needed → SPF as the final daytime step. Reapply SPF outdoors.",
  },
  {
    a: "vitamin-c-derivatives",
    b: "niacinamide",
    verdict: "fine",
    reason:
      "Derivatives and niacinamide are routinely combined in commercial formulas.",
    routineTip:
      "Layer freely after cleansing; moisturizer and SPF on top in the daytime.",
  },
  {
    a: "vitamin-c-derivatives",
    b: "benzoyl-peroxide",
    verdict: "caution",
    reason:
      "Derivatives are more stable than L-ascorbic acid, but BP still dries skin — separate if irritated.",
    routineTip:
      "Derivative AM, BP as a spot treatment or alternate night, with moisturizer.",
  },

  // ── Niacinamide pairs ──
  {
    a: "niacinamide",
    b: "salicylic-acid",
    verdict: "fine",
    reason:
      "A staple oily/acne pairing: BHA clears pores while niacinamide helps with oil look and barrier comfort.",
    routineTip:
      "BHA first (wait a minute if it’s a liquid exfoliant), then niacinamide, then moisturizer. SPF by day.",
  },
  {
    a: "niacinamide",
    b: "azelaic-acid",
    verdict: "fine",
    reason:
      "Often used together for redness, bumps, and post-breakout marks with a good comfort profile.",
    routineTip:
      "Niacinamide then azelaic (or a combined product), then moisturizer. Suitable AM and/or PM.",
  },
  {
    a: "niacinamide",
    b: "aha",
    verdict: "fine",
    reason:
      "Niacinamide does not block AHAs and can make acid nights more tolerable for many people.",
    routineTip:
      "AHA, wait if directed, then niacinamide moisturizer. Limit AHA frequency if you peel.",
  },
  {
    a: "niacinamide",
    b: "benzoyl-peroxide",
    verdict: "fine",
    reason:
      "Compatible for acne routines; watch for dryness rather than a true ingredient clash.",
    routineTip:
      "BP in a thin layer, then niacinamide moisturizer — or niacinamide AM and BP PM.",
  },
  {
    a: "niacinamide",
    b: "zinc",
    verdict: "fine",
    reason:
      "Niacinamide + zinc is a common serum pairing for oil control.",
    routineTip:
      "Use after cleansing, before richer creams. Pair with SPF in the daytime.",
  },

  // ── Exfoliant × exfoliant / acne ──
  {
    a: "aha",
    b: "salicylic-acid",
    verdict: "caution",
    reason:
      "Double chemical exfoliation is easy to overdo. Occasional combined peels exist, but daily leave-on stacking is rarely needed.",
    routineTip:
      "Alternate nights or use one as a cleanser and the other as a leave-on a few times weekly.",
  },
  {
    a: "aha",
    b: "benzoyl-peroxide",
    verdict: "caution",
    reason:
      "Both dry and disrupt barrier function when stacked aggressively.",
    routineTip:
      "Alternate nights; moisturize heavily. Prefer BP as a spot treatment on AHA nights.",
  },
  {
    a: "salicylic-acid",
    b: "benzoyl-peroxide",
    verdict: "caution",
    reason:
      "Effective for acne but drying — irritation and peeling are the main risks, not a rare chemical incompatibility.",
    routineTip:
      "BHA leave-on some nights, BP spot or short-contact other days. Ceramide moisturizer daily.",
  },
  {
    a: "sulfur",
    b: "benzoyl-peroxide",
    verdict: "caution",
    reason:
      "Both are drying acne treatments; using full-face leave-ons together often backfires.",
    routineTip:
      "Choose one as your main treatment; use the other as a short mask or spot if needed.",
  },
  {
    a: "sulfur",
    b: "retinol",
    verdict: "caution",
    reason:
      "Sulfur plus retinol can overdry and flake, especially on already acne-treated skin.",
    routineTip:
      "Alternate nights or keep sulfur as a brief mask on non-retinol evenings.",
  },

  // ── Brighteners ──
  {
    a: "alpha-arbutin",
    b: "niacinamide",
    verdict: "fine",
    reason:
      "Frequently combined for uneven tone with a low conflict profile.",
    routineTip:
      "Layer after cleansing AM/PM; SPF is mandatory for pigment progress.",
  },
  {
    a: "tranexamic-acid",
    b: "niacinamide",
    verdict: "fine",
    reason:
      "A gentle brightening pair used in many tone-correcting serums.",
    routineTip:
      "Use together morning and/or night under moisturizer; SPF every morning.",
  },
  {
    a: "kojic-acid",
    b: "alpha-arbutin",
    verdict: "caution",
    reason:
      "Multiple pigment actives increase irritation and sensitivity to sun — introduce slowly.",
    routineTip:
      "Add one first for 2+ weeks. Always finish daytime with SPF.",
  },
  {
    a: "azelaic-acid",
    b: "salicylic-acid",
    verdict: "fine",
    reason:
      "Often used in acne and rosacea-adjacent plans; monitor dryness more than true incompatibility.",
    routineTip:
      "BHA a few nights weekly, azelaic most days — or both if skin stays comfortable.",
  },

  // ── Copper peptides × others ──
  {
    a: "copper-peptides",
    b: "vitamin-c-derivatives",
    verdict: "caution",
    reason:
      "Less reactive than with L-ascorbic acid, but separating copper peptides from vitamin C steps is still the cautious default.",
    routineTip:
      "Derivative AM, copper peptides PM.",
  },
  {
    a: "copper-peptides",
    b: "aha",
    verdict: "caution",
    reason:
      "Acids plus copper peptides can irritate; keep routines simple while using either.",
    routineTip:
      "Alternate nights; moisturize. Prefer copper peptides on recovery nights.",
  },

  // ── Bakuchiol extras ──
  {
    a: "bakuchiol",
    b: "vitamin-c",
    verdict: "fine",
    reason:
      "Bakuchiol is generally compatible with vitamin C and is often chosen when retinol feels too strong.",
    routineTip:
      "Vitamin C + SPF by day; bakuchiol at night — or both at night if your skin stays calm.",
  },
  {
    a: "bakuchiol",
    b: "niacinamide",
    verdict: "fine",
    reason:
      "Gentle pairing suitable for sensitive or retinol-intolerant routines.",
    routineTip:
      "Niacinamide then bakuchiol, or a moisturizer that includes both.",
  },
  {
    a: "bakuchiol",
    b: "aha",
    verdict: "caution",
    reason:
      "Bakuchiol is milder than retinol, but AHA still exfoliates — stacking can irritate.",
    routineTip:
      "Alternate nights until you know your tolerance.",
  },
];

/** High-search SEO landing pages generated from the same rule engine. */
export const seoPairPages: SeoPairPage[] = [
  {
    slug: "retinol-and-vitamin-c",
    a: "retinol",
    b: "vitamin-c",
    relatedGuideSlugs: [
      "retinol-routine-for-beginners",
      "best-drugstore-vitamin-c-serum",
      "best-vitamin-c-serum-for-beginners",
      "skincare-routine-order",
    ],
    productRecs: [
      { routineId: "dry-aging-clinical-premium", productName: "Professional-C Serum 15%" },
      { routineId: "dry-aging-clinical-premium", productName: "Retinol 1.0" },
    ],
    faqs: [
      {
        question: "Should beginners use retinol and vitamin C on the same day?",
        answer:
          "Many beginners do better with vitamin C in the morning and retinol at night rather than layering both at once. Increase frequency slowly and moisturize.",
      },
    ],
  },
  {
    slug: "niacinamide-and-vitamin-c",
    a: "niacinamide",
    b: "vitamin-c",
    relatedGuideSlugs: [
      "how-to-layer-niacinamide-and-vitamin-c",
      "vitamin-c-vs-niacinamide-for-dull-skin",
      "niacinamide-routine",
      "best-vitamin-c-serum-for-beginners",
    ],
    productRecs: [
      { routineId: "combo-dullness-clinical", productName: "C15 Super Booster" },
      { routineId: "oily-acne-clinical-budget", productName: "Niacinamide 10% + Zinc 1%" },
    ],
  },
  {
    slug: "retinol-and-aha",
    a: "retinol",
    b: "aha",
    relatedGuideSlugs: [
      "retinol-routine-for-beginners",
      "skincare-routine-order",
      "skin-barrier-repair-routine",
      "anti-aging-skincare-routine",
    ],
    productRecs: [
      { routineId: "dry-aging-clinical-premium", productName: "Retinol 1.0" },
      {
        routineId: "combo-dullness-clinical",
        productName: "25% AHA + 2% BHA Exfoliant Peel",
      },
    ],
  },
  {
    slug: "retinol-and-niacinamide",
    a: "retinol",
    b: "niacinamide",
    relatedGuideSlugs: [
      "can-you-use-niacinamide-with-retinol",
      "retinol-routine-for-beginners",
      "niacinamide-routine",
      "niacinamide-for-oily-skin-and-pores",
    ],
    productRecs: [
      { routineId: "any-any-budget", productName: "Niacinamide 10% + Zinc 1%" },
      { routineId: "dry-aging-clinical-premium", productName: "Retinol 1.0" },
    ],
  },
  {
    slug: "benzoyl-peroxide-and-retinol",
    a: "benzoyl-peroxide",
    b: "retinol",
    relatedGuideSlugs: [
      "benzoyl-peroxide-and-retinol",
      "acne-skincare-routine",
      "salicylic-acid-vs-benzoyl-peroxide-for-acne",
      "retinol-routine-for-beginners",
    ],
    productRecs: [
      { routineId: "dry-aging-clinical-premium", productName: "Retinol 1.0" },
      { routineId: "oily-acne-clinical-budget", productName: "CLEAR Oil-Free Moisturizer" },
    ],
  },
  {
    slug: "salicylic-acid-and-niacinamide",
    a: "salicylic-acid",
    b: "niacinamide",
    relatedGuideSlugs: [
      "niacinamide-for-oily-skin-and-pores",
      "acne-skincare-routine",
      "oily-skin-routine",
      "paulas-choice-bha-vs-ordinary-salicylic-acid",
    ],
    productRecs: [
      { routineId: "oily-acne-clinical-budget", productName: "BHA Liquid Exfoliant" },
      { routineId: "oily-acne-clinical-budget", productName: "Niacinamide 10% + Zinc 1%" },
    ],
  },
  {
    slug: "azelaic-acid-and-niacinamide",
    a: "azelaic-acid",
    b: "niacinamide",
    relatedGuideSlugs: [
      "azelaic-acid-vs-niacinamide-for-redness",
      "azelaic-acid-routine-for-beginners",
      "how-to-use-azelaic-acid-for-redness",
      "niacinamide-routine",
    ],
    productRecs: [
      {
        routineId: "sensitive-redness-clean",
        productName: "Azelaic Acid Suspension 10%",
      },
      { routineId: "oily-acne-clinical-budget", productName: "Niacinamide 10% + Zinc 1%" },
    ],
  },
  {
    slug: "vitamin-c-and-aha",
    a: "vitamin-c",
    b: "aha",
    relatedGuideSlugs: [
      "best-vitamin-c-serum-for-beginners",
      "how-to-fix-dull-skin",
      "skincare-routine-order",
      "skin-barrier-repair-routine",
    ],
    productRecs: [
      { routineId: "combo-dullness-clinical", productName: "C15 Super Booster" },
      {
        routineId: "combo-dullness-clinical",
        productName: "25% AHA + 2% BHA Exfoliant Peel",
      },
    ],
  },
  {
    slug: "retinol-and-salicylic-acid",
    a: "retinol",
    b: "salicylic-acid",
    relatedGuideSlugs: [
      "retinol-routine-for-beginners",
      "acne-skincare-routine",
      "paulas-choice-bha-vs-ordinary-salicylic-acid",
      "skin-barrier-repair-routine",
    ],
    productRecs: [
      { routineId: "oily-acne-clinical-budget", productName: "BHA Liquid Exfoliant" },
      { routineId: "dry-aging-clinical-premium", productName: "Retinol 1.0" },
    ],
  },
  {
    slug: "hyaluronic-acid-and-retinol",
    a: "hyaluronic-acid",
    b: "retinol",
    relatedGuideSlugs: [
      "how-to-use-hyaluronic-acid-on-dry-skin",
      "retinol-routine-for-beginners",
      "skin-barrier-repair-routine",
      "dry-skin-routine",
    ],
    productRecs: [
      {
        routineId: "any-any-budget",
        productName: "Natural Moisturizing Factors + HA",
      },
      { routineId: "dry-aging-clinical-premium", productName: "Retinol 1.0" },
    ],
  },
  {
    slug: "adapalene-and-benzoyl-peroxide",
    a: "adapalene",
    b: "benzoyl-peroxide",
    relatedGuideSlugs: [
      "acne-skincare-routine",
      "benzoyl-peroxide-and-retinol",
      "salicylic-acid-vs-benzoyl-peroxide-for-acne",
      "best-moisturizer-for-acne-prone-skin",
    ],
    productRecs: [
      { routineId: "oily-acne-clinical-budget", productName: "CLEAR Oil-Free Moisturizer" },
      { routineId: "oily-acne-clinical-budget", productName: "UV Clear Broad-Spectrum SPF 46" },
    ],
  },
  {
    slug: "azelaic-acid-and-retinol",
    a: "azelaic-acid",
    b: "retinol",
    relatedGuideSlugs: [
      "azelaic-acid-routine-for-beginners",
      "retinol-routine-for-beginners",
      "how-to-fade-acne-dark-spots",
      "dark-spots-routine",
    ],
    productRecs: [
      {
        routineId: "sensitive-redness-clean",
        productName: "Azelaic Acid Suspension 10%",
      },
      { routineId: "dry-aging-clinical-premium", productName: "Retinol 1.0" },
    ],
  },
  {
    slug: "copper-peptides-and-vitamin-c",
    a: "copper-peptides",
    b: "vitamin-c",
    relatedGuideSlugs: [
      "best-vitamin-c-serum-for-beginners",
      "anti-aging-skincare-routine",
      "skincare-routine-order",
      "skin-barrier-repair-routine",
    ],
    productRecs: [
      { routineId: "dry-aging-clinical-premium", productName: "Professional-C Serum 15%" },
      {
        routineId: "dry-aging-clean-mid",
        productName: "Protini Polypeptide Cream",
      },
    ],
  },
  {
    slug: "retinol-and-bakuchiol",
    a: "retinol",
    b: "bakuchiol",
    relatedGuideSlugs: [
      "retinol-vs-bakuchiol",
      "bakuchiol-skincare-routine-for-beginners",
      "retinol-routine-for-beginners",
      "anti-aging-skincare-routine",
    ],
    productRecs: [
      {
        routineId: "dry-aging-clean-mid",
        productName: "Bakuchiol Retinol Alternative Serum",
      },
      { routineId: "dry-aging-clinical-premium", productName: "Retinol 1.0" },
    ],
  },
  {
    slug: "benzoyl-peroxide-and-vitamin-c",
    a: "benzoyl-peroxide",
    b: "vitamin-c",
    relatedGuideSlugs: [
      "best-vitamin-c-serum-for-beginners",
      "acne-skincare-routine",
      "salicylic-acid-vs-benzoyl-peroxide-for-acne",
      "skincare-routine-order",
    ],
    productRecs: [
      { routineId: "combo-dullness-clinical", productName: "C15 Super Booster" },
      { routineId: "oily-acne-clinical-budget", productName: "CLEAR Oil-Free Moisturizer" },
    ],
  },
  {
    slug: "aha-and-salicylic-acid",
    a: "aha",
    b: "salicylic-acid",
    relatedGuideSlugs: [
      "how-to-fix-dull-skin",
      "oily-skin-routine",
      "acne-skincare-routine",
      "skin-barrier-repair-routine",
    ],
    productRecs: [
      { routineId: "oily-acne-clinical-budget", productName: "BHA Liquid Exfoliant" },
      {
        routineId: "combo-dullness-clinical",
        productName: "25% AHA + 2% BHA Exfoliant Peel",
      },
    ],
  },
  {
    slug: "tretinoin-and-niacinamide",
    a: "tretinoin",
    b: "niacinamide",
    relatedGuideSlugs: [
      "niacinamide-routine",
      "retinol-routine-for-beginners",
      "skin-barrier-repair-routine",
      "anti-aging-skincare-routine",
    ],
    productRecs: [
      { routineId: "oily-acne-clinical-budget", productName: "Niacinamide 10% + Zinc 1%" },
      { routineId: "sensitive-redness-clean", productName: "CLEAR Oil-Free Moisturizer" },
    ],
  },
  {
    slug: "azelaic-acid-and-vitamin-c",
    a: "azelaic-acid",
    b: "vitamin-c",
    relatedGuideSlugs: [
      "azelaic-acid-and-vitamin-c",
      "azelaic-acid-routine-for-beginners",
      "best-azelaic-acid-for-beginners",
      "best-vitamin-c-serum-for-beginners",
      "how-to-fade-acne-dark-spots",
    ],
    faqs: [
      {
        question: "Should I use azelaic acid and vitamin C in the same routine?",
        answer:
          "Many people can once both are tolerated alone. The safer beginner default is vitamin C in the morning and azelaic acid at night, or the reverse if mornings feel crowded. Same-routine layering (vitamin C first, then azelaic, then moisturizer and SPF) is optional after a quiet week on each product.",
      },
      {
        question: "Which goes on first if I layer them together?",
        answer:
          "Use the thinner watery vitamin C serum first, then azelaic acid, then moisturizer. Finish mornings with sunscreen. If either stings, split AM/PM instead of stacking.",
      },
    ],
    productRecs: [
      {
        routineId: "sensitive-redness-clean",
        productName: "Azelaic Acid Suspension 10%",
      },
      { routineId: "any-darkspots-clinical", productName: "C15 Super Booster" },
    ],
  },
  {
    slug: "peptides-and-retinol",
    a: "peptides",
    b: "retinol",
    relatedGuideSlugs: [
      "retinol-routine-for-beginners",
      "anti-aging-skincare-routine",
      "how-to-build-anti-aging-routine-in-your-30s",
      "dry-skin-routine",
    ],
    productRecs: [
      {
        routineId: "dry-aging-clean-mid",
        productName: "Protini Polypeptide Cream",
      },
      { routineId: "dry-aging-clinical-premium", productName: "Retinol 1.0" },
    ],
  },
  {
    slug: "retinol-and-spf",
    a: "retinol",
    b: "spf",
    relatedGuideSlugs: [
      "retinol-routine-for-beginners",
      "best-sunscreen-for-acne-prone-skin",
      "skincare-routine-order",
      "anti-aging-skincare-routine",
    ],
    productRecs: [
      { routineId: "dry-aging-clinical-premium", productName: "Retinol 1.0" },
      {
        routineId: "dry-aging-clinical-premium",
        productName: "Sun Shield Mineral Broad Spectrum SPF 50",
      },
    ],
  },
];

export const DISCLAIMER =
  "Educational information only — not medical advice, diagnosis, or a treatment plan. Patch-test new products and talk to a dermatologist before combining prescription actives or if your skin is broken, infected, or not improving.";
