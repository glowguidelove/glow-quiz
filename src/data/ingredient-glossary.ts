import type { GuideShopProduct, GuideSource } from "@/data/guides";
import {
  amazonUrl,
  awinGlowRecipeUrl,
  cjPaulasChoiceUrl,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_AZELAIC = amazonUrl("B06WD5J8KY");
const TO_ARBUTIN = amazonUrl("B06XCZFCFZ");
const TO_BHA = amazonUrl("B09NGJ1PRP");
const TO_GLYCOLIC = amazonUrl("B071914GGL");
const TO_LACTIC = amazonUrl("B07NDNPCKW");
const TO_SQUALANE = amazonUrl("B0719WNNK4");
const TO_RETINOL = amazonUrl("B077DWJ4H5");
const BAKUCHIOL = amazonUrl("B09XN69W4M");
const AMLACTIN = amazonUrl("B07BRQC5XZ");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_PM = amazonUrl("B00365DABC");
const CERAVE_VIT_C = amazonUrl("B07PNCCLD2");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const CENTELLA = amazonUrl("B09B7DZVHS");
const COSRX_SNAIL = amazonUrl("B00PBX3L7K");
const ELTAMD = amazonUrl("B002MSN3QQ");
const ELTAMD_PHYSICAL = amazonUrl("B00C8FVZZY");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const PANOXYL = amazonUrl("B081KL2QYJ");
const PROTINI = amazonUrl("B07934S6WK");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const PC_AHA = cjPaulasChoiceUrl("/skin-perfecting-8pct-aha-gel/190.html");
const PC_C15 = cjPaulasChoiceUrl("/c15-brightening-super-booster/808.html");
const DEW = awinGlowRecipeUrl("/products/watermelon-glow-niacinamide-dew-drops");
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);

export interface IngredientGlossaryFaq {
  question: string;
  answer: string;
}

export interface IngredientGlossaryEntry {
  slug: string;
  name: string;
  /** Ingredient-checker ids used to pull “do not mix” rules. */
  checkerIds: string[];
  alsoKnownAs: string[];
  summary: string;
  benefits: string[];
  suits: string;
  caution: string;
  howToUse: {
    timing: string;
    strength: string;
    tips: string;
  };
  sideEffects: string;
  /** Conservative note — always “check with your doctor or midwife”. */
  pregnancyNote: string;
  /**
   * Short callout that positions this ingredient against siblings
   * (e.g. other AHAs). May include markdown links.
   */
  comparisonNote?: string;
  faqs: IngredientGlossaryFaq[];
  quickPicks: GuideShopProduct[];
  relatedGuides: { slug: string; label: string }[];
  relatedDupes?: { slug: string; label: string }[];
  /** Verifiable citations for SourcesBlock. */
  sources?: GuideSource[];
}

function p(
  category: string,
  brand: string,
  name: string,
  reason: string,
  affiliateUrl: string,
): GuideShopProduct {
  return { category, brand, name, reason, affiliateUrl };
}

const PREG_GENERAL =
  "Cosmetic ingredient guidance is not medical clearance. Check leave-on actives with your doctor or midwife before use in pregnancy or while nursing.";

const PREG_RETINOID =
  "Retinoids (including retinol, retinal, and adapalene) are commonly avoided in pregnancy discussions. Do not start or continue them without explicit guidance from your doctor or midwife.";

const PREG_EXFOLIANT =
  "Leave-on acids are sometimes limited in pregnancy care plans. Ask your doctor or midwife before using salicylic, glycolic, lactic, mandelic, or similar peels — especially leave-on strengths.";

