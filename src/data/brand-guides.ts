import type { Guide, GuideShopProduct } from "@/data/guides";
import {
  amazonCaUrl,
  amazonUrl,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const TO_NIAC = amazonUrl("B01MDTVZTZ");
const TO_NIAC_CA = amazonCaUrl("B01MDTVZTZ");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_HA_CA = amazonCaUrl("B01MYEZPC8");
const TO_AZE = amazonUrl("B06WD5J8KY");
const TO_BHA = amazonUrl("B09NGJ1PRP");
const TO_ARB = amazonUrl("B06XCZFCFZ");
const TO_NMF = amazonUrl("B07N74F8NP");
const TO_SQUALANE_CLEANSER = amazonUrl("B07PSKR85S");
const TO_SQUALANE_OIL = amazonUrl("B0719WNNK4");
const TO_ASCORBYL_GLUC = amazonUrl("B074NNVLCM");
const TO_GLYCOLIC = amazonUrl("B071914GGL");
const TO_RET_02 = amazonUrl("B077DWJ4H5");

const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_FOAMING = amazonUrl("B00NQ3463K");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_CREAM_CA = amazonCaUrl("B087GNBPXT");
const CERAVE_PM = amazonUrl("B00365DABC");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const CERAVE_VITC = amazonUrl("B07PNCCLD2");
const CERAVE_RET = amazonUrl("B09NM9TFF2");
const CERAVE_RET_CA = amazonCaUrl("B09NM9TFF2");

const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const LRP_EFFACLAR = amazonUrl("B002P3L99G");
const LRP_ANTH_MIN = amazonUrl("B007U54P36");
const LRP_CICAPLAST = amazonUrl("B0060OUV5Y");
const LRP_ANTHELIOS = amazonUrl("B0CM4JVK6H");
const LRP_TOLERIANE_CLEANSER = amazonUrl("B01N7T7JKJ");

const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const PC_BHA_AMZ = amazonUrl("B00949CTQQ");
const PC_CLEAR_CLEANSER = amazonUrl("B06ZYNQZKF");
const PC_CLEAR_MOIST = amazonUrl("B07HZWXGJ7");
const PC_AZE = amazonUrl("B00V4PNAI4");
const PC_AZE_CJ = cjPaulasChoiceUrl("/10pct-azelaic-acid-booster/775.html");
const PC_C15 = cjPaulasChoiceUrl("/c15-brightening-super-booster/808.html");

const COSRX_SNAIL = amazonUrl("B00PBX3L7K");
const COSRX_LOWPH = amazonUrl("B016NRXO06");

const INKEY_NIAC = amazonUrl("B09N9Z7NBS");
const INKEY_VITC = dermstoreSearchLink("The Inkey List Vitamin C");
const INKEY_HA = dermstoreSearchLink("The Inkey List Hyaluronic Acid Serum");
const INKEY_RET = dermstoreSearchLink("The Inkey List Retinol Eye Cream");

const VANICREAM = amazonUrl("B00QY1XZ4W");
const HYDRO_BOOST = amazonUrl("B00NR1YQHM");
const ELTAMD = amazonUrl("B002MSN3QQ");
const PANOXYL = amazonUrl("B081KL2QYJ");

const SUPERGOOP_UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const SUPERGOOP_GLOWSCREEN = rakutenSupergoopUrl("/products/glowscreen-spf-40");
const SUPERGOOP_MATTE = rakutenSupergoopUrl(
  "/products/smooth-and-poreless-mattescreen",
);
const SUPERGOOP_PROTECTINT = rakutenSupergoopUrl(
  "/products/protectint-skin-tint-spf-50",
);
const SUPERGOOP_PLAY = rakutenSupergoopUrl("/products/everyday-sunscreen");

const DISCLOSURE =
  "Affiliate disclosure: product links may earn us a commission through Amazon Associates (US tag glowguidelove-20; CA tag glowguidelo0a-20 where linked), Paula's Choice (CJ), Supergoop (Rakuten), and Dermstore (Rakuten). The price you pay stays the same. Affiliate links do not change our picks — see [how we pick](/how-we-pick). Check the retailer for live prices and availability.";

function pick(
  category: string,
  brand: string,
  name: string,
  reason: string,
  affiliateUrl: string,
): GuideShopProduct {
  return { category, brand, name, reason, affiliateUrl };
}

function shopLine(label: string, url: string, ca?: string): string {
  if (ca) return `${label} ([Amazon](${url}); [Amazon.ca](${ca}))`;
  return `${label} ([Amazon](${url}))`;
}

function shopSupergoop(label: string, url: string): string {
  return `${label} ([shop on Supergoop](${url}))`;
}

/** Brand best-products guides + drugstore sensitive overview. */
export const brandGuides: Guide[] = [
  {
    slug: "best-the-ordinary-products-for-acne",
    title: "Best The Ordinary products for acne",
    description:
      "A short The Ordinary shortlist for clogged pores and breakouts: cleanser partners, BHA, niacinamide, azelaic acid, and what to skip while skin is angry.",
    eyebrow: "Brand guide",
    intro: `The Ordinary is useful for acne-prone skin when you keep the stack short. Start with one leave-on treatment, a simple moisturizer, and SPF — then use the [ingredient checker](/tools/ingredient-checker) before you combine acids and retinoids. Take the [skin quiz](/quiz) if you want a full matched routine.`,
    quickPicks: [
      pick("Treatment", "The Ordinary", "Salicylic Acid 2% Anhydrous Solution", "Leave-on BHA texture for clogged pores.", TO_BHA),
      pick("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Oil-look support at a refill price.", TO_NIAC),
      pick("Treatment", "The Ordinary", "Azelaic Acid Suspension 10%", "Texture + mark support when BP feels harsh.", TO_AZE),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "Plain seal so treatments do not strip.", TO_NMF),
    ],
    sections: [
      {
        heading: "Editor's picks for breakouts",
        paragraphs: [
          `${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)}. Oil-like leave-on for blackheads and congestion. Patch test; start a few nights a week.`,
          `${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)}. Morning or night oil-look support. Do not stack with strong acids the same night while you are learning tolerance.`,
          `${shopLine("The Ordinary Azelaic Acid Suspension 10%", TO_AZE)}. Thick texture; useful when marks and bumps overlap. Some faces sting — stop if burning lasts.`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)}. Fragrance-free cream so BHA nights do not leave you tight.`,
        ],
      },
      {
        heading: "How to use them without overdoing it",
        paragraphs: [
          "Pick one treatment lane at a time: BHA nights or azelaic nights, not both plus a retinoid in week one.",
          "Pair with a gentle cleanser you already tolerate — CeraVe Foaming is a common drugstore partner ([Amazon](" +
            CERAVE_FOAMING +
            ")).",
          "Build order in the [routine builder](/tools/routine-builder). Morning SPF still matters on treatment days.",
          "See [Paula's Choice BHA vs The Ordinary salicylic acid](/guides/paulas-choice-bha-vs-ordinary-salicylic-acid) if you want a watery BHA instead.",
        ],
      },
      {
        heading: "What to skip for now",
        paragraphs: [
          "Do not add glycolic peels, strong retinoids, and BHA in the same week if your barrier already stings.",
          "Heavy oils and rich cream layers can sit over active breakouts — keep moisture light until skin calms.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Oil-aware acne path that pairs with a short Ordinary stack.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-anti-aging",
        label: "Best The Ordinary products for anti-aging",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-la-roche-posay-products-for-acne",
        label: "Best La Roche-Posay products for acne",
      },
      {
        slug: "paulas-choice-bha-vs-ordinary-salicylic-acid",
        label: "Paula's Choice BHA vs The Ordinary salicylic acid",
      },
      {
        slug: "is-the-ordinary-niacinamide-worth-it",
        label: "Is The Ordinary Niacinamide worth it?",
      },
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      { slug: "canadian-skincare-brands", label: "Canadian skincare brands" },
      { slug: "skincare-routine-under-50", label: "Skincare routine under $50" },
      { slug: "body-and-back-acne-routine", label: "Body and back acne routine" },
    ],
    faqs: [
      {
        question: "Can I use Ordinary niacinamide with BHA?",
        answer:
          "Many people do on alternate times of day. If you are new to either, separate them until your barrier feels steady.",
      },
      {
        question: "Is azelaic acid an acne cure?",
        answer:
          "It is a helpful leave-on for the look of marks and bumps for some people. Persistent cystic acne still belongs with a clinician.",
      },
      {
        question: "Do I need every Ordinary bottle for acne?",
        answer:
          "No. One treatment, moisturizer, cleanser, and SPF beat a crowded shelf.",
      },
    ],
  },
  {
    slug: "best-the-ordinary-products-for-beginners",
    title: "Best The Ordinary products for beginners",
    description:
      "A calm starter set from The Ordinary: hydration, niacinamide, a gentle cream, and optional low-strength retinol — without stacking five acids on day one.",
    eyebrow: "Brand guide",
    intro: `Beginners do well with The Ordinary when the list stays short. Build cleanser → optional serum → moisturizer → SPF, then add one active. Use the [routine builder](/tools/routine-builder) for order and the [quiz](/quiz) for a full match.`,
    quickPicks: [
      pick("Hydrator", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Damp-skin hydration under cream.", TO_HA),
      pick("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Simple first active for oil and look of pores.", TO_NIAC),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "Plain daily cream.", TO_NMF),
      pick("Optional", "The Ordinary", "Retinol 0.2% in Squalane", "Low-strength night option after basics settle.", TO_RET_02),
    ],
    sections: [
      {
        heading: "Starter picks",
        paragraphs: [
          `${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)}. Apply on damp skin, then cream.`,
          `${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)}. A common first leave-on if oil or uneven tone is the concern.`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)}. Fragrance-free seal for morning and night.`,
          `${shopLine("The Ordinary 100% Plant-Derived Squalane", TO_SQUALANE_OIL)}. Optional last step when cheeks feel tight — not required for oily faces.`,
          `${shopLine("The Ordinary Retinol 0.2% in Squalane", TO_RET_02)}. Only after moisturizer and SPF habits are steady; a few nights a week to start.`,
        ],
      },
      {
        heading: "Beginner rules",
        paragraphs: [
          "Introduce one new product every one to two weeks.",
          "Check conflicts in the [ingredient checker](/tools/ingredient-checker) before mixing acids and retinoids.",
          "See [is The Ordinary Niacinamide worth it](/guides/is-the-ordinary-niacinamide-worth-it) for a honest single-bottle take.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "Balanced starter path",
        blurb: "Simple AM/PM shape for new shelves.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-anti-aging",
        label: "Best The Ordinary products for anti-aging",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "is-the-ordinary-niacinamide-worth-it",
        label: "Is The Ordinary Niacinamide worth it?",
      },
      {
        slug: "minimalist-3-step-skincare-routine",
        label: "Minimalist 3-step skincare routine",
      },
    ],
    faqs: [
      {
        question: "Should beginners buy The Ordinary set kits?",
        answer:
          "Only if you will use each bottle. A hydrator, moisturizer, and one active is enough to start.",
      },
      {
        question: "Is 10% niacinamide too strong for beginners?",
        answer:
          "Many tolerate it, but start every other day if you flush easily. Buffer with moisturizer if needed.",
      },
    ],
  },
  {
    slug: "best-the-ordinary-products-for-hyperpigmentation",
    title: "Best The Ordinary products for hyperpigmentation",
    description:
      "The Ordinary options people use for the look of dark spots: alpha arbutin, azelaic acid, a vitamin C mix, and the SPF habits that actually matter.",
    eyebrow: "Brand guide",
    intro: `Hyperpigmentation routines fail when SPF is optional. Use one brightening serum, a calm moisturizer, and daily sunscreen. Cross-check actives with the [ingredient checker](/tools/ingredient-checker), and take the [quiz](/quiz) for a full plan.`,
    quickPicks: [
      pick("Serum", "The Ordinary", "Alpha Arbutin 2% + HA", "Simple watery tone-focused serum.", TO_ARB),
      pick("Treatment", "The Ordinary", "Azelaic Acid Suspension 10%", "When marks and bumps overlap.", TO_AZE),
      pick("Serum", "The Ordinary", "Ascorbyl Glucoside Solution 12%", "Stable budget vitamin C derivative for the look of uneven tone.", TO_ASCORBYL_GLUC),
      pick("Optional", "The Ordinary", "Glycolic Acid 7% Toning Solution", "Night exfoliant only after barrier is steady.", TO_GLYCOLIC),
    ],
    sections: [
      {
        heading: "Tone-focused picks",
        paragraphs: [
          `${shopLine("The Ordinary Alpha Arbutin 2% + HA", TO_ARB)}. Thin serum for the look of uneven tone; pair with SPF every morning.`,
          `${shopLine("The Ordinary Azelaic Acid Suspension 10%", TO_AZE)}. Thick; helpful when post-breakout marks linger.`,
          `${shopLine("The Ordinary Ascorbyl Glucoside Solution 12%", TO_ASCORBYL_GLUC)}. Morning option for some; a water-based vitamin C derivative with a lighter feel than pure L-ascorbic acid.`,
          `${shopLine("The Ordinary Glycolic Acid 7% Toning Solution", TO_GLYCOLIC)}. Optional night exfoliant — not for broken barriers or the same night as retinoids.`,
          "Compare lanes in [tranexamic acid vs alpha arbutin](/guides/tranexamic-acid-vs-alpha-arbutin) and [best serum for dark spots](/guides/best-serum-for-dark-spots).",
        ],
      },
      {
        heading: "Non-negotiables",
        paragraphs: [
          "Daily broad-spectrum SPF matters more than stacking three brightening bottles. EltaMD UV Clear is a frequent oily-skin pick ([Amazon](" +
            ELTAMD +
            ")).",
          "Use the [routine builder](/tools/routine-builder) so serums stay in a sane order.",
          "More Ordinary shortlists: [dry skin](/guides/best-the-ordinary-products-for-dry-skin), [oily skin](/guides/best-the-ordinary-products-for-oily-skin), [sensitive](/guides/best-the-ordinary-products-for-sensitive-skin), [anti-aging](/guides/best-the-ordinary-products-for-anti-aging), and [beginners](/guides/best-the-ordinary-products-for-beginners). Pharmacy-sensitive backup: [best La Roche-Posay for sensitive skin](/guides/best-la-roche-posay-products-for-sensitive-skin).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-darkspots-clinical",
        title: "Tone-focused path",
        blurb: "When dark marks are the main brief.",
      },
    ],
    relatedGuides: [
      { slug: "dark-spots-routine", label: "Dark spots routine" },
      {
        slug: "tranexamic-acid-vs-alpha-arbutin",
        label: "Tranexamic acid vs alpha arbutin",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-anti-aging",
        label: "Best The Ordinary products for anti-aging",
      },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-drugstore-vitamin-c-serum",
        label: "Best drugstore vitamin C serum",
      },
    ],
    faqs: [
      {
        question: "Will Ordinary alpha arbutin erase melasma?",
        answer:
          "Treat it as support for the look of uneven tone, not a melasma cure. See a dermatologist for persistent facial pigmentation.",
      },
      {
        question: "Can I use vitamin C and arbutin together?",
        answer:
          "Some formulas already combine them. If using separate bottles, introduce one at a time and watch for stinging.",
      },
    ],
  },
  {
    slug: "best-the-ordinary-products-for-dry-skin",
    title: "Best The Ordinary products for dry skin",
    description:
      "A short The Ordinary shortlist for dry, tight skin: hyaluronic acid on damp skin, NMF cream, a gentle squalane cleanse, and optional low-strength retinol once the barrier feels calm.",
    eyebrow: "Brand guide",
    intro: `Dry skin does better with The Ordinary when you prioritize water + cream seal over stacking acids. Keep the shelf short, map order in the [routine builder](/tools/routine-builder), and browse more brand shortlists on the [/brands](/brands) hub. Take the [quiz](/quiz) if you want a full matched routine.`,
    quickPicks: [
      pick("Cleanser", "The Ordinary", "Squalane Cleanser", "Non-foaming cleanse that does not squeak dry cheeks.", TO_SQUALANE_CLEANSER),
      pick("Hydrator", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Damp-skin hydration under cream.", TO_HA),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "Plain daily cream seal for tight skin.", TO_NMF),
      pick("Optional", "The Ordinary", "Retinol 0.2% in Squalane", "Low-strength night option after dryness settles.", TO_RET_02),
    ],
    sections: [
      {
        heading: "Editor's picks for dry skin",
        paragraphs: [
          `${shopLine("The Ordinary Squalane Cleanser", TO_SQUALANE_CLEANSER)}. Melty cleanse for makeup and SPF nights without a stripped afterfeel.`,
          `${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)}. Apply on damp skin, then cream — HA alone on a dry face can feel tight.`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)}. Fragrance-free cream that seals hydration morning and night.`,
          `${shopLine("The Ordinary Retinol 0.2% in Squalane", TO_RET_02)}. Optional after tightness settles; a few nights a week with morning SPF. Skip while skin is flaking or stinging.`,
          `If NMF is not enough on cheeks, layer a richer drugstore cream such as ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)}.`,
        ],
      },
      {
        heading: "Dry-skin rules",
        paragraphs: [
          "Pause glycolic toners and strong BHA while the barrier feels raw — see [skin barrier repair](/guides/skin-barrier-repair-routine).",
          "Use the [ingredient checker](/tools/ingredient-checker) before combining retinol with acids.",
          "More Ordinary shortlists: [oily skin](/guides/best-the-ordinary-products-for-oily-skin), [sensitive skin](/guides/best-the-ordinary-products-for-sensitive-skin), [anti-aging](/guides/best-the-ordinary-products-for-anti-aging), [hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation), and [beginners](/guides/best-the-ordinary-products-for-beginners).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Cream-forward path that pairs with a short Ordinary hydrate stack.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-anti-aging",
        label: "Best The Ordinary products for anti-aging",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay products for dry skin",
      },
      { slug: "dry-skin-routine", label: "Dry skin routine" },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
    ],
    faqs: [
      {
        question: "Can dry skin use The Ordinary niacinamide?",
        answer:
          "Some dry faces tolerate it, but start slow if you flush easily. Hydration and cream come first — niacinamide is optional, not required for dryness.",
      },
      {
        question: "Should I skip moisturizer if I use HA serum?",
        answer:
          "No. Hyaluronic acid needs a cream or oil seal, especially in dry air, or it can leave skin feeling tighter.",
      },
      {
        question: "Is retinol okay on dry skin?",
        answer:
          "Low-strength retinol can fit after the barrier feels calm. Buffer with moisturizer and keep morning SPF non-negotiable.",
      },
    ],
  },
  {
    slug: "best-the-ordinary-products-for-oily-skin",
    title: "Best The Ordinary products for oily skin",
    description:
      "The Ordinary picks for oily and shiny skin: niacinamide, leave-on BHA, a light NMF seal, and optional azelaic — without stacking every acid on day one.",
    eyebrow: "Brand guide",
    intro: `Oily skin still needs moisturizer — just a lighter one. Keep The Ordinary stack to one leave-on treatment plus a plain cream and SPF. See sibling shortlists on [/brands](/brands), confirm mixes in the [ingredient checker](/tools/ingredient-checker), and take the [quiz](/quiz) for a full plan.`,
    quickPicks: [
      pick("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Oil-look support at a refill price.", TO_NIAC),
      pick("Treatment", "The Ordinary", "Salicylic Acid 2% Anhydrous Solution", "Leave-on BHA for clogged pores.", TO_BHA),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "Light cream so treatments do not strip.", TO_NMF),
      pick("Optional", "The Ordinary", "Azelaic Acid Suspension 10%", "Texture and mark support on alternate nights.", TO_AZE),
    ],
    sections: [
      {
        heading: "Editor's picks for oily skin",
        paragraphs: [
          `${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)}. Morning or night support for the look of oil and pores. See [is The Ordinary Niacinamide worth it](/guides/is-the-ordinary-niacinamide-worth-it).`,
          `${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)}. Oil-like leave-on for congestion; start a few nights a week.`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)}. Thin cream seal — skipping moisturizer often worsens midday shine.`,
          `${shopLine("The Ordinary Azelaic Acid Suspension 10%", TO_AZE)}. Optional on nights you are not using BHA, when marks and bumps overlap.`,
          `Gel cleanse partner many oily faces like: ${shopLine("CeraVe Foaming Facial Cleanser", CERAVE_FOAMING)} or ${shopLine("La Roche-Posay Effaclar Purifying Foaming Gel", LRP_EFFACLAR)}.`,
        ],
      },
      {
        heading: "Oily-skin pacing",
        paragraphs: [
          "One treatment lane at a time: BHA nights or azelaic nights — not both plus a retinoid in week one.",
          "Morning SPF still matters; EltaMD UV Clear is a frequent oily-skin pick ([Amazon](" +
            ELTAMD +
            ")).",
          "More Ordinary guides: [acne](/guides/best-the-ordinary-products-for-acne), [dry skin](/guides/best-the-ordinary-products-for-dry-skin), [sensitive](/guides/best-the-ordinary-products-for-sensitive-skin), [anti-aging](/guides/best-the-ordinary-products-for-anti-aging), [hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Oil-aware path that pairs with a short Ordinary stack.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-anti-aging",
        label: "Best The Ordinary products for anti-aging",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-la-roche-posay-products-for-oily-skin",
        label: "Best La Roche-Posay products for oily skin",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      { slug: "oily-skin-routine", label: "Oily skin routine" },
      {
        slug: "niacinamide-for-oily-skin-and-pores",
        label: "Niacinamide for oily skin and pores",
      },
    ],
    faqs: [
      {
        question: "Should oily skin skip moisturizer?",
        answer:
          "No. A light cream after treatments usually looks less shiny by midday than a stripped barrier that overproduces oil.",
      },
      {
        question: "Can I use niacinamide and BHA the same day?",
        answer:
          "Many people do at different times of day. If you are new to either, separate them until your skin stays calm.",
      },
      {
        question: "Is glycolic toner good for oily skin?",
        answer:
          "Optional later — not a day-one add while you are still learning BHA tolerance. Skip if you sting or peel.",
      },
    ],
  },
  {
    slug: "best-the-ordinary-products-for-sensitive-skin",
    title: "Best The Ordinary products for sensitive skin",
    description:
      "A calm The Ordinary shortlist for reactive skin: hyaluronic acid, plain NMF cream, cautious azelaic, and what to skip while skin stings.",
    eyebrow: "Brand guide",
    intro: `Sensitive skin wants fewer bottles, not a full Ordinary wall. Start with hydration and a plain cream; pause strong acids and retinoids while you sting. Cross-check new actives in the [ingredient checker](/tools/ingredient-checker), browse [/brands](/brands), and take the [quiz](/quiz) for a matched calm routine.`,
    quickPicks: [
      pick("Hydrator", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Simple damp-skin hydration without fragrance theater.", TO_HA),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "Plain cream seal for reactive days.", TO_NMF),
      pick("Optional", "The Ordinary", "Azelaic Acid Suspension 10%", "Slow introduce when marks or uneven texture linger.", TO_AZE),
      pick("Cleanser partner", "Vanicream", "Gentle Facial Cleanser", "Ultra-minimal wash when Ordinary cleanse still feels like too much.", VANICREAM),
    ],
    sections: [
      {
        heading: "Sensitive-skin picks",
        paragraphs: [
          `${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)}. Apply on damp skin, then cream. Stop if it stings on a compromised barrier.`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)}. Fragrance-free daily seal — keep this boring while you heal.`,
          `${shopLine("The Ordinary Azelaic Acid Suspension 10%", TO_AZE)}. Optional later for the look of marks and uneven texture; patch test and start a few nights a week. Some faces sting — stop if burning lasts.`,
          `Ultra-gentle wash partner: ${shopLine("Vanicream Gentle Facial Cleanser", VANICREAM)}.`,
          `For a pharmacy sensitive stack outside Ordinary, see [best La Roche-Posay for sensitive skin](/guides/best-la-roche-posay-products-for-sensitive-skin).`,
        ],
      },
      {
        heading: "What to skip for now",
        paragraphs: [
          "Skip glycolic toners, leave-on BHA, and retinol until stinging stops for at least two calm weeks.",
          "10% niacinamide can flush reactive barriers — buffer or pause if you turn red quickly.",
          "Sibling Ordinary pages: [dry](/guides/best-the-ordinary-products-for-dry-skin), [oily](/guides/best-the-ordinary-products-for-oily-skin), [anti-aging](/guides/best-the-ordinary-products-for-anti-aging), [hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation), [beginners](/guides/best-the-ordinary-products-for-beginners).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Calm sensitive path",
        blurb: "When redness and reactivity lead.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-anti-aging",
        label: "Best The Ordinary products for anti-aging",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-la-roche-posay-products-for-rosacea",
        label: "Best La Roche-Posay products for rosacea",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free routine for sensitive skin",
      },
      {
        slug: "best-drugstore-brands-for-sensitive-skin",
        label: "Best drugstore brands for sensitive skin",
      },
    ],
    faqs: [
      {
        question: "Is The Ordinary good for sensitive skin?",
        answer:
          "The simple hydrators and NMF cream can fit. Many Ordinary acids and retinoids are poor first picks while skin is reactive.",
      },
      {
        question: "Can sensitive skin use azelaic acid?",
        answer:
          "Some people do after the barrier calms. Patch test, start slowly, and stop if burning lasts. It is not a rosacea cure.",
      },
      {
        question: "What Ordinary products should sensitive skin avoid first?",
        answer:
          "Strong exfoliating toners, leave-on BHA, and retinoids until cleanse + moisturizer + SPF feel boring for two weeks.",
      },
    ],
  },
  {
    slug: "best-the-ordinary-products-for-anti-aging",
    title: "Best The Ordinary products for anti-aging",
    description:
      "The Ordinary anti-aging shortlist: low-strength retinol, hydration, NMF cream, optional vitamin C mix, and the SPF habit that actually matters.",
    eyebrow: "Brand guide",
    intro: `Anti-aging with The Ordinary works when the routine stays short: a retinoid you tolerate, moisturizer, and sunscreen every morning. Optional vitamin C is a third step — not a ten-serum shelf. Confirm order in the [routine builder](/tools/routine-builder), browse [/brands](/brands), and take the [quiz](/quiz).`,
    quickPicks: [
      pick("Treatment", "The Ordinary", "Retinol 0.2% in Squalane", "Beginner-friendly night retinoid in a conditioning base.", TO_RET_02),
      pick("Hydrator", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Plumping hydration under cream.", TO_HA),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "Daily cream so retinol nights stay comfortable.", TO_NMF),
      pick("Optional AM", "The Ordinary", "Ascorbyl Glucoside Solution 12%", "Stable budget vitamin C derivative when mornings tolerate it.", TO_ASCORBYL_GLUC),
    ],
    sections: [
      {
        heading: "Editor's anti-aging picks",
        paragraphs: [
          `${shopLine("The Ordinary Retinol 0.2% in Squalane", TO_RET_02)}. Start a few nights a week; refrigerate after opening; pair with morning SPF. See [retinol routine for beginners](/guides/retinol-routine-for-beginners).`,
          `${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)}. Damp-skin hydration that supports a comfortable retinol month.`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)}. Fragrance-free cream — buffer retinol over moisturizer if you peel easily.`,
          `${shopLine("The Ordinary Ascorbyl Glucoside Solution 12%", TO_ASCORBYL_GLUC)}. Optional morning brightener; a water-based vitamin C derivative that is often gentler than high-strength L-ascorbic acid.`,
          `${shopLine("The Ordinary Glycolic Acid 7% Toning Solution", TO_GLYCOLIC)}. Optional texture nights only after retinol tolerance is boring — never the same night as retinol.`,
        ],
      },
      {
        heading: "Anti-aging non-negotiables",
        paragraphs: [
          "Daily broad-spectrum SPF matters more than stacking peptide bottles. EltaMD UV Clear is a frequent pick ([Amazon](" +
            ELTAMD +
            ")).",
          "Check conflicts in the [ingredient checker](/tools/ingredient-checker) before mixing acids and retinoids.",
          "Related Ordinary pages: [hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation), [dry skin](/guides/best-the-ordinary-products-for-dry-skin), [sensitive](/guides/best-the-ordinary-products-for-sensitive-skin), [beginners](/guides/best-the-ordinary-products-for-beginners).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clinical-premium",
        title: "Tone and firmness path",
        blurb: "When fine lines and uneven tone share the brief.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      { slug: "anti-aging-skincare-routine", label: "Anti-aging skincare routine" },
      { slug: "best-retinol-for-beginners", label: "Best retinol for beginners" },
      {
        slug: "retinol-routine-for-beginners",
        label: "Retinol routine for beginners",
      },
    ],
    faqs: [
      {
        question: "Is 0.2% retinol strong enough for anti-aging?",
        answer:
          "It is a sensible starting strength for many beginners. Consistency plus SPF usually beats jumping to the strongest bottle on night one.",
      },
      {
        question: "Can I use Ordinary vitamin C with retinol?",
        answer:
          "A common pattern is vitamin C in the morning and retinol at night. Introduce one at a time if your barrier is reactive.",
      },
      {
        question: "Do I need peptides if I use retinol?",
        answer:
          "Not required. Retinol, moisturizer, and daily SPF are the core. Extra bottles only help if you will actually finish them.",
      },
    ],
  },
  {
    slug: "best-cerave-products-for-dry-skin",
    title: "Best CeraVe products for dry skin",
    description:
      "CeraVe picks for dry, tight skin: hydrating cleanser, cream seal, optional PM lotion, and mineral SPF.",
    eyebrow: "Brand guide",
    intro: `CeraVe works for dry skin when you prioritize ceramides and a real cream seal. Keep actives secondary until tightness settles. Cross-link with [skin barrier repair](/guides/skin-barrier-repair-routine) and the [quiz](/quiz).`,
    quickPicks: [
      pick("Cleanser", "CeraVe", "Hydrating Facial Cleanser", "Low-foam wash that does not squeak dry cheeks.", CERAVE_HYDRATING),
      pick("Moisturizer", "CeraVe", "Moisturizing Cream", "Ceramide tub for face and dry patches.", CERAVE_CREAM),
      pick("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Lighter night lotion when cream feels heavy.", CERAVE_PM),
      pick("SPF", "CeraVe", "Hydrating Mineral Sunscreen SPF 30", "Mineral option for dry or sensitive mornings.", CERAVE_MINERAL),
    ],
    sections: [
      {
        heading: "Dry-skin shortlist",
        paragraphs: [
          `${shopLine("CeraVe Hydrating Facial Cleanser", CERAVE_HYDRATING)}. Non-foaming cleanse for dry or normal skin.`,
          `${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)}. Rich seal for face and body dry patches.`,
          `${shopLine("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)}. Lighter ceramide lotion if the tub feels greasy on your T-zone.`,
          `${shopLine("CeraVe Hydrating Mineral Sunscreen SPF 30", CERAVE_MINERAL)}. Morning mineral SPF; expect a mild cast on deeper skin tones.`,
          `${shopLine("CeraVe Skin Renewing Vitamin C Serum", CERAVE_VITC)}. Optional morning brightener after the barrier feels calm.`,
        ],
      },
      {
        heading: "How to layer",
        paragraphs: [
          "Cleanse, optional serum on damp skin, cream, then SPF in the morning.",
          "Compare cream vs lighter lotion in [CeraVe vs La Roche-Posay moisturizer](/guides/cerave-vs-la-roche-posay-moisturizer).",
          "Use the [routine builder](/tools/routine-builder) if you add retinol later (" +
            shopLine("CeraVe Resurfacing Retinol", CERAVE_RET, CERAVE_RET_CA) +
            ").",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Dry-skin path that fits CeraVe cream textures.",
      },
    ],
    relatedGuides: [
      {
        slug: "is-cerave-moisturizing-cream-worth-it",
        label: "Is CeraVe Moisturizing Cream worth it?",
      },
      {
        slug: "cerave-vs-la-roche-posay-moisturizer",
        label: "CeraVe vs La Roche-Posay moisturizer",
      },
      { slug: "dry-skin-routine", label: "Dry skin routine" },
      {
        slug: "best-ceramide-moisturizer-for-sensitive-skin",
        label: "Best ceramide moisturizer for sensitive skin",
      },
    ],
    faqs: [
      {
        question: "Can I use CeraVe cream on my face?",
        answer:
          "Yes for many dry faces. If it feels heavy, use a thinner layer or switch to CeraVe PM on the T-zone.",
      },
      {
        question: "Is CeraVe enough without serums?",
        answer:
          "For dry comfort, cleanser + cream + SPF is a complete base. Add serums only for a clear goal.",
      },
    ],
  },
  {
    slug: "best-cerave-products-for-oily-acne-prone-skin",
    title: "Best CeraVe products for oily, acne-prone skin",
    description:
      "CeraVe options that respect oil and congestion: foaming cleanser, PM lotion, resurfacing retinol, and when to add a separate BHA.",
    eyebrow: "Brand guide",
    intro: `Oily, acne-prone skin still needs a barrier. CeraVe's lighter textures help when you refuse heavy cream. Pair with a leave-on BHA if congestion is the main issue — see [Paula's Choice 2% BHA](/guides/is-paulas-choice-2-bha-worth-it).`,
    quickPicks: [
      pick("Cleanser", "CeraVe", "Foaming Facial Cleanser", "Oil-aware wash with ceramides.", CERAVE_FOAMING),
      pick("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Lightweight night seal.", CERAVE_PM),
      pick("Treatment", "CeraVe", "Resurfacing Retinol Serum", "Beginner-friendly retinol serum.", CERAVE_RET),
      pick("SPF", "CeraVe", "Hydrating Mineral Sunscreen SPF 30", "Mineral SPF when chemical filters bother you.", CERAVE_MINERAL),
    ],
    sections: [
      {
        heading: "Oil-aware CeraVe picks",
        paragraphs: [
          `${shopLine("CeraVe Foaming Facial Cleanser", CERAVE_FOAMING)}. Morning and night wash that rinses clean without a ten-ingredient acid cocktail.`,
          `${shopLine("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)}. Oil-free lotion so you do not skip moisturizer after treatments.`,
          `${shopLine("CeraVe Resurfacing Retinol Serum", CERAVE_RET, CERAVE_RET_CA)}. A few nights a week after cleanser, before lotion — not with strong acids the same night at first.`,
          "For clogged pores, add a separate BHA such as Paula's Choice 2% Liquid ([Paula's Choice](" +
            PC_BHA +
            "); [Amazon](" +
            PC_BHA_AMZ +
            ")).",
          `${shopLine("PanOxyl Acne Foaming Wash", PANOXYL)}. Optional short-contact BP wash for stubborn spots — note fabric bleaching.`,
        ],
      },
      {
        heading: "Keep the stack short",
        paragraphs: [
          "Foaming cleanse → one treatment → PM lotion → SPF is enough.",
          "Check mixes in the [ingredient checker](/tools/ingredient-checker) and order in the [routine builder](/tools/routine-builder).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Oil and congestion path.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-cleanser-for-oily-acne-prone-skin",
        label: "Best cleanser for oily acne-prone skin",
      },
      {
        slug: "cerave-resurfacing-retinol-vs-paulas-choice-1-retinol",
        label: "CeraVe Retinol vs Paula's Choice 1% Retinol",
      },
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
    ],
    faqs: [
      {
        question: "Should oily skin skip CeraVe moisturizer?",
        answer:
          "No. Skipping lotion often increases oil rebound. Use a thin layer of PM lotion instead.",
      },
      {
        question: "Can I use CeraVe retinol with BHA?",
        answer:
          "Alternate nights until you know your tolerance. Same-night stacking is a common irritation trap.",
      },
    ],
  },
  {
    slug: "best-la-roche-posay-products-for-sensitive-skin",
    title: "Best La Roche-Posay products for sensitive skin",
    description:
      "La Roche-Posay shortlist for reactive skin: Toleriane moisturizer, gentle cleanse partners, Cicaplast for dry patches, and mineral SPF notes.",
    eyebrow: "Brand guide",
    intro: `Sensitive skin wants fragrance-free formulas and a short list. La Roche-Posay's Toleriane and Cicaplast lines are common drugstore anchors. Confirm fits with the [quiz](/quiz) and keep new actives out until stinging stops.`,
    quickPicks: [
      pick("Moisturizer", "La Roche-Posay", "Toleriane Double Repair Face Moisturizer", "Lighter ceramide lotion many sensitive faces finish.", LRP_TOLERIANE),
      pick("Balm", "La Roche-Posay", "Cicaplast Balm B5", "Rich soothe for dry, irritated patches.", LRP_CICAPLAST),
      pick("Cleanser", "La Roche-Posay", "Effaclar Purifying Foaming Gel", "Optional gel cleanse if you run oily and sensitive.", LRP_EFFACLAR),
      pick("SPF", "La Roche-Posay", "Anthelios Mineral SPF 50", "Tinted mineral option for sensitive mornings.", LRP_ANTH_MIN),
    ],
    sections: [
      {
        heading: "Sensitive-skin picks",
        paragraphs: [
          `${shopLine("La Roche-Posay Toleriane Double Repair Face Moisturizer", LRP_TOLERIANE)}. See [is Toleriane worth it](/guides/is-la-roche-posay-toleriane-worth-it) and the [CeraVe vs LRP moisturizer](/guides/cerave-vs-la-roche-posay-moisturizer) comparison.`,
          `${shopLine("La Roche-Posay Cicaplast Balm B5", LRP_CICAPLAST)}. Multi-purpose balm for dry, chapped, or irritated patches — not a steroid.`,
          `${shopLine("La Roche-Posay Effaclar Purifying Foaming Gel", LRP_EFFACLAR)}. Only if you need a gel cleanse; switch to a cream cleanser if you feel stripped.`,
          `${shopLine("La Roche-Posay Anthelios Mineral SPF 50", LRP_ANTH_MIN)}. Tinted mineral SPF; patch test around the eyes.`,
          "Vanicream Gentle Facial Cleanser remains a strong ultra-gentle wash partner ([Amazon](" +
            VANICREAM +
            ")).",
        ],
      },
      {
        heading: "Sensitive rules",
        paragraphs: [
          "Pause acids and retinoids while skin stings. Rebuild with cleanse + moisturizer + SPF.",
          "Use the [ingredient checker](/tools/ingredient-checker) before reintroducing actives.",
          "More LRP shortlists: [acne](/guides/best-la-roche-posay-products-for-acne), [dry skin](/guides/best-la-roche-posay-products-for-dry-skin), [oily skin](/guides/best-la-roche-posay-products-for-oily-skin), and [rosacea](/guides/best-la-roche-posay-products-for-rosacea). Ordinary tone support: [best The Ordinary for hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Calm sensitive path",
        blurb: "When redness and reactivity lead.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-la-roche-posay-products-for-acne",
        label: "Best La Roche-Posay products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay products for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-oily-skin",
        label: "Best La Roche-Posay products for oily skin",
      },
      {
        slug: "best-la-roche-posay-products-for-rosacea",
        label: "Best La Roche-Posay products for rosacea",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "is-la-roche-posay-toleriane-worth-it",
        label: "Is La Roche-Posay Toleriane worth it?",
      },
      {
        slug: "cerave-vs-la-roche-posay-moisturizer",
        label: "CeraVe vs La Roche-Posay moisturizer",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free routine for sensitive skin",
      },
      {
        slug: "best-moisturizer-for-rosacea-prone-skin",
        label: "Best moisturizer for rosacea-prone skin",
      },
      { slug: "pregnancy-safe-skincare-routine", label: "Pregnancy-safe skincare routine" },
    ],
    faqs: [
      {
        question: "Is Cicaplast only for babies?",
        answer:
          "No. It is a multi-purpose balm many adults use on dry patches. Avoid eyes and stop if irritation worsens.",
      },
      {
        question: "Can sensitive skin use Effaclar?",
        answer:
          "Some oily-sensitive faces tolerate it; if you feel tight or red, switch to a non-foaming cleanser.",
      },
    ],
  },
  {
    slug: "best-la-roche-posay-products-for-acne",
    title: "Best La Roche-Posay products for acne",
    description:
      "La Roche-Posay shortlist for breakout-prone skin: Effaclar cleanse, Toleriane moisture, a wearable Anthelios SPF, and calm Cicaplast for dry patches — plus a leave-on partner when you need one.",
    eyebrow: "Brand guide",
    intro: `La Roche-Posay helps acne-prone routines when you keep cleanse + moisture + SPF steady and add one leave-on treatment — not five new bottles. Browse more brand pages on [/brands](/brands), build order in the [routine builder](/tools/routine-builder), and take the [quiz](/quiz).`,
    quickPicks: [
      pick("Cleanser", "La Roche-Posay", "Effaclar Purifying Foaming Gel", "Gel cleanse aimed at oily, blemish-prone mornings.", LRP_EFFACLAR),
      pick("Moisturizer", "La Roche-Posay", "Toleriane Double Repair Face Moisturizer", "Ceramide lotion so acne care does not strip.", LRP_TOLERIANE),
      pick("SPF", "La Roche-Posay", "Anthelios UV Hydra Sunscreen SPF 50", "Lightweight drugstore face SPF for daily wear.", LRP_ANTHELIOS),
      pick("Balm", "La Roche-Posay", "Cicaplast Balm B5", "Rich soothe for dry patches beside breakouts.", LRP_CICAPLAST),
    ],
    sections: [
      {
        heading: "Editor's picks for breakouts",
        paragraphs: [
          `${shopLine("La Roche-Posay Effaclar Purifying Foaming Gel", LRP_EFFACLAR)}. Gel cleanse for oily, congested skin — switch to a cream cleanser if you feel stripped.`,
          `${shopLine("La Roche-Posay Toleriane Double Repair Face Moisturizer", LRP_TOLERIANE)}. Light ceramide lotion under treatments; see [is Toleriane worth it](/guides/is-la-roche-posay-toleriane-worth-it).`,
          `${shopLine("La Roche-Posay Anthelios UV Hydra Sunscreen SPF 50", LRP_ANTHELIOS)}. Daily face SPF with lotion slip — acne routines still need morning sunscreen.`,
          `${shopLine("La Roche-Posay Cicaplast Balm B5", LRP_CICAPLAST)}. Spot-soothe dry, irritated patches; not a spot treatment for deep cysts.`,
          `Add one leave-on when cleanse + moisture are steady: ${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)} or Paula's Choice 2% BHA ([Paula's Choice](${PC_BHA})). Full Ordinary acne shortlist: [best The Ordinary for acne](/guides/best-the-ordinary-products-for-acne).`,
        ],
      },
      {
        heading: "Acne pacing",
        paragraphs: [
          "Do not stack Effaclar wash, a strong BHA, and a retinoid on night one.",
          "See [acne skincare routine](/guides/acne-skincare-routine) for the full shape, and sibling LRP pages for [oily](/guides/best-la-roche-posay-products-for-oily-skin), [dry](/guides/best-la-roche-posay-products-for-dry-skin), [rosacea](/guides/best-la-roche-posay-products-for-rosacea), and [sensitive](/guides/best-la-roche-posay-products-for-sensitive-skin).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Oil-aware acne path that pairs with LRP cleanse and moisture.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-la-roche-posay-products-for-oily-skin",
        label: "Best La Roche-Posay products for oily skin",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay products for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-rosacea",
        label: "Best La Roche-Posay products for rosacea",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      {
        slug: "best-cerave-products-for-oily-acne-prone-skin",
        label: "Best CeraVe for oily acne-prone skin",
      },
    ],
    faqs: [
      {
        question: "Is Effaclar a full acne treatment?",
        answer:
          "It is a cleanser. Most breakout routines still need a leave-on treatment (BHA, benzoyl peroxide, or a clinician plan) plus moisturizer and SPF.",
      },
      {
        question: "Can I moisturize if I have acne?",
        answer:
          "Yes. Skipping lotion often worsens irritation from cleansers and treatments. Toleriane is a common light seal.",
      },
      {
        question: "Should I use Cicaplast on active pimples?",
        answer:
          "Use it on dry, irritated patches — not as a cure for cystic acne. Persistent painful cysts belong with a clinician.",
      },
    ],
  },
  {
    slug: "best-la-roche-posay-products-for-dry-skin",
    title: "Best La Roche-Posay products for dry skin",
    description:
      "La Roche-Posay picks for dry, tight skin: Toleriane cleanser and moisturizer, Cicaplast for rough patches, and Anthelios options that will not feel chalky on thirsty cheeks.",
    eyebrow: "Brand guide",
    intro: `Dry skin wants a gentle cleanse, a real cream or lotion seal, and SPF you will wear. La Roche-Posay's Toleriane and Cicaplast lines are common drugstore anchors. See more brand shortlists on [/brands](/brands) and take the [quiz](/quiz).`,
    quickPicks: [
      pick("Cleanser", "La Roche-Posay", "Toleriane Hydrating Gentle Facial Cleanser", "Creamy wash for normal-to-dry sensitive mornings.", LRP_TOLERIANE_CLEANSER),
      pick("Moisturizer", "La Roche-Posay", "Toleriane Double Repair Face Moisturizer", "Ceramide lotion seal for tight, depleted skin.", LRP_TOLERIANE),
      pick("Balm", "La Roche-Posay", "Cicaplast Balm B5", "Thicker soothe for dry patches and chapped areas.", LRP_CICAPLAST),
      pick("SPF", "La Roche-Posay", "Anthelios UV Hydra Sunscreen SPF 50", "Lotion-feel face SPF when matte gels feel chalky.", LRP_ANTHELIOS),
    ],
    sections: [
      {
        heading: "Dry-skin shortlist",
        paragraphs: [
          `${shopLine("La Roche-Posay Toleriane Hydrating Gentle Facial Cleanser", LRP_TOLERIANE_CLEANSER)}. Cream cleanser with a soft finish — better default than foaming gels on tight cheeks.`,
          `${shopLine("La Roche-Posay Toleriane Double Repair Face Moisturizer", LRP_TOLERIANE)}. Daily ceramide lotion; compare with CeraVe in [CeraVe vs La Roche-Posay moisturizer](/guides/cerave-vs-la-roche-posay-moisturizer).`,
          `${shopLine("La Roche-Posay Cicaplast Balm B5", LRP_CICAPLAST)}. Rich balm for dry, irritated patches — not a steroid.`,
          `${shopLine("La Roche-Posay Anthelios UV Hydra Sunscreen SPF 50", LRP_ANTHELIOS)}. Lotion slip for dry-leaning mornings; mineral alternative: ${shopLine("Anthelios Mineral SPF 50", LRP_ANTH_MIN)}.`,
          `If Toleriane feels too light, seal with ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} — see [best CeraVe for dry skin](/guides/best-cerave-products-for-dry-skin).`,
        ],
      },
      {
        heading: "Dry-skin rules",
        paragraphs: [
          "Pause strong acids and retinoids while skin flakes or stings — see [skin barrier repair](/guides/skin-barrier-repair-routine).",
          "Sibling LRP pages: [sensitive](/guides/best-la-roche-posay-products-for-sensitive-skin), [oily](/guides/best-la-roche-posay-products-for-oily-skin), [acne](/guides/best-la-roche-posay-products-for-acne), [rosacea](/guides/best-la-roche-posay-products-for-rosacea). For Ordinary dry picks, see [best The Ordinary for dry skin](/guides/best-the-ordinary-products-for-dry-skin).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Cream-forward mornings that pair with Toleriane and Anthelios.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-la-roche-posay-products-for-oily-skin",
        label: "Best La Roche-Posay products for oily skin",
      },
      {
        slug: "best-la-roche-posay-products-for-acne",
        label: "Best La Roche-Posay products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-rosacea",
        label: "Best La Roche-Posay products for rosacea",
      },
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
      { slug: "dry-skin-routine", label: "Dry skin routine" },
    ],
    faqs: [
      {
        question: "Is Toleriane rich enough for very dry skin?",
        answer:
          "Many dry faces like it as a daily lotion. Very tight cheeks may need a richer cream on top or at night — CeraVe Moisturizing Cream is a common add.",
      },
      {
        question: "Can I use Cicaplast as my only moisturizer?",
        answer:
          "It can work on small dry patches. All-over face use feels heavy for some people; Toleriane is usually the daily lotion and Cicaplast the spot balm.",
      },
      {
        question: "Should dry skin use Effaclar cleanser?",
        answer:
          "Usually no. Prefer Toleriane Hydrating Gentle Cleanser or another non-foaming wash while skin is tight.",
      },
    ],
  },
  {
    slug: "best-la-roche-posay-products-for-oily-skin",
    title: "Best La Roche-Posay products for oily skin",
    description:
      "La Roche-Posay shortlist for oily and shiny skin: Effaclar gel cleanse, light Toleriane moisture, Anthelios UV Hydra SPF, and when to add a leave-on treatment.",
    eyebrow: "Brand guide",
    intro: `Oily skin still needs moisturizer and SPF — just lighter textures. Keep La Roche-Posay to cleanse + lotion + sunscreen, then add one treatment if congestion stays. More brand hubs live on [/brands](/brands); take the [quiz](/quiz) for a full match.`,
    quickPicks: [
      pick("Cleanser", "La Roche-Posay", "Effaclar Purifying Foaming Gel", "Gel cleanse for oily, shiny mornings.", LRP_EFFACLAR),
      pick("Moisturizer", "La Roche-Posay", "Toleriane Double Repair Face Moisturizer", "Light ceramide lotion that will not feel like a heavy cream.", LRP_TOLERIANE),
      pick("SPF", "La Roche-Posay", "Anthelios UV Hydra Sunscreen SPF 50", "Drugstore face SPF with lotion slip oily users often finish.", LRP_ANTHELIOS),
      pick("Optional cleanse", "La Roche-Posay", "Toleriane Hydrating Gentle Facial Cleanser", "Swap here if Effaclar leaves you tight or red.", LRP_TOLERIANE_CLEANSER),
    ],
    sections: [
      {
        heading: "Oily-skin picks",
        paragraphs: [
          `${shopLine("La Roche-Posay Effaclar Purifying Foaming Gel", LRP_EFFACLAR)}. Morning gel cleanse for oil and congestion — rinse well and stop if you feel squeaky-tight.`,
          `${shopLine("La Roche-Posay Toleriane Double Repair Face Moisturizer", LRP_TOLERIANE)}. Thin lotion seal so you do not skip moisturizer after gel cleanses.`,
          `${shopLine("La Roche-Posay Anthelios UV Hydra Sunscreen SPF 50", LRP_ANTHELIOS)}. Daily SPF; blot midday if needed. Compare finishes in [Supergoop Unseen vs Anthelios](/guides/supergoop-unseen-vs-la-roche-posay-anthelios).`,
          `${shopLine("La Roche-Posay Toleriane Hydrating Gentle Facial Cleanser", LRP_TOLERIANE_CLEANSER)}. Backup if foaming gels strip a combination-oily face.`,
          `Leave-on partners when pores stay clogged: ${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)} or ${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)}. See [best The Ordinary for oily skin](/guides/best-the-ordinary-products-for-oily-skin).`,
        ],
      },
      {
        heading: "Oily-skin pacing",
        paragraphs: [
          "One treatment at a time. Map order in the [routine builder](/tools/routine-builder).",
          "Sibling LRP pages: [acne](/guides/best-la-roche-posay-products-for-acne), [sensitive](/guides/best-la-roche-posay-products-for-sensitive-skin), [dry](/guides/best-la-roche-posay-products-for-dry-skin), [rosacea](/guides/best-la-roche-posay-products-for-rosacea).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Oil-aware path with gel cleanse and light lotion.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-la-roche-posay-products-for-acne",
        label: "Best La Roche-Posay products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay products for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-rosacea",
        label: "Best La Roche-Posay products for rosacea",
      },
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      { slug: "oily-skin-routine", label: "Oily skin routine" },
      {
        slug: "best-sunscreen-for-oily-skin",
        label: "Best sunscreen for oily skin",
      },
    ],
    faqs: [
      {
        question: "Will Toleriane make oily skin greasier?",
        answer:
          "Most oily faces do better with a thin lotion than with no moisturizer. Use a pea-size layer and adjust if shine increases.",
      },
      {
        question: "Is Anthelios UV Hydra too heavy for oily skin?",
        answer:
          "Many oily users wear it fine. If it pills or feels greasy, try a clearer gel SPF such as Supergoop Unseen and keep blotting papers handy.",
      },
      {
        question: "Do I need Effaclar every night?",
        answer:
          "Not if evenings feel stripped. Some people foam cleanse in the morning and use a milder wash at night.",
      },
    ],
  },
  {
    slug: "best-la-roche-posay-products-for-rosacea",
    title: "Best La Roche-Posay products for rosacea",
    description:
      "A calm La Roche-Posay shortlist for rosacea-prone skin: Toleriane cleanse and moisture, Cicaplast for dry flares, mineral Anthelios SPF, and honest limits — this is not medical treatment.",
    eyebrow: "Brand guide",
    intro: `Rosacea-prone skin usually wants fragrance-free basics and fewer actives — not a full Effaclar stack. La Roche-Posay Toleriane, Cicaplast, and mineral Anthelios are common drugstore anchors. This is supportive skincare, not a diagnosis or cure. See a clinician for persistent facial redness. Browse [/brands](/brands) and take the [quiz](/quiz) for a gentle matched routine.`,
    quickPicks: [
      pick("Cleanser", "La Roche-Posay", "Toleriane Hydrating Gentle Facial Cleanser", "Creamy wash when foaming gels flush the face.", LRP_TOLERIANE_CLEANSER),
      pick("Moisturizer", "La Roche-Posay", "Toleriane Double Repair Face Moisturizer", "Quiet ceramide lotion many redness-prone faces finish.", LRP_TOLERIANE),
      pick("Balm", "La Roche-Posay", "Cicaplast Balm B5", "Rich soothe for dry, irritated patches during flares.", LRP_CICAPLAST),
      pick("SPF", "La Roche-Posay", "Anthelios Mineral SPF 50", "Tinted mineral option when chemical filters sting.", LRP_ANTH_MIN),
    ],
    sections: [
      {
        heading: "Rosacea-prone shortlist",
        paragraphs: [
          `${shopLine("La Roche-Posay Toleriane Hydrating Gentle Facial Cleanser", LRP_TOLERIANE_CLEANSER)}. Prefer this over Effaclar foaming gels while redness is active.`,
          `${shopLine("La Roche-Posay Toleriane Double Repair Face Moisturizer", LRP_TOLERIANE)}. Daily lotion; see [best moisturizer for rosacea-prone skin](/guides/best-moisturizer-for-rosacea-prone-skin) and [is Toleriane worth it](/guides/is-la-roche-posay-toleriane-worth-it).`,
          `${shopLine("La Roche-Posay Cicaplast Balm B5", LRP_CICAPLAST)}. Patch balm for dry, angry areas — not a prescription rosacea therapy.`,
          `${shopLine("La Roche-Posay Anthelios Mineral SPF 50", LRP_ANTH_MIN)}. Mineral SPF many reactive faces start with; patch test around the eyes.`,
          `Optional later leave-on some clinicians discuss for the look of marks: ${shopLine("The Ordinary Azelaic Acid Suspension 10%", TO_AZE)} — only after the barrier is calm, and never as a substitute for medical care. See [best The Ordinary for sensitive skin](/guides/best-the-ordinary-products-for-sensitive-skin).`,
        ],
      },
      {
        heading: "Rosacea-care rules",
        paragraphs: [
          "Pause acids, retinoids, and scrubs during flares. Rebuild with cleanse + moisturizer + SPF.",
          "Sibling LRP pages: [sensitive](/guides/best-la-roche-posay-products-for-sensitive-skin), [dry](/guides/best-la-roche-posay-products-for-dry-skin), [oily](/guides/best-la-roche-posay-products-for-oily-skin), [acne](/guides/best-la-roche-posay-products-for-acne). Tone support outside LRP: [best The Ordinary for hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation).",
          "Painful, sudden, or eye-involving redness is a reason to see a dermatologist — drugstore balms are not enough.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Calm sensitive path",
        blurb: "When redness and reactivity lead.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay products for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-oily-skin",
        label: "Best La Roche-Posay products for oily skin",
      },
      {
        slug: "best-la-roche-posay-products-for-acne",
        label: "Best La Roche-Posay products for acne",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-moisturizer-for-rosacea-prone-skin",
        label: "Best moisturizer for rosacea-prone skin",
      },
      {
        slug: "how-to-calm-irritated-red-skin",
        label: "How to calm irritated red skin",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free routine for sensitive skin",
      },
    ],
    faqs: [
      {
        question: "Can La Roche-Posay cure rosacea?",
        answer:
          "No. These products support comfort and barrier care. Persistent facial redness needs a clinician — sometimes prescription care.",
      },
      {
        question: "Should rosacea-prone skin use Effaclar?",
        answer:
          "Usually skip foaming acne cleansers during redness flares. Prefer Toleriane Hydrating Gentle Cleanser unless your clinician says otherwise.",
      },
      {
        question: "Is mineral SPF required for rosacea?",
        answer:
          "Not always, but many reactive faces tolerate mineral filters better. The goal is daily SPF you will actually wear without sting.",
      },
    ],
  },
  {
    slug: "best-paulas-choice-products-for-beginners",
    title: "Best Paula's Choice products for beginners",
    description:
      "A beginner Paula's Choice shortlist: CLEAR cleanser, the 2% BHA liquid, oil-free moisturizer, and optional azelaic — with calm introduction rules.",
    eyebrow: "Brand guide",
    intro: `Paula's Choice is beginner-friendly when you do not buy the whole Clear line at once. Start with cleanser, moisturizer, and SPF; add BHA a few nights a week. Shop the BHA via our Paula's Choice link and Amazon backup.`,
    quickPicks: [
      pick("Cleanser", "Paula's Choice", "CLEAR Pore Normalizing Cleanser", "Gel cleanse for congestion-prone beginners.", PC_CLEAR_CLEANSER),
      pick("Treatment", "Paula's Choice", "Skin Perfecting 2% BHA Liquid Exfoliant", "Leave-on for clogged pores.", PC_BHA),
      pick("Moisturizer", "Paula's Choice", "CLEAR Oil-Free Moisturizer", "Light seal after BHA nights.", PC_CLEAR_MOIST),
      pick("Optional", "Paula's Choice", "10% Azelaic Acid Booster", "When marks join congestion.", PC_AZE_CJ),
    ],
    sections: [
      {
        heading: "Beginner PC picks",
        paragraphs: [
          `Paula's Choice CLEAR Pore Normalizing Cleanser ([Amazon](${PC_CLEAR_CLEANSER})). Simple gel wash before treatments.`,
          `Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant ([Paula's Choice](${PC_BHA}); [Amazon](${PC_BHA_AMZ})). Cotton pad or hands; start twice weekly.`,
          `Paula's Choice CLEAR Oil-Free Moisturizer ([Amazon](${PC_CLEAR_MOIST})). Gel-cream seal so BHA does not leave you tight.`,
          `Paula's Choice 10% Azelaic Acid Booster ([Paula's Choice](${PC_AZE_CJ}); [Amazon](${PC_AZE})). Optional — introduce after BHA tolerance is clear.`,
          `Optional brightening: C15 Super Booster ([Paula's Choice](${PC_C15})) only after mornings with SPF are consistent.`,
        ],
      },
      {
        heading: "Beginner pacing",
        paragraphs: [
          "Read [is Paula's Choice 2% BHA worth it](/guides/is-paulas-choice-2-bha-worth-it) before you buy duplicates.",
          "Map order in the [routine builder](/tools/routine-builder) and conflicts in the [ingredient checker](/tools/ingredient-checker).",
          "Take the [quiz](/quiz) if you need a full routine beyond one brand.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Pairs well with a BHA-first shelf.",
      },
    ],
    relatedGuides: [
      {
        slug: "is-paulas-choice-2-bha-worth-it",
        label: "Is Paula's Choice 2% BHA worth it?",
      },
      {
        slug: "paulas-choice-bha-vs-ordinary-salicylic-acid",
        label: "Paula's Choice BHA vs The Ordinary salicylic acid",
      },
      {
        slug: "best-bha-exfoliant-for-beginners",
        label: "Best BHA exfoliant for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
    ],
    faqs: [
      {
        question: "Do beginners need the BHA peel too?",
        answer:
          "No. The 2% liquid is enough to learn tolerance. Peels wait until your barrier is bored of the liquid.",
      },
      {
        question: "Can I use PC BHA every night immediately?",
        answer:
          "Start slower. Nightly use is a goal after your skin stays calm, not a day-one requirement.",
      },
    ],
  },
  {
    slug: "best-cosrx-products-for-acne",
    title: "Best COSRX products for acne",
    description:
      "COSRX picks that support acne-prone routines: low-pH cleanser, snail mucin for hydration slip, and how to pair them with a real leave-on treatment.",
    eyebrow: "Brand guide",
    intro: `COSRX shines for gentle cleanse and hydration layers. It is not a full acne pharmacy — you still need a leave-on treatment (BHA or BP) and SPF. See [is COSRX Snail Mucin worth it](/guides/is-cosrx-snail-mucin-worth-it).`,
    quickPicks: [
      pick("Cleanser", "COSRX", "Low pH Good Morning Gel Cleanser", "Mild gel cleanse with a low-pH story.", COSRX_LOWPH),
      pick("Essence", "COSRX", "Advanced Snail 96 Mucin Power Essence", "Slippery hydrator under cream.", COSRX_SNAIL),
      pick("Treatment partner", "Paula's Choice", "2% BHA Liquid Exfoliant", "Leave-on for clogged pores beside COSRX basics.", PC_BHA),
      pick("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Light seal after essence.", CERAVE_PM),
    ],
    sections: [
      {
        heading: "COSRX + treatment partners",
        paragraphs: [
          `${shopLine("COSRX Low pH Good Morning Gel Cleanser", COSRX_LOWPH)}. Gel cleanse many acne-prone shoppers like; rinse well if tea tree scent bothers you.`,
          `${shopLine("COSRX Advanced Snail 96 Mucin Power Essence", COSRX_SNAIL)}. Hydration slip — not a spot treatment. Patch-test if you avoid snail ingredients.`,
          `Add a leave-on BHA: Paula's Choice 2% Liquid ([Paula's Choice](${PC_BHA}); [Amazon](${PC_BHA_AMZ})) or The Ordinary Salicylic Acid 2% ([Amazon](${TO_BHA})).`,
          `${shopLine("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)}. Oil-aware seal after essence.`,
        ],
      },
      {
        heading: "Acne routine shape",
        paragraphs: [
          "Cleanse → optional snail essence → BHA or BP treatment → moisturizer → SPF.",
          "Use the [routine builder](/tools/routine-builder) and [quiz](/quiz) if body and face acne both show up — see also [body and back acne](/guides/body-and-back-acne-routine).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clean-budget",
        title: "The Gentle Clarifier",
        blurb: "Gentler acne-leaning path.",
      },
    ],
    relatedGuides: [
      {
        slug: "is-cosrx-snail-mucin-worth-it",
        label: "Is COSRX Snail Mucin worth it?",
      },
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "body-and-back-acne-routine",
        label: "Body and back acne routine",
      },
      { slug: "teen-skincare-routine", label: "Teen skincare routine" },
    ],
    faqs: [
      {
        question: "Does snail mucin clear acne?",
        answer:
          "Treat it as hydration. Congestion still needs a leave-on treatment and solid SPF habits.",
      },
      {
        question: "Is the low-pH cleanser enough treatment?",
        answer:
          "No. Cleansers rinse off. Keep a leave-on BHA or BP in the routine if pores are the goal.",
      },
    ],
  },
  {
    slug: "best-inkey-list-products-for-beginners",
    title: "Best The Inkey List products for beginners",
    description:
      "A beginner Inkey List shortlist: niacinamide, hyaluronic acid, vitamin C, and a cautious retinol eye option — with slow introduction rules.",
    eyebrow: "Brand guide",
    intro: `The Inkey List is built for ingredient-first beginners. Buy one goal at a time. Verify textures in store or on Dermstore when Amazon stock shifts, and keep SPF daily.`,
    quickPicks: [
      pick("Serum", "The Inkey List", "10% Niacinamide Serum", "Oil-look and uneven tone support.", INKEY_NIAC),
      pick("Serum", "The Inkey List", "Hyaluronic Acid Serum", "Damp-skin hydration layer.", INKEY_HA),
      pick("Serum", "The Inkey List", "15% Vitamin C + EGF Serum", "Morning brightening lane after SPF habits exist.", INKEY_VITC),
      pick("Eye", "The Inkey List", "Retinol Eye Cream", "Optional eye-area retinol — go slow.", INKEY_RET),
    ],
    sections: [
      {
        heading: "Beginner Inkey picks",
        paragraphs: [
          `${shopLine("The Inkey List 10% Niacinamide Serum", INKEY_NIAC)}. Lightweight oil-control serum; compare with [Ordinary niacinamide](/guides/is-the-ordinary-niacinamide-worth-it).`,
          `The Inkey List Hyaluronic Acid Serum ([Dermstore search](${INKEY_HA})). Use on damp skin under moisturizer.`,
          `The Inkey List 15% Vitamin C + EGF Serum ([Dermstore search](${INKEY_VITC})). Morning option — patch test and wear SPF.`,
          `The Inkey List Retinol Eye Cream ([Dermstore search](${INKEY_RET})). Tiny amount a few nights a week after basics are boring.`,
          `Seal with a plain cream such as ${shopLine("The Ordinary NMF + HA", TO_NMF)} or ${shopLine("CeraVe PM", CERAVE_PM)}.`,
        ],
      },
      {
        heading: "Beginner pacing",
        paragraphs: [
          "One new Inkey bottle every one to two weeks.",
          "Check mixes in the [ingredient checker](/tools/ingredient-checker) and order in the [routine builder](/tools/routine-builder).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "Balanced starter path",
        blurb: "Fits an ingredient-first beginner shelf.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-niacinamide-serum-for-beginners",
        label: "Best niacinamide serum for beginners",
      },
      {
        slug: "best-vitamin-c-serum-for-beginners",
        label: "Best vitamin C serum for beginners",
      },
      {
        slug: "minimalist-3-step-skincare-routine",
        label: "Minimalist 3-step skincare routine",
      },
    ],
    faqs: [
      {
        question: "Is Inkey better than The Ordinary for beginners?",
        answer:
          "Both can work. Choose based on texture preference and what you will actually finish — not brand loyalty.",
      },
      {
        question: "Can I use Inkey vitamin C and niacinamide together?",
        answer:
          "Many people do. If you flush easily, use vitamin C in the morning and niacinamide at night until you know your tolerance.",
      },
    ],
  },
  {
    slug: "best-drugstore-brands-for-sensitive-skin",
    title: "Best drugstore brands for sensitive skin",
    description:
      "A practical drugstore map for sensitive skin: CeraVe, La Roche-Posay, Vanicream, and Neutrogena — what each brand is for, with product examples.",
    eyebrow: "Brand guide",
    intro: `Sensitive skin usually needs fragrance-free basics from a few reliable drugstore brands — not twelve new serums. Here is how CeraVe, La Roche-Posay, Vanicream, and Neutrogena typically fit, with links to deeper brand pages and the [quiz](/quiz).`,
    quickPicks: [
      pick("Cleanser", "Vanicream", "Gentle Facial Cleanser", "Ultra-minimal cleanse when everything stings.", VANICREAM),
      pick("Moisturizer", "CeraVe", "Moisturizing Cream", "Ceramide cream for dry sensitive patches.", CERAVE_CREAM),
      pick("Moisturizer", "La Roche-Posay", "Toleriane Double Repair", "Lighter face lotion alternative.", LRP_TOLERIANE),
      pick("Moisturizer", "Neutrogena", "Hydro Boost Water Gel", "Gel moisture when creams feel heavy.", HYDRO_BOOST),
    ],
    sections: [
      {
        heading: "Brand map",
        paragraphs: [
          `**CeraVe** — ceramides and straightforward cleansers. Start with ${shopLine("Hydrating Cleanser", CERAVE_HYDRATING)} and ${shopLine("Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)}. See [best CeraVe for dry skin](/guides/best-cerave-products-for-dry-skin).`,
          `**La Roche-Posay** — Toleriane for lighter face moisture (${shopLine("Double Repair", LRP_TOLERIANE)}) and ${shopLine("Cicaplast Balm B5", LRP_CICAPLAST)} for angry dry patches. See [best LRP for sensitive skin](/guides/best-la-roche-posay-products-for-sensitive-skin), plus shortlists for [rosacea](/guides/best-la-roche-posay-products-for-rosacea), [dry](/guides/best-la-roche-posay-products-for-dry-skin), [oily](/guides/best-la-roche-posay-products-for-oily-skin), and [acne](/guides/best-la-roche-posay-products-for-acne).`,
          `**Vanicream** — ${shopLine("Gentle Facial Cleanser", VANICREAM)} when you want almost nothing else in the bottle.`,
          `**Neutrogena** — ${shopLine("Hydro Boost Water Gel", HYDRO_BOOST)} when you need gel texture; see [is Hydro Boost worth it](/guides/is-neutrogena-hydro-boost-worth-it).`,
          `Morning SPF still matters: ${shopLine("CeraVe Hydrating Mineral SPF 30", CERAVE_MINERAL)} or ${shopLine("EltaMD UV Clear", ELTAMD)}.`,
        ],
      },
      {
        heading: "How to choose among them",
        paragraphs: [
          "Very dry and tight → CeraVe cream. Combination sensitive → Toleriane. Everything burns → Vanicream cleanse + plain cream.",
          "Compare moisturizers in [CeraVe vs La Roche-Posay](/guides/cerave-vs-la-roche-posay-moisturizer).",
          "Build order with the [routine builder](/tools/routine-builder).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Calm sensitive path",
        blurb: "Drugstore-friendly sensitive base.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-la-roche-posay-products-for-rosacea",
        label: "Best La Roche-Posay products for rosacea",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay products for dry skin",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free routine for sensitive skin",
      },
      {
        slug: "best-gentle-cleanser-for-sensitive-skin",
        label: "Best gentle cleanser for sensitive skin",
      },
      { slug: "best-drugstore-skincare-in-canada", label: "Best drugstore skincare in Canada" },
      { slug: "best-sunscreens-you-can-buy-in-canada", label: "Best sunscreens you can buy in Canada" },
      { slug: "skincare-routine-under-25", label: "Skincare routine under $25" },
      { slug: "pregnancy-safe-skincare-routine", label: "Pregnancy-safe skincare routine" },
      { slug: "is-la-roche-posay-toleriane-worth-it", label: "Is Toleriane worth it?" },
    ],
    faqs: [
      {
        question: "Is one drugstore brand enough?",
        answer:
          "Yes. Mixing every sensitive brand at once makes it harder to spot triggers. Stick to one cleanse + one cream + SPF first.",
      },
      {
        question: "Are drugstore brands weaker than prestige?",
        answer:
          "Not by default. For sensitive basics, ceramides, glycerin, and fragrance-free formulas matter more than prestige pricing.",
      },
    ],
  },
  {
    slug: "best-supergoop-sunscreens-by-skin-type",
    title: "Best Supergoop Sunscreens by Skin Type",
    description:
      "A GlowGuide shortlist of real Supergoop face SPFs by skin type: oily and acne-prone, dry, sensitive, combination, and deeper tones that hate white cast — with verified Rakuten shop links.",
    eyebrow: "Brand guide",
    intro: `Supergoop is easiest to shop when you match finish to skin type instead of buying every viral tube. This hub maps oily and acne-prone, dry, sensitive or redness-prone, combination, and deeper skin tones that need low white cast — using live Supergoop product pages through our Rakuten affiliate helper. Narrow texture further with the [sunscreen finder](/tools/sunscreen-finder), compare Unseen vs Anthelios in our [side-by-side](/guides/supergoop-unseen-vs-la-roche-posay-anthelios), or take the [skin quiz](/quiz) for a full routine around SPF.`,
    quickPicks: [
      pick(
        "Oily / acne-prone",
        "Supergoop!",
        "Unseen Sunscreen SPF 50",
        "Clear, primer-like gel with no white cast for shiny and makeup days.",
        SUPERGOOP_UNSEEN,
      ),
      pick(
        "Dry",
        "Supergoop!",
        "Glowscreen SPF 40",
        "Dewy, hydrating tinted primer-SPF when matte gels feel chalky.",
        SUPERGOOP_GLOWSCREEN,
      ),
      pick(
        "Sensitive",
        "Supergoop!",
        "Mineral Mattescreen SPF 40",
        "Mineral matte primer-SPF when chemical filters sting.",
        SUPERGOOP_MATTE,
      ),
      pick(
        "Combination",
        "Supergoop!",
        "Unseen Sunscreen SPF 50",
        "One invisible finish that works across oily T-zone and drier cheeks for many faces.",
        SUPERGOOP_UNSEEN,
      ),
      pick(
        "Deeper tones",
        "Supergoop!",
        "Protec(tint) Daily Skin Tint SPF 50",
        "Sheer skin tint SPF with shade range when chalky mineral cast is the blocker.",
        SUPERGOOP_PROTECTINT,
      ),
    ],
    sections: [
      {
        heading: "Oily and acne-prone skin",
        paragraphs: [
          `${shopSupergoop("Supergoop Unseen Sunscreen SPF 50", SUPERGOOP_UNSEEN)}. Clear gel, primer-like slip, and no white cast — the finish oily and makeup-heavy faces usually rebuy. Patch test if silicones or chemical filters already bother you. Deep dive: [Supergoop Unseen for oily skin](/guides/supergoop-unseen-sunscreen-for-oily-skin).`,
          `${shopSupergoop("Supergoop Mineral Mattescreen SPF 40", SUPERGOOP_MATTE)}. Matte mineral primer-SPF when you want oil control and a physical-filter lane instead of Unseen.`,
          "Keep moisture oil-free under SPF. See [best sunscreen for oily skin](/guides/best-sunscreen-for-oily-skin) and [best sunscreen for acne-prone skin](/guides/best-sunscreen-for-acne-prone-skin) for non-Supergoop backups.",
        ],
      },
      {
        heading: "Dry skin",
        paragraphs: [
          `${shopSupergoop("Supergoop Glowscreen SPF 40", SUPERGOOP_GLOWSCREEN)}. Dewy, hydrating tinted SPF-primer that feels less chalky than matte gels on tight cheeks. Moisturizer first, then Glowscreen.`,
          `${shopSupergoop("Supergoop PLAY Everyday Lotion SPF 50", SUPERGOOP_PLAY)}. Creamier face-and-body lotion when you want cushion without a makeup-primer finish.`,
          "If Glowscreen’s glow is too much, pair a richer cream with a lighter facial SPF from [best sunscreen for dry skin](/guides/best-sunscreen-for-dry-skin).",
        ],
      },
      {
        heading: "Sensitive and redness-prone skin",
        paragraphs: [
          `${shopSupergoop("Supergoop Mineral Mattescreen SPF 40", SUPERGOOP_MATTE)}. Start here when chemical filters sting — mineral filters sit on top of skin for many reactive faces. Introduce on the jaw first.`,
          "Unseen can feel elegant but is not the default for redness-prone skin that already reacts to chemical SPF. Prefer mineral, keep the rest of the shelf boring, and compare filters in [mineral vs chemical sunscreen for sensitive skin](/guides/mineral-vs-chemical-sunscreen-for-sensitive-skin).",
          "EltaMD UV Clear and other drugstore mineral options remain honest backups when Supergoop’s mineral finish does not agree with you.",
        ],
      },
      {
        heading: "Combination skin",
        paragraphs: [
          `${shopSupergoop("Supergoop Unseen Sunscreen SPF 50", SUPERGOOP_UNSEEN)}. One invisible layer across T-zone shine and drier cheeks beats juggling two SPFs for most combination routines.`,
          `Zone if needed: thinner Unseen on the T-zone, or swap cheeks to ${shopSupergoop("Glowscreen SPF 40", SUPERGOOP_GLOWSCREEN)} on very dry mornings.`,
          "Match moisturizer amount by zone — see [best moisturizer for combination skin](/guides/best-moisturizer-for-combination-skin) and the [combination skin routine](/guides/combination-skin-routine).",
        ],
      },
      {
        heading: "Deeper skin tones (no white cast)",
        paragraphs: [
          `${shopSupergoop("Supergoop Unseen Sunscreen SPF 50", SUPERGOOP_UNSEEN)}. Clear gel with effectively no white cast — the simplest daily path when chalky mineral SPF is why you skip.`,
          `${shopSupergoop("Supergoop Protec(tint) Daily Skin Tint SPF 50", SUPERGOOP_PROTECTINT)}. Sheer tinted SPF with a shade range when you want evening plus protection without a gray cast.`,
          `${shopSupergoop("Supergoop Glowscreen SPF 40", SUPERGOOP_GLOWSCREEN)}. Tinted glow-primer SPF; match the shade in daylight. For more tinted options outside Supergoop, see [best tinted sunscreen](/guides/best-tinted-sunscreen).`,
        ],
      },
      {
        heading: "How to choose in 30 seconds",
        paragraphs: [
          "Oily / makeup / hate cast → Unseen. Dry / want glow → Glowscreen. Chemical filters sting → Mineral Mattescreen. Need a sheer tint match → Protec(tint). Body or beach lotion feel → PLAY Everyday.",
          "Worth-it framing for the viral clear gel: [Is Supergoop Unseen worth it?](/guides/is-supergoop-unseen-sunscreen-worth-it).",
          "Replace aged SPF with help from [how long does sunscreen last](/guides/how-long-does-sunscreen-last).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Oil-aware path that still ends with a wearable face SPF.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Cream-forward mornings that need a hydrating SPF finish.",
      },
      {
        id: "combo-dullness-clinical",
        title: "Combination clinical path",
        blurb: "When oily zones and dullness share the same face.",
      },
    ],
    relatedGuides: [
      {
        slug: "supergoop-unseen-sunscreen-for-oily-skin",
        label: "Supergoop Unseen for oily skin",
      },
      {
        slug: "is-supergoop-unseen-sunscreen-worth-it",
        label: "Is Supergoop Unseen worth it?",
      },
      {
        slug: "supergoop-unseen-vs-la-roche-posay-anthelios",
        label: "Supergoop Unseen vs Anthelios",
      },
      {
        slug: "best-sunscreen-for-oily-skin",
        label: "Best sunscreen for oily skin",
      },
      {
        slug: "best-sunscreen-for-acne-prone-skin",
        label: "Best sunscreen for acne-prone skin",
      },
      {
        slug: "best-sunscreen-for-dry-skin",
        label: "Best sunscreen for dry skin",
      },
      {
        slug: "best-tinted-sunscreen",
        label: "Best tinted sunscreen",
      },
      {
        slug: "best-mineral-sunscreen-for-sensitive-skin",
        label: "Best mineral sunscreen for sensitive skin",
      },
      {
        slug: "best-sunscreen-for-dark-spots",
        label: "Best sunscreen for dark spots",
      },
    ],
    faqs: [
      {
        question: "What is the best Supergoop sunscreen for oily skin?",
        answer:
          "Unseen Sunscreen SPF 50 is the usual pick for oily and makeup days because it is a clear gel with a primer-like finish and no white cast. Choose Mineral Mattescreen if you need a mineral, matte lane instead.",
      },
      {
        question: "Which Supergoop sunscreen is best for dry skin?",
        answer:
          "Glowscreen SPF 40 is the more hydrating, dewy direction. PLAY Everyday Lotion SPF 50 is creamier if you want lotion cushion rather than a glow primer.",
      },
      {
        question: "Can sensitive skin use Supergoop Unseen?",
        answer:
          "Only if chemical filters already agree with you. Redness-prone faces often do better starting with Mineral Mattescreen or another mineral SPF, then patch testing Unseen later.",
      },
      {
        question: "Which Supergoop SPF has no white cast on deeper skin tones?",
        answer:
          "Unseen is clear, so it avoids chalky cast. For sheer coverage, Protec(tint) Daily Skin Tint SPF 50 or a matched Glowscreen shade are better than untinted mineral creams.",
      },
      {
        question: "Do I need a different Supergoop for combination skin?",
        answer:
          "Most combination faces can use Unseen as one all-over SPF. Zone with Glowscreen on dry cheeks only if the T-zone stays comfortable with Unseen alone.",
      },
    ],
  },
];