/** High-search ingredient glossary pages under /ingredients/{slug}. */
export const ingredientGlossary: IngredientGlossaryEntry[] = [
  {
    slug: "niacinamide",
    name: "Niacinamide",
    checkerIds: ["niacinamide"],
    alsoKnownAs: ["vitamin B3", "nicotinamide"],
    summary:
      "A form of vitamin B3 used in leave-on serums and creams for the appearance of oil control, pores, and uneven tone. It is not an exfoliating acid or a retinoid.",
    benefits: [
      "Supports the appearance of calmer, more even-looking tone",
      "Often used when shine and the appearance of pores are concerns",
      "Usually pairs with many routines once tolerated",
    ],
    suits:
      "Oily, combination, and many normal skin types; beginners often start here before stronger actives.",
    caution:
      "Around 10% can tingle or dry reactive skin — start slower, use less, or choose a lower percentage.",
    howToUse: {
      timing:
        "Morning and/or night on clean skin before moisturizer. Keep SPF as your last morning step.",
      strength:
        "Many formulas use about 2–5%; 10% serums are common but not required for a first bottle.",
      tips: "A few drops are enough. If product pills under makeup, use less or wait longer before SPF.",
    },
    sideEffects:
      "Temporary tingling, dryness, or flushing — especially at higher strengths. Pause if irritation lasts.",
    pregnancyNote: PREG_GENERAL,
    faqs: [
      {
        question: "Can I use niacinamide every day?",
        answer:
          "Many people do, once tolerated. Start once daily if you are reactive, and moisturize after.",
      },
      {
        question: "Does niacinamide replace retinol?",
        answer:
          "No. It supports tone and oil look; it is not a retinoid substitute.",
      },
      {
        question: "Is 10% better than 5%?",
        answer:
          "Not automatically. Higher is not always kinder. Comfort and consistency matter more.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent rashes or sudden reactions need a clinician.",
      },
    ],
    quickPicks: [
      p("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Budget oil-and-pore look serum.", TO_NIACINAMIDE),
      p("Dewy alt", "Glow Recipe", "Niacinamide Dew Drops", "Dewy finish niacinamide option.", DEW),
    ],
    relatedGuides: [
      { slug: "best-niacinamide-serum-for-beginners", label: "Best niacinamide serum for beginners" },
      { slug: "niacinamide-for-oily-skin-and-pores", label: "Niacinamide for oily skin and pores" },
      { slug: "can-you-use-niacinamide-with-retinol", label: "Can you use niacinamide with retinol" },
      { slug: "is-the-ordinary-niacinamide-worth-it", label: "Is The Ordinary Niacinamide worth it?" },
    ],
    relatedDupes: [
      { slug: "glow-recipe-dew-drops-dupe", label: "Glow Recipe Dew Drops dupe" },
    ],
  },
  {
    slug: "retinol",
    name: "Retinol",
    checkerIds: ["retinol"],
    alsoKnownAs: ["vitamin A", "over-the-counter retinoid"],
    summary:
      "An over-the-counter retinoid used at night for the appearance of texture and fine lines. It speeds surface turnover and needs a slow start plus daily SPF.",
    benefits: [
      "Supports smoother-looking texture over time",
      "Common anti-aging leave-on for experienced beginners",
      "Works best with moisturizer and morning sunscreen",
    ],
    suits:
      "Normal to dry or combination skin that can tolerate night actives; start low if you are new.",
    caution:
      "Skip stacking with strong acids at first. Very sensitive or peeling skin should pause and repair the barrier.",
    howToUse: {
      timing: "Night only, a few nights a week to start. Never skip morning SPF.",
      strength: "Beginner bottles often use about 0.2–0.3%; stronger is not a better first month.",
      tips: "Moisturizer before and/or after (sandwich) if you sting. Alternate nights with AHAs/BHAs.",
    },
    sideEffects:
      "Dryness, flaking, redness, and temporary bumpiness. Scale back rather than pushing through burns.",
    pregnancyNote: PREG_RETINOID,
    faqs: [
      {
        question: "How often should beginners use retinol?",
        answer:
          "Twice a week at night is a common start. Increase only if skin stays comfortable.",
      },
      {
        question: "Can I use retinol with niacinamide?",
        answer:
          "Usually yes — see our checker and [niacinamide with retinol](/guides/can-you-use-niacinamide-with-retinol) guide.",
      },
      {
        question: "Is retinol the same as tretinoin?",
        answer:
          "No. Tretinoin is prescription-strength. Retinol is milder OTC and still needs sunscreen.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Prescription retinoids and persistent irritation belong with a clinician.",
      },
    ],
    quickPicks: [
      p("Treatment", "The Ordinary", "Retinol 0.2% in Squalane", "Low-strength night start.", TO_RETINOL),
      p("Moisturizer", "CeraVe", "Moisturizing Cream", "Seal and buffer on retinol nights.", CERAVE_CREAM),
      p("SPF", "EltaMD", "UV Clear SPF 46", "Daily SPF while using retinoids.", ELTAMD),
    ],
    relatedGuides: [
      { slug: "retinol-routine-for-beginners", label: "How to start a retinol routine" },
      { slug: "best-retinol-for-beginners", label: "Best retinol for beginners" },
      { slug: "retinol-vs-bakuchiol", label: "Retinol vs bakuchiol" },
      { slug: "why-is-my-skin-peeling-after-retinol", label: "Why is my skin peeling after retinol" },
    ],
  },
  {
    slug: "vitamin-c",
    name: "Vitamin C",
    checkerIds: ["vitamin-c", "vitamin-c-derivatives"],
    alsoKnownAs: ["L-ascorbic acid", "ascorbic acid", "vitamin C derivatives"],
    summary:
      "An antioxidant family used mainly in the morning for the appearance of brightness and uneven tone. Pure L-ascorbic acid is the classic acidic form; derivatives are often gentler.",
    benefits: [
      "Supports a brighter, more even-looking complexion over time",
      "Pairs with daily sunscreen as part of a morning routine",
      "Derivative forms can suit sensitive beginners better",
    ],
    suits:
      "Dull or uneven-looking skin that tolerates morning serums; dry skin should moisturize after.",
    caution:
      "Low-pH L-ascorbic acid can sting reactive barriers. Oxidized (brown) serums are less useful — replace them.",
    howToUse: {
      timing: "Morning after cleansing, before moisturizer and SPF.",
      strength: "L-ascorbic formulas often cite around 10–20%; derivatives vary — follow the bottle.",
      tips: "Introduce alone for a week. Separate from strong acids/retinoids if you sting.",
    },
    sideEffects:
      "Stinging, redness, or dryness — especially on compromised skin. Stop if burning continues.",
    pregnancyNote: PREG_GENERAL,
    faqs: [
      {
        question: "Do I need pure vitamin C?",
        answer:
          "Not always. Derivatives can be enough for a gentler morning antioxidant step.",
      },
      {
        question: "Can I mix vitamin C with retinol?",
        answer:
          "Many people split AM vitamin C and PM retinol. Check our [ingredient checker](/tools/ingredient-checker).",
      },
      {
        question: "Why did my serum turn orange?",
        answer:
          "Oxidation. Store away from heat/light and replace discolored bottles.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Persistent irritation needs a clinician.",
      },
    ],
    quickPicks: [
      p("Serum", "CeraVe", "Skin Brightening Vitamin C Serum", "Gentler drugstore vitamin C direction.", CERAVE_VIT_C),
      p("Alt serum", "Paula's Choice", "C15 Super Booster", "Stronger C when tolerated.", PC_C15),
      p("SPF", "EltaMD", "UV Clear SPF 46", "Morning SPF after vitamin C.", ELTAMD),
    ],
    relatedGuides: [
      { slug: "best-vitamin-c-serum-for-beginners", label: "Best vitamin C serum for beginners" },
      { slug: "best-drugstore-vitamin-c-serum", label: "Best drugstore vitamin C serum" },
      { slug: "how-to-layer-niacinamide-and-vitamin-c", label: "How to layer niacinamide and vitamin C" },
      { slug: "azelaic-acid-and-vitamin-c", label: "Azelaic acid and vitamin C" },
    ],
    relatedDupes: [
      { slug: "skinceuticals-ce-ferulic-dupe", label: "SkinCeuticals CE Ferulic dupe" },
    ],
  },
  {
    slug: "hyaluronic-acid",
    name: "Hyaluronic acid",
    checkerIds: ["hyaluronic-acid"],
    alsoKnownAs: ["HA", "sodium hyaluronate"],
    summary:
      "A water-binding humectant used to support hydration. It is supportive, not an exfoliant or retinoid, and works best on damp skin under a cream.",
    benefits: [
      "Helps skin feel more hydrated and plump when sealed with moisturizer",
      "Layers under most routines",
      "Useful for dry or dehydrated-feeling skin",
    ],
    suits: "Nearly all skin types, including sensitive, when formulas stay simple.",
    caution:
      "On a bone-dry face in arid air, HA alone can feel tight — always follow with cream.",
    howToUse: {
      timing: "Morning and/or night on damp skin, then moisturizer (and SPF in the AM).",
      strength: "Common serums sit around 1–2% HA blends; multi-weight formulas are marketing, not magic.",
      tips: "Mist or leave skin slightly damp before applying. Seal with cream.",
    },
    sideEffects: "Rare irritation. Tightness usually means missing the occlusive cream step.",
    pregnancyNote: PREG_GENERAL,
    faqs: [
      {
        question: "Is hyaluronic acid drying?",
        answer:
          "It can feel tight without a cream seal in dry climates. Apply on damp skin, then moisturize.",
      },
      {
        question: "Can I use it with retinol?",
        answer: "Yes — HA is a supportive hydrator under or after retinoids for many people.",
      },
      {
        question: "Serum or moisturizer with HA?",
        answer: "Either works. A serum plus cream is the classic damp-skin sandwich.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Serum", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Budget damp-skin hydration.", TO_HA),
      p("Cream", "CeraVe", "Moisturizing Cream", "Seal HA with ceramides.", CERAVE_CREAM),
    ],
    relatedGuides: [
      { slug: "how-to-use-hyaluronic-acid-on-dry-skin", label: "How to use hyaluronic acid on dry skin" },
      { slug: "best-hydrating-toner-for-dry-skin", label: "Best hydrating toner for dry skin" },
      { slug: "dry-skin-routine", label: "Dry skin routine" },
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
    ],
  },
  {
    slug: "salicylic-acid",
    name: "Salicylic acid",
    checkerIds: ["salicylic-acid"],
    alsoKnownAs: ["BHA", "beta hydroxy acid"],
    summary:
      "An oil-soluble leave-on exfoliant used for clogged pores and the appearance of blackheads. It is stronger than a rinse-off wash for congestion.",
    benefits: [
      "Helps clear the appearance of clogged pores over consistent weeks",
      "Useful for oily, congestion-prone skin",
      "Leave-on liquids beat short-contact cleansers for this job",
    ],
    suits: "Oily and combination skin with blackheads or closed comedones.",
    caution:
      "Sensitive, peeling, or retinoid-new skin should go slow. Do not stack with strong acids nightly.",
    howToUse: {
      timing: "Night, a few times weekly to start, after cleansing and before moisturizer.",
      strength: "Leave-on products often use about 1–2% salicylic acid.",
      tips: "Moisturize after. Alternate with retinoid nights until you know your tolerance.",
    },
    sideEffects: "Dryness, sting, flaking, or temporary purge-like bumps in usual breakout zones.",
    pregnancyNote: PREG_EXFOLIANT,
    faqs: [
      {
        question: "Is cleanser BHA enough?",
        answer:
          "Usually not for congestion — leave-ons contact skin longer. See [best BHA for beginners](/guides/best-bha-exfoliant-for-beginners).",
      },
      {
        question: "Can I use BHA with retinol?",
        answer: "Alternate nights at first. Same-night stacking often irritates beginners.",
      },
      {
        question: "How long until pores look clearer?",
        answer: "Often several weeks of consistency — not one overnight wipe.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Cystic or scarring acne needs a clinician.",
      },
    ],
    quickPicks: [
      p("Exfoliant", "Paula's Choice", "2% BHA Liquid Exfoliant", "Cult leave-on for clogged pores.", PC_BHA),
      p("Budget alt", "The Ordinary", "Salicylic Acid 2% Anhydrous Solution", "Budget leave-on BHA option.", TO_BHA),
    ],
    relatedGuides: [
      { slug: "best-bha-exfoliant-for-beginners", label: "Best BHA exfoliant for beginners" },
      { slug: "is-paulas-choice-2-bha-worth-it", label: "Is Paula's Choice 2% BHA worth it?" },
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      { slug: "how-to-get-rid-of-closed-comedones", label: "Closed comedones guide" },
    ],
  },
  {
    slug: "glycolic-acid",
    name: "Glycolic acid",
    checkerIds: ["aha"],
    alsoKnownAs: [
      "AHA",
      "alpha hydroxy acid",
      "smallest common AHA (~76 g/mol)",
    ],
    summary:
      "Sugarcane-derived AHA with the smallest molecule of the three common alpha hydroxy acids. That compact size is why glycolic is framed for deeper surface penetration and a sharper intensity — a fit for resilient, textured, or sun-dulled skin that already handles leave-on actives, not for a first-week sensitive barrier.",
    benefits: [
      "Deepest-feeling surface exfoliation among glycolic, lactic, and mandelic for stubborn roughness and flat, sun-dulled texture",
      "Measured leave-on toners around 5–7% (often near pH 3–4) make intensity more predictable than mystery peels",
      "Pairs with a rich cream buffer and morning SPF; optional step-up to an 8% glycolic-forward gel once 7% is boring",
    ],
    suits:
      "Normal, combination, oily, or mature faces with a resilient barrier that already tolerate retinoids or acids without lasting sting. Best job: textured, sun-damaged, or stubbornly dull surface skin. Skip while peeling, rosacea-flaring, barrier-compromised, or brand-new to AHAs — start with lactic or mandelic instead.",
    caution:
      "Highest irritation reputation of the three common AHAs. Same-night retinoids, BHA, low-pH vitamin C, or another AHA is a classic over-exfoliation stack. Never use on broken skin. FDA consumer guidance on AHAs stresses sun sensitivity — broad-spectrum SPF after every glycolic night is required, not optional.",
    howToUse: {
      timing:
        "Night only to start: 1–2 nights weekly for two weeks, then up to 3 if calm. Keep retinoids and BHA on other evenings (skin-cycling style). Broad-spectrum SPF 30+ every morning after a glycolic night.",
      strength:
        "Beginner leave-ons commonly sit around 5–7% at a low cosmetic pH (The Ordinary Glycolic Acid 7% Exfoliating Toner is the budget reference). Paula’s Choice Skin Perfecting 8% AHA Gel is a measured step up once 7% feels easy. Professional or 20%+ peels are not week-one products — follow rinse-off rules on the label.",
      tips: "Patch-test along the jaw for three nights. Apply a thin layer with clean hands or a lightly dampened pad — soaking the face is not stronger, just wasteful. Moisturize after. If sting lasts past a few minutes, flakes appear, or redness lingers into the next day, pause and repair before retrying.",
    },
    sideEffects:
      "Sharp sting, tightness, peeling, blotchy redness, and a higher sunburn risk than unused skin. Overuse can leave irritation marks that read as “new dullness” or uneven tone — especially if SPF is skipped.",
    pregnancyNote: PREG_EXFOLIANT,
    comparisonNote:
      "Glycolic’s job is intensity on resilient, textured, or sun-dulled skin. Need more comfort or dryness support? Read [lactic acid](/ingredients/lactic-acid). Prefer the slowest AHA start for sensitive or PIH-cautious skin? Read [mandelic acid](/ingredients/mandelic-acid). Pore congestion is a different job — compare [AHA vs BHA for dull skin](/guides/aha-vs-bha-for-dull-skin).",
    faqs: [
      {
        question: "Why does glycolic feel stronger than lactic or mandelic?",
        answer:
          "Glycolic has the smallest molecular weight of the three (~76 g/mol), so it is described as penetrating the stratum corneum faster and feeling more intense at comparable leave-on strengths. Resilient, non-reactive skin is the usual match — not first-week sensitive routines.",
      },
      {
        question: "What % and pH should a beginner glycolic leave-on use?",
        answer:
          "Start around 5–7% in a leave-on toner or gel at a low cosmetic pH (often roughly 3–4). Frequency (1–2 nights weekly) matters more than jumping to a 10%+ leave-on. Shopping steps: [best glycolic acid toner for beginners](/guides/best-glycolic-acid-toner-for-beginners).",
      },
      {
        question: "Glycolic vs lactic — which should I buy first?",
        answer:
          "Buy glycolic when dullness is stubborn and your barrier already handles actives. Buy lactic when dryness, KP-body goals, or glycolic sting history make a mid-size molecule wiser. See [lactic acid](/ingredients/lactic-acid).",
      },
      {
        question: "Can I use glycolic acid every night?",
        answer:
          "Most beginners should not. Start 1–2 nights weekly and only increase if there is no lasting sting, peeling, or tightness. Daily glycolic is an advanced habit, not a default.",
      },
      {
        question: "What should I not mix with glycolic?",
        answer:
          "Same-night retinoids, BHA (salicylic), other AHAs, and strong low-pH vitamin C. Keep those on alternate nights. Check pairs in the [ingredient checker](/tools/ingredient-checker).",
      },
      {
        question: "Do I need SPF after glycolic?",
        answer:
          "Yes. AHAs raise sun sensitivity. Use broad-spectrum SPF 30+ every morning after a glycolic night — skipping SPF undercuts the experiment and raises mark risk.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Persistent burning, rash, or pigment changes need a clinician.",
      },
    ],
    quickPicks: [
      p(
        "Toner",
        "The Ordinary",
        "Glycolic Acid 7% Exfoliating Toner",
        "Budget leave-on glycolic for resilient texture nights — start 1–2x weekly.",
        TO_GLYCOLIC,
      ),
      p(
        "Gel",
        "Paula's Choice",
        "Skin Perfecting 8% AHA Gel",
        "Glycolic-forward gel once a 7% toner feels easy.",
        PC_AHA,
      ),
      p(
        "Moisturizer",
        "CeraVe",
        "Moisturizing Cream",
        "Rich buffer after glycolic nights.",
        CERAVE_CREAM,
      ),
      p("SPF", "EltaMD", "UV Clear SPF 46", "Morning SPF after every glycolic night.", ELTAMD),
    ],
    relatedGuides: [
      { slug: "best-glycolic-acid-toner-for-beginners", label: "Best glycolic acid toner for beginners" },
      { slug: "aha-vs-bha-for-dull-skin", label: "AHA vs BHA for dull skin" },
      { slug: "how-to-fix-dull-skin", label: "How to fix dull skin" },
      { slug: "skin-cycling-routine-for-beginners", label: "Skin cycling routine for beginners" },
    ],
    sources: [
      {
        title: "Glycolic acid peel therapy — a current review",
        url: "https://pubmed.ncbi.nlm.nih.gov/24399880/",
        publisher: "PubMed",
      },
      {
        title: "Alpha Hydroxy Acids",
        url: "https://www.fda.gov/cosmetics/cosmetic-ingredients/alpha-hydroxy-acids",
        publisher: "U.S. Food and Drug Administration",
      },
      {
        title: "Chemical peels",
        url: "https://dermnetnz.org/topics/chemical-peels",
        publisher: "DermNet NZ",
      },
      {
        title: "The Ordinary Glycolic Acid 7% Exfoliating Toner — product page",
        url: "https://theordinary.com/en-us/glycolic-acid-7-exfoliating-toner-100418.html",
        publisher: "The Ordinary",
      },
      {
        title: "How to select a sunscreen",
        url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
        publisher: "American Academy of Dermatology",
      },
    ],
  },
  {
    slug: "lactic-acid",
    name: "Lactic acid",
    checkerIds: ["aha"],
    alsoKnownAs: [
      "AHA",
      "alpha hydroxy acid",
      "mid-size AHA (~90 g/mol)",
    ],
    summary:
      "Milk-associated AHA with a mid-size molecule — larger than glycolic, smaller than mandelic. GlowGuide positions lactic for dry, dehydrated, or KP-prone skin that wants surface smoothing with more comfort than glycolic’s sharp bite. Face serums and body lotions both use it; neither replaces moisturizer or SPF.",
    benefits: [
      "Mid-molecule comfort: many dry or glycolic-sting-prone users tolerate lactic better than the smallest AHA",
      "Dual practical use — face leave-ons for dull, rough texture and lactic body lotions for KP-rough arms and legs",
      "Humectant-adjacent reputation in many formulas (often paired with HA), while still needing a cream seal and morning SPF",
    ],
    suits:
      "Dry, dehydrated, normal, or sensitive-leaning beginners who want an AHA after glycolic stung — plus anyone shopping lactic moisturizers for keratosis pilaris–rough body texture. Skip during active barrier flares, open cracks, eczema weeping, or if you already peel from another acid.",
    caution:
      "Gentler than glycolic is not “stack forever.” Same-night retinoids or BHA still strip the barrier. Face percentages (often 5–10%) and body lotions (lactic inside a moisturizer base) are different products — do not treat AmLactin like a facial peel. SPF remains mandatory after leave-on face use.",
    howToUse: {
      timing:
        "Face: night, 2–3 times weekly to start, then moisturizer. Body KP lotions: nightly on intact skin after bathing once tolerated (AAD self-care for KP often includes gentle exfoliating moisturizers). Keep facial retinoids on other nights. Morning SPF after face use.",
      strength:
        "Budget face leave-ons often use about 5–10% (The Ordinary Lactic Acid 10% + HA is a common starter — thin layer, a few nights weekly, not nightly at first). Prestige treatments such as Sunday Riley Good Genes sit in the same acid family at a higher price. Body lotions like AmLactin use lactic in a cream base for rough body texture, not as a face toner substitute.",
      tips: "If 10% tingles hard, buffer with moisturizer first or drop nights. Never layer lactic with glycolic or mandelic the same evening. For face dryness, pair with a ceramide cream; for KP, moisturize after bathing and avoid scrubbing raw skin.",
    },
    sideEffects:
      "Tingling, dry flakes, tightness, and sun sensitivity on the face. Body lotions can sting freshly shaved, cracked, or eczema-prone skin — pause until intact. Over-exfoliated arms can look redder before they look smoother.",
    pregnancyNote: PREG_EXFOLIANT,
    comparisonNote:
      "Lactic’s job is mid-size comfort for dry, dehydrated, or KP-focused routines. Want maximum intensity on resilient, sun-dulled texture? See [glycolic acid](/ingredients/glycolic-acid). Want the largest, slowest AHA for sensitive or PIH-cautious skin? See [mandelic acid](/ingredients/mandelic-acid). Body KP context: [keratosis pilaris routine](/guides/keratosis-pilaris-routine).",
    faqs: [
      {
        question: "Is lactic acid hydrating or exfoliating?",
        answer:
          "It is an exfoliating AHA first. Formulas may include humectants (like HA in The Ordinary’s serum), but the sealing job still belongs to your moisturizer. Do not skip cream because the bottle mentions hydration.",
      },
      {
        question: "What % should I start with on my face?",
        answer:
          "Many beginners start around 5–10% leave-on, a few nights weekly. If 10% stings hard, buffer with cream or use fewer nights before chasing a higher percent. pH still matters — a poorly buffered low-pH leave-on can sting even at a modest percentage.",
      },
      {
        question: "Lactic vs glycolic — when is lactic the better first bottle?",
        answer:
          "When dryness, sting history, or a cautious barrier makes glycolic’s small-molecule intensity a bad first bet. Lactic sits in the middle for molecule size; mandelic is usually slower still. Shopping context: [Sunday Riley Good Genes dupe](/dupes/sunday-riley-good-genes-dupe).",
      },
      {
        question: "Can I use lactic acid on my body for KP?",
        answer:
          "Leave-on lactic moisturizers (for example AmLactin) are a common OTC direction for rough, bumpy arm texture. Use on intact skin after bathing, not on open sores. AAD KP self-care also stresses gentle care and moisturizer. See [keratosis pilaris routine](/guides/keratosis-pilaris-routine).",
      },
      {
        question: "Can I mix lactic acid with niacinamide or retinol?",
        answer:
          "Niacinamide is often fine once each product is tolerated alone — add one new step at a time. Retinol belongs on alternate nights until your barrier is predictable.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Severe KP, eczema flares, or lasting burns need a clinician.",
      },
    ],
    quickPicks: [
      p(
        "Serum",
        "The Ordinary",
        "Lactic Acid 10% + HA",
        "Budget mid-size AHA face serum — thin layer, a few nights weekly.",
        TO_LACTIC,
      ),
      p(
        "Body lotion",
        "AmLactin",
        "Daily Moisturizing Lotion",
        "Leave-on lactic body lotion for rough KP-prone arms — not a face peel.",
        AMLACTIN,
      ),
      p(
        "Moisturizer",
        "CeraVe",
        "PM Facial Moisturizing Lotion",
        "Light ceramide seal after face lactic nights.",
        CERAVE_PM,
      ),
      p(
        "SPF",
        "CeraVe",
        "Hydrating Mineral SPF 30",
        "Accessible morning SPF after face AHA use.",
        CERAVE_MINERAL,
      ),
    ],
    relatedGuides: [
      { slug: "dry-skin-routine", label: "Dry skin routine" },
      { slug: "keratosis-pilaris-routine", label: "Keratosis pilaris routine" },
      { slug: "aha-vs-bha-for-dull-skin", label: "AHA vs BHA for dull skin" },
      { slug: "sensitive-skin-routine", label: "Sensitive skin routine" },
    ],
    relatedDupes: [
      { slug: "sunday-riley-good-genes-dupe", label: "Sunday Riley Good Genes dupe" },
    ],
    sources: [
      {
        title: "Keratosis pilaris: self-care",
        url: "https://www.aad.org/public/diseases/a-z/keratosis-pilaris-self-care",
        publisher: "American Academy of Dermatology",
      },
      {
        title: "Keratosis pilaris",
        url: "https://dermnetnz.org/topics/keratosis-pilaris",
        publisher: "DermNet NZ",
      },
      {
        title: "Alpha Hydroxy Acids",
        url: "https://www.fda.gov/cosmetics/cosmetic-ingredients/alpha-hydroxy-acids",
        publisher: "U.S. Food and Drug Administration",
      },
      {
        title: "The Ordinary Lactic Acid 10% + HA — product page",
        url: "https://theordinary.com/en-us/lactic-acid-10-ha-exfoliator-100420.html",
        publisher: "The Ordinary",
      },
      {
        title: "Dry skin: How to treat",
        url: "https://www.aad.org/public/diseases/a-z/dry-skin-treatment",
        publisher: "American Academy of Dermatology",
      },
    ],
  },
  {
    slug: "mandelic-acid",
    name: "Mandelic acid",
    checkerIds: ["aha"],
    alsoKnownAs: [
      "AHA",
      "alpha hydroxy acid",
      "largest common AHA (~152 g/mol)",
    ],
    summary:
      "Almond-derived AHA with the largest molecule of the three common alpha hydroxy acids. That bigger size is why mandelic is framed for slower penetration and a milder pace — often chosen for sensitive, acne-prone, or deeper skin tones when the goal is texture and tone support with a lower irritation (and PIH) risk than glycolic.",
    benefits: [
      "Largest-molecule AHA: slower feel, often preferred when irritation-triggered marks are a worry",
      "Useful for dull surface texture and uneven tone on sensitive or acne-adjacent routines that bounced off glycolic",
      "Still a real acid — patch tests, moisturizer, and daily SPF stay mandatory; “gentle” is relative to glycolic, not to water",
    ],
    suits:
      "Sensitive-curious beginners, acne-prone skin that wants a mild AHA, people who bounced off glycolic (or even lactic), and tone-focused routines on deeper skin tones where slow, low-drama exfoliation beats speed. Skip if the barrier is actively broken, if you are mid-retinoid purge with peeling, or if a clinician has you pausing all acids.",
    caution:
      "Milder than glycolic does not mean stackable. Do not combine the same night with retinoids, BHA, glycolic, or lactic. Percentage marketing can still sting reactive skin. SPF every morning after use — especially if post-acne marks or PIH are why you chose mandelic. Irritation itself can worsen uneven tone.",
    howToUse: {
      timing:
        "Night, 1–3 times weekly to start on clean, dry skin, then moisturizer. Hold retinoids and other acids for alternate evenings. Broad-spectrum SPF every morning — non-negotiable when fading marks is part of the goal.",
      strength:
        "Leave-on mandelic serums commonly land around 5–10% depending on brand; start with the lowest labeled leave-on and the least frequent schedule. Frequency matters more than chasing a higher percent. The Ordinary Mandelic Acid 10% + HA is a common measured leave-on when available. If mandelic is hard to find, do not auto-upgrade to glycolic — consider lactic cautiously or a non-AHA such as azelaic for redness and marks.",
      tips: "Patch-test along the jaw for several nights. Apply a thin layer; more product does not equal faster clarity. If pores and blackheads are the main complaint, look at BHA rather than raising mandelic frequency. For post-acne marks, pair slow AHA nights with strict SPF — see dark-spot guides below.",
    },
    sideEffects:
      "Usually milder sting than glycolic, but dryness, redness, and sun sensitivity still happen when overused. On PIH-prone skin, irritation can darken the marks you hoped to soften — that is a reason to go slower, not to layer more acids.",
    pregnancyNote: PREG_EXFOLIANT,
    comparisonNote:
      "Mandelic’s job is the slowest common AHA start for sensitive, acne-prone, or PIH-cautious skin. Need mid-size comfort for dryness or KP? See [lactic acid](/ingredients/lactic-acid). Need maximum intensity on resilient, sun-dulled texture? See [glycolic acid](/ingredients/glycolic-acid). Marks-focused reading: [how to fade acne dark spots](/guides/how-to-fade-acne-dark-spots).",
    faqs: [
      {
        question: "Why do people say mandelic is gentler than glycolic?",
        answer:
          "Mandelic has the largest molecular size of the three common AHAs (~152 g/mol vs glycolic ~76), so it is often described as penetrating more slowly. That slower reputation is why many educators suggest it when glycolic felt too sharp — individual tolerance still varies.",
      },
      {
        question: "Is mandelic better for dark skin tones or PIH-prone skin?",
        answer:
          "Educators often prefer larger AHAs when irritation-related marks are a concern, because aggressive stinging can trigger more uneven tone (see DermNet on post-inflammatory hyperpigmentation). Mandelic is still an acid: go slow and wear SPF. See [how to fade acne dark spots](/guides/how-to-fade-acne-dark-spots) and [best sunscreen for dark spots](/guides/best-sunscreen-for-dark-spots). This is not medical advice.",
      },
      {
        question: "Mandelic vs lactic vs glycolic — quick pick?",
        answer:
          "Glycolic = smallest / most intense (resilient, textured, sun-dulled). Lactic = mid-size (dry, dehydrated, KP). Mandelic = largest / slowest start (sensitive, acne-prone, PIH-cautious). Match the molecule to your barrier, not the highest percentage on the shelf.",
      },
      {
        question: "Mandelic vs BHA (salicylic)?",
        answer:
          "Mandelic is a water-soluble AHA for surface dullness and tone. BHA is oil-soluble and better aimed at clogged pores and blackheads. Different jobs — see [AHA vs BHA for dull skin](/guides/aha-vs-bha-for-dull-skin).",
      },
      {
        question: "Can I use mandelic acid every day?",
        answer:
          "Most people should not start daily. Build from 1–3 nights weekly. Daily use is only for skin that already finds mandelic boring — and SPF still stays mandatory.",
      },
      {
        question: "What if I cannot find a mandelic serum?",
        answer:
          "Do not substitute glycolic just to “have an AHA.” Consider lactic at a cautious schedule, or a non-AHA leave-on such as [azelaic acid for beginners](/guides/best-azelaic-acid-for-beginners) when redness and marks overlap.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Melasma, scarring, or lasting irritation needs a clinician.",
      },
    ],
    quickPicks: [
      p(
        "Alt leave-on",
        "The Ordinary",
        "Azelaic Acid Suspension 10%",
        "Non-AHA tone/redness leave-on when mandelic is unavailable or you want a calmer path than small-molecule AHAs.",
        TO_AZELAIC,
      ),
      p(
        "Moisturizer",
        "La Roche-Posay",
        "Toleriane Double Repair",
        "Barrier lotion after slow AHA nights.",
        LRP_TOLERIANE,
      ),
      p(
        "SPF",
        "CeraVe",
        "Hydrating Mineral SPF 30",
        "Mineral morning SPF when post-mark tone is part of the goal.",
        CERAVE_MINERAL,
      ),
      p(
        "SPF alt",
        "EltaMD",
        "UV Clear SPF 46",
        "Lightweight daily SPF after any AHA night.",
        ELTAMD,
      ),
    ],
    relatedGuides: [
      { slug: "how-to-fade-acne-dark-spots", label: "How to fade acne dark spots" },
      { slug: "best-sunscreen-for-dark-spots", label: "Best sunscreen for dark spots" },
      { slug: "best-azelaic-acid-for-beginners", label: "Best azelaic acid for beginners" },
      { slug: "sensitive-skin-routine", label: "Sensitive skin routine" },
    ],
    sources: [
      {
        title: "Postinflammatory hyperpigmentation",
        url: "https://dermnetnz.org/topics/postinflammatory-hyperpigmentation",
        publisher: "DermNet NZ",
      },
      {
        title: "Alpha Hydroxy Acids",
        url: "https://www.fda.gov/cosmetics/cosmetic-ingredients/alpha-hydroxy-acids",
        publisher: "U.S. Food and Drug Administration",
      },
      {
        title: "Chemical peels",
        url: "https://dermnetnz.org/topics/chemical-peels",
        publisher: "DermNet NZ",
      },
      {
        title: "The Ordinary Mandelic Acid 10% + HA — product page",
        url: "https://theordinary.com/en-us/mandelic-acid-10-ha-serum-100422.html",
        publisher: "The Ordinary",
      },
      {
        title: "How to select a sunscreen",
        url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
        publisher: "American Academy of Dermatology",
      },
    ],
  },
  {
    slug: "azelaic-acid",
    name: "Azelaic acid",
    checkerIds: ["azelaic-acid"],
    alsoKnownAs: ["azelaic"],
    summary:
      "A multi-task leave-on used for the appearance of redness, uneven tone, and mild congestion. Often gentler than stacking strong acids and retinoids.",
    benefits: [
      "Supports a calmer, more even-looking complexion",
      "Useful when acne and redness concerns overlap",
      "OTC suspensions are widely available",
    ],
    suits: "Combination, acne-adjacent, or redness-prone skin that wants one versatile leave-on.",
    caution: "Can pill or feel sandy in some suspensions — use a thin layer.",
    howToUse: {
      timing: "Morning and/or night after cleansing; SPF in the morning.",
      strength: "OTC leave-ons often use around 10%; prescription strengths exist — follow your clinician for Rx.",
      tips: "Start once daily. Moisturize after if dry.",
    },
    sideEffects: "Itching, mild burning, or dryness while adjusting.",
    pregnancyNote: PREG_GENERAL + " Azelaic acid is sometimes discussed in pregnancy care — only with your clinician’s OK.",
    faqs: [
      {
        question: "Azelaic vs niacinamide for redness?",
        answer:
          "Different lanes — see [centella vs niacinamide](/guides/centella-vs-niacinamide-for-redness) and azelaic guides for shopping context.",
      },
      {
        question: "Can I use azelaic with vitamin C?",
        answer: "Many people can with care — see [azelaic acid and vitamin C](/guides/azelaic-acid-and-vitamin-c).",
      },
      {
        question: "Why does it feel grainy?",
        answer: "Some suspensions have a sandy texture. A thin layer is enough.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Rosacea or severe acne needs a clinician.",
      },
    ],
    quickPicks: [
      p("Treatment", "The Ordinary", "Azelaic Acid Suspension 10%", "Budget leave-on azelaic.", TO_AZELAIC),
      p("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Light cream after azelaic.", CERAVE_PM),
    ],
    relatedGuides: [
      { slug: "best-azelaic-acid-for-beginners", label: "Best azelaic acid for beginners" },
      { slug: "azelaic-acid-and-vitamin-c", label: "Azelaic acid and vitamin C" },
      { slug: "paulas-choice-azelaic-acid-vs-the-ordinary-azelaic-acid", label: "Paula's Choice vs Ordinary azelaic" },
      { slug: "how-to-calm-irritated-red-skin", label: "How to calm irritated red skin" },
    ],
  },
  {
    slug: "benzoyl-peroxide",
    name: "Benzoyl peroxide",
    checkerIds: ["benzoyl-peroxide"],
    alsoKnownAs: ["BPO", "BP"],
    summary:
      "An acne leave-on or wash ingredient used for inflammatory breakouts. It can bleach fabrics and dry skin — start low and moisturize.",
    benefits: [
      "Targets acne-causing bacteria on the skin’s surface",
      "Useful for inflamed pimples when tolerated",
      "Available in washes and leave-ons",
    ],
    suits: "Acne-prone skin with inflamed bumps — not every congestion type.",
    caution: "Bleaches towels and pillowcases. Combines poorly with some retinoids if layered carelessly.",
    howToUse: {
      timing: "Often evening; some use short-contact washes. Follow label.",
      strength: "Washes and leave-ons vary (often a few percent); more is not always better.",
      tips: "Use white towels. Moisturize. Ask a clinician before stacking with prescription retinoids.",
    },
    sideEffects: "Dryness, peeling, redness, bleaching of fabrics.",
    pregnancyNote: PREG_GENERAL + " Confirm acne actives with your doctor or midwife.",
    faqs: [
      {
        question: "Benzoyl peroxide vs salicylic acid?",
        answer:
          "Different jobs — see [salicylic acid vs benzoyl peroxide](/guides/salicylic-acid-vs-benzoyl-peroxide-for-acne).",
      },
      {
        question: "Can I use it with retinol?",
        answer: "Often on alternating schedules — check our checker and go slow.",
      },
      {
        question: "Will it bleach my sheets?",
        answer: "Yes, it can. Use white linens or apply carefully.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Severe or scarring acne needs a clinician.",
      },
    ],
    quickPicks: [
      p("Wash", "PanOxyl", "Acne Foaming Wash", "BP wash — note fabric bleaching.", PANOXYL),
      p("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Moisture after drying BP nights.", CERAVE_PM),
    ],
    relatedGuides: [
      { slug: "salicylic-acid-vs-benzoyl-peroxide-for-acne", label: "Salicylic acid vs benzoyl peroxide" },
      { slug: "best-benzoyl-peroxide-cleanser-for-beginners", label: "Best benzoyl peroxide cleanser" },
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      { slug: "best-acne-spot-treatment", label: "Best acne spot treatment" },
    ],
  },
  {
    slug: "ceramides",
    name: "Ceramides",
    checkerIds: ["ceramides"],
    alsoKnownAs: ["ceramide NP", "barrier lipids"],
    summary:
      "Lipid ingredients that support the appearance of a healthy skin barrier in moisturizers and creams. Supportive — not an exfoliant.",
    benefits: [
      "Helps skin feel less tight and depleted",
      "Useful after actives or in dry weather",
      "Found in many drugstore barrier creams",
    ],
    suits: "Dry, sensitive, or over-exfoliated skin; fine for most types as moisturizer support.",
    caution: "Rich ceramide creams can feel heavy on very oily faces — choose lotion textures.",
    howToUse: {
      timing: "Morning and night as your moisturizer step; SPF after in the AM.",
      strength: "Leave-on creams list ceramides in the formula — not a single “%” serum story.",
      tips: "Use as the seal over hydrating serums and actives.",
    },
    sideEffects: "Rare. Congestion possible if the cream base is too rich for your pores.",
    pregnancyNote: PREG_GENERAL,
    faqs: [
      {
        question: "Do ceramides heal eczema?",
        answer:
          "They support barrier comfort cosmetically. Medical eczema needs a clinician.",
      },
      {
        question: "Serum or cream?",
        answer: "Most people get ceramides from moisturizer creams and lotions.",
      },
      {
        question: "Can I use ceramides with retinol?",
        answer: "Yes — moisturizers with ceramides are a common buffer.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Cream", "CeraVe", "Moisturizing Cream", "Ceramide tub staple.", CERAVE_CREAM),
      p("Lotion", "CeraVe", "PM Facial Moisturizing Lotion", "Lighter ceramide lotion.", CERAVE_PM),
    ],
    relatedGuides: [
      { slug: "best-ceramide-moisturizer-for-sensitive-skin", label: "Best ceramide moisturizer for sensitive skin" },
      { slug: "skin-barrier-repair-routine", label: "Skin barrier repair routine" },
      { slug: "is-cerave-moisturizing-cream-worth-it", label: "Is CeraVe Moisturizing Cream worth it?" },
      { slug: "dry-skin-routine", label: "Dry skin routine" },
    ],
  },
  {
    slug: "peptides",
    name: "Peptides",
    checkerIds: ["peptides", "copper-peptides"],
    alsoKnownAs: ["signal peptides", "matrixyl", "copper peptides"],
    summary:
      "Short amino-acid chains used in moisturizers and serums for the appearance of firmness. Supportive cosmetic ingredients — not prescription retinoids.",
    benefits: [
      "Often paired with rich creams for dry, mature-feeling skin",
      "Generally easy to layer when formulas are fragrance-light",
      "Copper peptides are a separate, more specific subcategory",
    ],
    suits: "Dry to normal skin wanting a cream-focused anti-aging feel.",
    caution: "Copper peptides may need separation from strong acids/vitamin C for some routines — introduce slowly.",
    howToUse: {
      timing: "Usually morning and/or night in serum or cream form before SPF in the AM.",
      strength: "No single standard % — judge by tolerance and texture.",
      tips: "Treat as moisturizer support, not a retinol replacement.",
    },
    sideEffects: "Uncommon; fragrance or rich bases cause more reactions than peptides alone.",
    pregnancyNote: PREG_GENERAL,
    faqs: [
      {
        question: "Do peptides replace retinol?",
        answer: "No. Different jobs. See [retinol vs bakuchiol](/guides/retinol-vs-bakuchiol) for retinoid alternatives.",
      },
      {
        question: "Are copper peptides the same?",
        answer: "Related family, different formulas — patch-test and keep routines simple.",
      },
      {
        question: "Is Protini a peptide cream?",
        answer: "It is marketed that way — see [is Protini worth it](/guides/is-drunk-elephant-protini-worth-it).",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Cream", "Drunk Elephant", "Protini Polypeptide Cream", "Peptide cream jar option.", PROTINI),
      p("Budget seal", "CeraVe", "Moisturizing Cream", "Ceramide cream when prestige is optional.", CERAVE_CREAM),
    ],
    relatedGuides: [
      { slug: "is-drunk-elephant-protini-worth-it", label: "Is Drunk Elephant Protini worth it?" },
      { slug: "anti-aging-skincare-routine", label: "Anti-aging skincare routine" },
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
    ],
    relatedDupes: [
      { slug: "drunk-elephant-protini-dupe", label: "Drunk Elephant Protini dupe" },
    ],
  },
  {
    slug: "bakuchiol",
    name: "Bakuchiol",
    checkerIds: ["bakuchiol"],
    alsoKnownAs: ["retinol alternative"],
    summary:
      "A plant-derived ingredient used as a gentler overnight option when classic retinol feels too sharp. Still use sunscreen; it is not identical to retinol.",
    benefits: [
      "Overnight texture support with a milder reputation for some users",
      "Option when retinol peels or stings",
      "Layers under moisturizer like other serums",
    ],
    suits: "Sensitive or retinol-intolerant beginners seeking a slower night active.",
    caution: "Not a guaranteed “retinol clone.” Results and feel differ.",
    howToUse: {
      timing: "Night, a few times weekly to start, before moisturizer.",
      strength: "Follow product label; start infrequently.",
      tips: "Keep SPF daily. Do not assume you can skip sun care.",
    },
    sideEffects: "Possible mild irritation — less common than strong retinoids for many, but not zero.",
    pregnancyNote: PREG_GENERAL + " Confirm any “retinol alternative” with your doctor or midwife.",
    faqs: [
      {
        question: "Is bakuchiol safer in pregnancy than retinol?",
        answer:
          "Do not self-prescribe. Ask your doctor or midwife — we do not clear ingredients medically.",
      },
      {
        question: "Can I switch from retinol to bakuchiol?",
        answer: "Yes as a cosmetic swap if retinol is too much — see [retinol vs bakuchiol](/guides/retinol-vs-bakuchiol).",
      },
      {
        question: "Morning or night?",
        answer: "Usually night, with SPF every morning.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Treatment", "Herbivore", "Bakuchiol Retinol Alternative Serum", "Gentler overnight option.", BAKUCHIOL),
      p("Cream", "CeraVe", "Moisturizing Cream", "Seal after night actives.", CERAVE_CREAM),
    ],
    relatedGuides: [
      { slug: "retinol-vs-bakuchiol", label: "Retinol vs bakuchiol" },
      { slug: "retinol-routine-for-beginners", label: "Retinol routine for beginners" },
      { slug: "best-retinol-for-beginners-over-40", label: "Best retinol for beginners over 40" },
      { slug: "sensitive-skin-routine", label: "Sensitive skin routine" },
    ],
  },
  {
    slug: "centella-asiatica",
    name: "Centella asiatica",
    checkerIds: ["centella"],
    alsoKnownAs: ["cica", "madecassoside", "asiaticoside"],
    summary:
      "A soothing botanical used in ampoules and creams for the appearance of calm, comfortable skin. Supportive — not a steroid or prescription.",
    benefits: [
      "Often used when skin feels reactive or depleted",
      "Watery ampoules layer easily under cream",
      "Pairs with simple barrier routines",
    ],
    suits: "Sensitive, dry, or post-irritation skin seeking a calming layer.",
    caution: "Botanical extracts can still irritate some people — patch-test.",
    howToUse: {
      timing: "Morning and/or night on clean skin under moisturizer; SPF in the AM.",
      strength: "Formulas vary widely — judge by comfort, not marketing “%”.",
      tips: "Keep the rest of the routine boring while testing.",
    },
    sideEffects: "Occasional sensitivity to plant extracts.",
    pregnancyNote: PREG_GENERAL,
    faqs: [
      {
        question: "Will centella cure rosacea?",
        answer: "No. Cosmetic soothing is not a medical protocol.",
      },
      {
        question: "Centella vs niacinamide?",
        answer: "See [centella vs niacinamide for redness](/guides/centella-vs-niacinamide-for-redness).",
      },
      {
        question: "Is SKIN1004 worth trying?",
        answer: "See [is SKIN1004 Centella Ampoule worth it](/guides/is-skin1004-centella-ampoule-worth-it).",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Ampoule", "SKIN1004", "Madagascar Centella Ampoule", "Budget watery centella layer.", CENTELLA),
      p("Cream", "La Roche-Posay", "Toleriane Double Repair", "Barrier lotion partner.", amazonUrl("B01N9SPQHQ")),
    ],
    relatedGuides: [
      { slug: "centella-vs-niacinamide-for-redness", label: "Centella vs niacinamide for redness" },
      { slug: "is-skin1004-centella-ampoule-worth-it", label: "Is SKIN1004 Centella Ampoule worth it?" },
      { slug: "how-to-calm-irritated-red-skin", label: "How to calm irritated red skin" },
      { slug: "sensitive-skin-routine", label: "Sensitive skin routine" },
    ],
  },
  {
    slug: "snail-mucin",
    name: "Snail mucin",
    checkerIds: ["snail-mucin"],
    alsoKnownAs: ["snail secretion filtrate"],
    summary:
      "A hydrating essence ingredient popular in K-beauty for slip and moisture feel. Supportive — not an acne treatment or retinoid.",
    benefits: [
      "Helps dry or dehydrated skin feel more comfortable under cream",
      "Essence texture layers before serums or moisturizers",
      "Budget options are widely available",
    ],
    suits: "Dry or dehydrated skin that likes essence textures.",
    caution: "Avoid if you prefer not to use animal-derived ingredients; patch-test if new to ferments.",
    howToUse: {
      timing: "Morning and/or night on clean skin before cream; SPF in the AM.",
      strength: "Essences are mostly watery — use a thin layer.",
      tips: "Warm between fingers if the texture feels stringy.",
    },
    sideEffects: "Uncommon irritation; discontinue if you react.",
    pregnancyNote: PREG_GENERAL,
    faqs: [
      {
        question: "Is snail mucin vegan?",
        answer: "No — it is animal-derived. Choose HA or plant gels instead if that matters to you.",
      },
      {
        question: "Does it clear acne?",
        answer: "Treat it as hydration, not acne therapy.",
      },
      {
        question: "Is COSRX Snail 96 worth it?",
        answer: "See [is COSRX Snail Mucin worth it](/guides/is-cosrx-snail-mucin-worth-it).",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Essence", "COSRX", "Advanced Snail 96 Mucin Power Essence", "Slippery hydrating essence.", COSRX_SNAIL),
      p("Alt", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Plant-free hydrator alternative.", TO_HA),
    ],
    relatedGuides: [
      { slug: "is-cosrx-snail-mucin-worth-it", label: "Is COSRX Snail Mucin worth it?" },
      { slug: "how-to-use-hyaluronic-acid-on-dry-skin", label: "How to use hyaluronic acid on dry skin" },
      { slug: "dry-skin-routine", label: "Dry skin routine" },
    ],
  },
  {
    slug: "squalane",
    name: "Squalane",
    checkerIds: ["squalane"],
    alsoKnownAs: ["plant squalane", "hydrogenated squalene"],
    summary:
      "A lightweight oil-like emollient used to soften and seal. Supportive moisturizer step — not an active treatment.",
    benefits: [
      "Helps dry patches feel less rough",
      "Simple last step or cleanser ingredient",
      "Usually fragrance-light in single-ingredient bottles",
    ],
    suits: "Dry or normal skin; oily skin may prefer gel creams instead.",
    caution: "Any oil-like step can contribute to congestion for some — patch-test if acne-prone.",
    howToUse: {
      timing: "Night (or AM under SPF) as a final moisturizing step, or in cleanser form.",
      strength: "100% squalane oils are common; use 2–3 drops.",
      tips: "Press into damp skin after cream if cheeks are very dry.",
    },
    sideEffects: "Possible congestion on acne-prone faces.",
    pregnancyNote: PREG_GENERAL,
    faqs: [
      {
        question: "Squalane vs squalene?",
        answer: "Squalane is the stabilized form commonly used in skincare bottles.",
      },
      {
        question: "Can oily skin use it?",
        answer: "Some can in tiny amounts; many prefer gel moisturizers instead.",
      },
      {
        question: "Face and lips?",
        answer: "Often used on both dry patches and lips as a simple seal.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Oil", "The Ordinary", "100% Plant-Derived Squalane", "Simple emollient seal.", TO_SQUALANE),
      p("Cream", "CeraVe", "Moisturizing Cream", "Ceramide cream alternative seal.", CERAVE_CREAM),
    ],
    relatedGuides: [
      { slug: "dry-skin-routine", label: "Dry skin routine" },
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
      { slug: "is-laneige-lip-sleeping-mask-worth-it", label: "Is Laneige Lip Sleeping Mask worth it?" },
    ],
  },
  {
    slug: "tranexamic-acid",
    name: "Tranexamic acid",
    checkerIds: ["tranexamic-acid"],
    alsoKnownAs: ["TXA"],
    summary:
      "A brightening-leaning leave-on ingredient used for the appearance of dark spots and uneven tone. Patience and SPF matter more than stacking many pigment serums.",
    benefits: [
      "Supports more even-looking tone with consistent use",
      "Often paired with sunscreen habits",
      "OTC serums are widely discussed for dark marks",
    ],
    suits: "Skin focused on post-breakout marks or dull uneven tone.",
    caution: "Not a bleach. Melasma and medical pigment conditions need a clinician.",
    howToUse: {
      timing: "Usually night or twice daily per label; SPF every morning.",
      strength: "Follow product directions — more bottles are not faster.",
      tips: "Pick one pigment serum first. Photograph progress monthly.",
    },
    sideEffects: "Mild irritation possible; stop if you react.",
    pregnancyNote: PREG_GENERAL + " Ask your clinician before pigment actives in pregnancy.",
    faqs: [
      {
        question: "Tranexamic vs alpha arbutin?",
        answer: "See [tranexamic acid vs alpha arbutin](/guides/tranexamic-acid-vs-alpha-arbutin).",
      },
      {
        question: "How long for dark spots?",
        answer: "Often many weeks with daily SPF — not overnight.",
      },
      {
        question: "Can I use it with vitamin C?",
        answer: "Many routines do with care — introduce one at a time.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Serum", "The Ordinary", "Alpha Arbutin 2% + HA", "Budget brightening neighbor when TXA shelf is empty.", TO_ARBUTIN),
      p("SPF", "EltaMD", "UV Clear SPF 46", "Daily SPF for pigment goals.", ELTAMD),
    ],
    relatedGuides: [
      { slug: "tranexamic-acid-vs-alpha-arbutin", label: "Tranexamic acid vs alpha arbutin" },
      { slug: "how-to-fade-acne-dark-spots", label: "How to fade acne dark spots" },
      { slug: "best-serum-for-dark-spots", label: "Best serum for dark spots" },
      { slug: "dark-spots-routine", label: "Dark spots routine" },
    ],
  },
  {
    slug: "alpha-arbutin",
    name: "Alpha arbutin",
    checkerIds: ["alpha-arbutin"],
    alsoKnownAs: ["arbutin"],
    summary:
      "A brightening serum ingredient used for the appearance of dark spots. Works slowly with daily sunscreen — not a spot erase in one week.",
    benefits: [
      "Budget-friendly tone support",
      "Layers as a thin serum under cream",
      "Common in beginner dark-spot routines",
    ],
    suits: "Uneven tone concerns on otherwise calm skin.",
    caution: "Skip if you expect instant bleaching. SPF is mandatory for progress.",
    howToUse: {
      timing: "Morning and/or night per label; SPF every morning.",
      strength: "Serums often use about 1–2% alpha arbutin.",
      tips: "One brightening serum at a time beats stacking five.",
    },
    sideEffects: "Mild irritation possible.",
    pregnancyNote: PREG_GENERAL + " Confirm pigment serums with your clinician in pregnancy.",
    faqs: [
      {
        question: "Alpha arbutin vs tranexamic acid?",
        answer: "See [tranexamic vs alpha arbutin](/guides/tranexamic-acid-vs-alpha-arbutin).",
      },
      {
        question: "Can I use it with niacinamide?",
        answer: "Often yes once each is tolerated.",
      },
      {
        question: "How long to see changes?",
        answer: "Think weeks to months with SPF — photograph monthly.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Serum", "The Ordinary", "Alpha Arbutin 2% + HA", "Budget dark-spot serum.", TO_ARBUTIN),
      p("SPF", "EltaMD", "UV Clear SPF 46", "SPF for pigment-focused routines.", ELTAMD),
    ],
    relatedGuides: [
      { slug: "tranexamic-acid-vs-alpha-arbutin", label: "Tranexamic acid vs alpha arbutin" },
      { slug: "best-serum-for-dark-spots", label: "Best serum for dark spots" },
      { slug: "how-to-fade-acne-dark-spots", label: "How to fade acne dark spots" },
      { slug: "dark-spots-routine", label: "Dark spots routine" },
    ],
  },
  {
    slug: "zinc-oxide",
    name: "Zinc oxide",
    checkerIds: ["spf", "zinc"],
    alsoKnownAs: ["mineral sunscreen filter", "zinc PCA (related topical zinc)"],
    summary:
      "A mineral UV filter used in sunscreens to help protect skin from UV. Separate from leave-on zinc PCA serums — this page focuses on sunscreen use, with checker links covering both SPF and zinc supportive actives.",
    benefits: [
      "Broad mineral filter option for daytime SPF",
      "Often preferred when chemical filters sting",
      "Key part of many sensitive-skin sunscreens",
    ],
    suits: "Sensitive or sting-prone skin needing daily facial SPF.",
    caution: "White cast can bother deeper skin tones — tinted mineral formulas help some people.",
    howToUse: {
      timing: "Every morning as the last skincare step; reapply outdoors as needed.",
      strength: "Look for broad-spectrum SPF 30+ on the label.",
      tips: "Apply enough — a thin swipe under-protects. Makeup goes after.",
    },
    sideEffects: "White cast, pilling under makeup, or congestion from rich bases — switch textures if needed.",
    pregnancyNote: PREG_GENERAL + " Many people use mineral SPF in pregnancy — confirm your product with your clinician if unsure.",
    faqs: [
      {
        question: "Zinc oxide vs chemical filters?",
        answer: "See [mineral vs chemical sunscreen for sensitive skin](/guides/mineral-vs-chemical-sunscreen-for-sensitive-skin).",
      },
      {
        question: "Is Unseen a zinc sunscreen?",
        answer: "Unseen is a clear chemical-filter SPF — see [is Supergoop Unseen worth it](/guides/is-supergoop-unseen-sunscreen-worth-it).",
      },
      {
        question: "Can I use zinc serum and zinc SPF?",
        answer: "Different jobs — serum zinc PCA vs sunscreen filters. Keep routines simple.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("SPF", "CeraVe", "Hydrating Mineral SPF 30", "Accessible mineral facial SPF.", CERAVE_MINERAL),
      p("SPF alt", "EltaMD", "UV Physical SPF 41", "Mineral-forward facial SPF.", ELTAMD_PHYSICAL),
      p("Clear alt", "Supergoop!", "Unseen Sunscreen SPF 50", "Non-mineral clear SPF option.", UNSEEN),
    ],
    relatedGuides: [
      { slug: "mineral-vs-chemical-sunscreen-for-sensitive-skin", label: "Mineral vs chemical sunscreen" },
      { slug: "best-sunscreen-for-oily-skin", label: "Best sunscreen for oily skin" },
      { slug: "best-sunscreen-for-acne-prone-skin", label: "Best sunscreen for acne-prone skin" },
      { slug: "is-supergoop-unseen-sunscreen-worth-it", label: "Is Supergoop Unseen worth it?" },
    ],
  },
  {
    slug: "panthenol",
    name: "Panthenol",
    checkerIds: ["panthenol"],
    alsoKnownAs: ["vitamin B5", "dexpanthenol"],
    summary:
      "A hydrating, comfort-focused ingredient (pro-vitamin B5) used in moisturizers and serums. Supportive — not an exfoliant.",
    benefits: [
      "Helps skin feel less tight and dry",
      "Common in barrier and after-sun-style formulas",
      "Easy to layer in simple routines",
    ],
    suits: "Dry, sensitive, or freshly stripped skin.",
    caution: "Fragrance or other formula mates cause more reactions than panthenol alone.",
    howToUse: {
      timing: "In moisturizer or serum, morning and night; SPF in the AM.",
      strength: "Usually a supporting ingredient in creams — follow the product.",
      tips: "Use as part of a short barrier routine when irritated.",
    },
    sideEffects: "Rare.",
    pregnancyNote: PREG_GENERAL,
    faqs: [
      {
        question: "Is panthenol the same as vitamin B5?",
        answer: "Panthenol is the alcohol form commonly used topically as pro-vitamin B5.",
      },
      {
        question: "Can I use it with acids?",
        answer: "Yes as a soothing moisturizer partner when you are not over-exfoliating.",
      },
      {
        question: "Serum or cream?",
        answer: "Either — many people get it from moisturizer.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Serum", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "HA plus panthenol-style B5 support.", TO_HA),
      p("Cream", "CeraVe", "Moisturizing Cream", "Barrier cream for dry days.", CERAVE_CREAM),
    ],
    relatedGuides: [
      { slug: "skin-barrier-repair-routine", label: "Skin barrier repair routine" },
      { slug: "dry-skin-routine", label: "Dry skin routine" },
      { slug: "how-to-calm-irritated-red-skin", label: "How to calm irritated red skin" },
    ],
  },
  {
    slug: "urea",
    name: "Urea",
    checkerIds: ["urea"],
    alsoKnownAs: ["carbamide"],
    summary:
      "A humectant used at lower levels for hydration and at higher levels for very rough, dry areas. Strength matters — face vs body formulas differ.",
    benefits: [
      "Helps very dry skin hold water",
      "Higher strengths are used on rough body areas (elbows, feet)",
      "Lower strengths appear in some facial moisturizers",
    ],
    suits: "Dry body skin and carefully chosen facial formulas for dryness.",
    caution: "Higher % can sting broken skin. Do not DIY high-strength peels on the face.",
    howToUse: {
      timing: "As directed on the product — often on damp skin, then seal.",
      strength: "Low single-digit % for everyday moisture; higher % is typically body care.",
      tips: "Keep facial use gentle. Patch-test higher strengths.",
    },
    sideEffects: "Stinging on cracked or freshly shaved skin.",
    pregnancyNote: PREG_GENERAL,
    faqs: [
      {
        question: "Can I put foot cream urea on my face?",
        answer: "Usually no — body strengths can be too aggressive for facial skin.",
      },
      {
        question: "Is urea an exfoliant?",
        answer: "At higher levels it can soften rough build-up; treat strong formulas with respect.",
      },
      {
        question: "Does it help eczema?",
        answer: "Comfort only — medical eczema needs a clinician.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Cream", "CeraVe", "Moisturizing Cream", "Daily ceramide cream for dry skin.", CERAVE_CREAM),
      p("Lotion", "CeraVe", "PM Facial Moisturizing Lotion", "Lighter face lotion option.", CERAVE_PM),
    ],
    relatedGuides: [
      { slug: "dry-skin-routine", label: "Dry skin routine" },
      { slug: "winter-skincare-routine-for-dry-skin", label: "Winter dry skin routine" },
      { slug: "skin-barrier-repair-routine", label: "Barrier repair routine" },
    ],
  },
  {
    slug: "adapalene",
    name: "Adapalene",
    checkerIds: ["adapalene"],
    alsoKnownAs: ["Differin", "OTC retinoid"],
    summary:
      "An over-the-counter retinoid used mainly for acne. Start slow, moisturize, and wear SPF — same family caution as other retinoids.",
    benefits: [
      "OTC retinoid option for breakout-prone skin",
      "Used a few nights weekly while building tolerance",
      "Pairs with simple moisturizers and sunscreen",
    ],
    suits: "Acne-prone skin ready for a retinoid — not a casual brightening serum.",
    caution: "Dryness and purging-like bumps can happen. Do not stack with strong acids immediately.",
    howToUse: {
      timing: "Night, a few times weekly to start, on clean dry skin; moisturizer after; SPF every morning.",
      strength: "OTC gels often use 0.1% adapalene — follow the label.",
      tips: "Short contact or buffering helps some beginners. Avoid eyes and lips.",
    },
    sideEffects: "Dryness, redness, peeling, temporary breakouts in usual zones.",
    pregnancyNote: PREG_RETINOID,
    faqs: [
      {
        question: "Adapalene vs retinol?",
        answer: "Both are retinoids; adapalene is often chosen specifically for acne. Tolerance still varies.",
      },
      {
        question: "Can I use adapalene with benzoyl peroxide?",
        answer: "Sometimes in a planned routine — go slow and check our ingredient checker.",
      },
      {
        question: "How long until acne improves?",
        answer: "Often many weeks. Consistency beats nightly overuse.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Severe acne needs a clinician.",
      },
    ],
    quickPicks: [
      p("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Buffer dryness on retinoid nights.", CERAVE_PM),
      p("SPF", "EltaMD", "UV Clear SPF 46", "Daily SPF with retinoids.", ELTAMD),
    ],
    relatedGuides: [
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      { slug: "retinol-routine-for-beginners", label: "Retinol routine for beginners" },
      { slug: "purging-vs-breakout", label: "Purging vs breakout" },
      { slug: "best-moisturizer-for-acne-prone-skin", label: "Best moisturizer for acne-prone skin" },
    ],
  },
  {
    slug: "kojic-acid",
    name: "Kojic acid",
    checkerIds: ["kojic-acid"],
    alsoKnownAs: ["kojic"],
    summary:
      "A brightening ingredient used for the appearance of dark spots. Stability and irritation vary by formula — pair with SPF and patience.",
    benefits: [
      "Tone-evening support in some serums and creams",
      "Often combined with other brighteners in products",
      "Requires sunscreen for meaningful progress",
    ],
    suits: "Uneven tone concerns on otherwise tolerant skin.",
    caution: "Can irritate. Discoloration of the product or fabric can happen with some formulas.",
    howToUse: {
      timing: "Per label, often night; SPF every morning.",
      strength: "Follow the product — stacking many brighteners increases irritation risk.",
      tips: "Patch-test. One pigment project at a time.",
    },
    sideEffects: "Redness, itch, or sensitization for some users.",
    pregnancyNote: PREG_GENERAL + " Ask your clinician before brightening actives in pregnancy.",
    faqs: [
      {
        question: "Kojic vs alpha arbutin?",
        answer: "Different brightening lanes — start with one and add SPF.",
      },
      {
        question: "Can it lighten skin overall?",
        answer: "Use it for uneven spots with realistic timelines — not as a bleach.",
      },
      {
        question: "Why is sunscreen required?",
        answer: "UV undoes dark-spot progress and can worsen marks.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Serum", "The Ordinary", "Alpha Arbutin 2% + HA", "Budget brightening alternative path.", TO_ARBUTIN),
      p("SPF", "EltaMD", "UV Clear SPF 46", "Daily SPF for tone goals.", ELTAMD),
    ],
    relatedGuides: [
      { slug: "best-serum-for-dark-spots", label: "Best serum for dark spots" },
      { slug: "how-to-fade-acne-dark-spots", label: "How to fade acne dark spots" },
      { slug: "dark-spots-routine", label: "Dark spots routine" },
      { slug: "best-sunscreen-for-dark-spots", label: "Best sunscreen for dark spots" },
    ],
  },
  {
    slug: "allantoin",
    name: "Allantoin",
    checkerIds: ["allantoin"],
    alsoKnownAs: [],
    summary:
      "A soothing, skin-comfort ingredient used in creams and lotions. Supportive — helps formulas feel gentler, not a dramatic active.",
    benefits: [
      "Common in sensitive-skin moisturizers",
      "Supports comfortable feel on dry or stressed skin",
      "Easy alongside short routines",
    ],
    suits: "Sensitive or dry skin using simple moisturizers.",
    caution: "Reactions are more often from fragrance or other formula mates.",
    howToUse: {
      timing: "In moisturizer morning and night; SPF in the AM.",
      strength: "Usually a low supporting %, not a hero serum percentage story.",
      tips: "Choose fragrance-light creams when reactive.",
    },
    sideEffects: "Rare.",
    pregnancyNote: PREG_GENERAL,
    faqs: [
      {
        question: "Is allantoin an exfoliant?",
        answer: "No — it is used for comfort and conditioning in leave-ons.",
      },
      {
        question: "Can I use it with retinol?",
        answer: "Yes as part of a buffering moisturizer for many people.",
      },
      {
        question: "Do I need an allantoin serum?",
        answer: "Usually a good moisturizer is enough.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Cream", "CeraVe", "Moisturizing Cream", "Simple barrier cream direction.", CERAVE_CREAM),
      p("Cleanser", "Vanicream", "Gentle Facial Cleanser", "Gentle wash for reactive phases.", amazonUrl("B00QY1XZ4W")),
    ],
    relatedGuides: [
      { slug: "sensitive-skin-routine", label: "Sensitive skin routine" },
      { slug: "fragrance-free-skincare-routine-for-sensitive-skin", label: "Fragrance-free sensitive routine" },
      { slug: "skin-barrier-repair-routine", label: "Barrier repair routine" },
    ],
  },
  {
    slug: "retinal",
    name: "Retinal",
    checkerIds: ["retinal"],
    alsoKnownAs: ["retinaldehyde"],
    summary:
      "A stronger OTC retinoid than many retinol beginner strengths. Use at night, start slow, moisturize, and wear SPF every morning.",
    benefits: [
      "Overnight texture support for experienced retinoid users",
      "Often positioned between retinol and prescription tretinoin in strength conversations",
      "Still needs the same sunscreen discipline",
    ],
    suits: "People who already tolerate retinol and want a step up — not day-one beginners.",
    caution: "Easier to irritate than low-strength retinol. Do not stack with acids immediately.",
    howToUse: {
      timing: "Night only, 1–3 nights weekly to start; SPF every morning.",
      strength: "Follow the bottle; less frequent beats higher ambition.",
      tips: "Buffer with moisturizer. Keep AHA/BHA on other nights.",
    },
    sideEffects: "Peeling, redness, dryness, temporary bumps.",
    pregnancyNote: PREG_RETINOID,
    faqs: [
      {
        question: "Retinal vs retinol?",
        answer: "Retinal is generally considered more potent; start slower if upgrading.",
      },
      {
        question: "Can beginners use retinal first?",
        answer: "Most should start with low-strength retinol or adapalene guidance instead.",
      },
      {
        question: "Do I need prescription tretinoin instead?",
        answer: "That is a clinician decision — not something a glossary can prescribe.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
    quickPicks: [
      p("Moisturizer", "CeraVe", "Moisturizing Cream", "Buffer on retinal nights.", CERAVE_CREAM),
      p("SPF", "EltaMD", "UV Clear SPF 46", "Non-negotiable morning SPF.", ELTAMD),
      p("Gentler alt", "The Ordinary", "Retinol 0.2% in Squalane", "Lower OTC retinoid start.", TO_RETINOL),
    ],
    relatedGuides: [
      { slug: "retinol-routine-for-beginners", label: "Retinol routine for beginners" },
      { slug: "best-retinol-for-beginners", label: "Best retinol for beginners" },
      { slug: "why-is-my-skin-peeling-after-retinol", label: "Peeling after retinol" },
      { slug: "anti-aging-skincare-routine", label: "Anti-aging skincare routine" },
    ],
  },
];

const bySlug = new Map(ingredientGlossary.map((e) => [e.slug, e]));

/** checker ingredient id → glossary slug (first wins if multiple). */
const checkerToGlossary = new Map<string, string>();
for (const entry of ingredientGlossary) {
  for (const id of entry.checkerIds) {
    if (!checkerToGlossary.has(id)) checkerToGlossary.set(id, entry.slug);
  }
}

export function getIngredientGlossary(slug: string): IngredientGlossaryEntry | undefined {
  return bySlug.get(slug);
}

export function getAllIngredientGlossary(): IngredientGlossaryEntry[] {
  return ingredientGlossary;
}

export function glossarySlugForCheckerId(checkerId: string): string | undefined {
  return checkerToGlossary.get(checkerId);
}

export function glossaryPath(slug: string): string {
  return `/ingredients/${slug}`;
}

export const INGREDIENT_GLOSSARY_DISCLOSURE =
  "Affiliate disclosure: product links may earn us a commission through Amazon Associates (tag glowguidelove-20), Paula's Choice (CJ), Glow Recipe (Awin), and Supergoop or Dermstore (Rakuten). The price you pay stays the same.";
