import type { Guide, GuideShopProduct } from "@/data/guides";
import {
  amazonCaUrl,
  amazonUrl,
  canadaOptionForAsin,
  cjPaulasChoiceUrl,
} from "@/lib/affiliate";

const TO_NIAC = amazonUrl("B01MDTVZTZ");
const TO_NIAC_CA = amazonCaUrl("B01MDTVZTZ");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_HA_CA = amazonCaUrl("B01MYEZPC8");
const TO_BHA = amazonUrl("B09NGJ1PRP");
const TO_AZE = amazonUrl("B06WD5J8KY");
const TO_NMF = amazonUrl("B07N74F8NP");
const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_HYDRATING_CA = amazonCaUrl("B01MSSDEPK");
const CERAVE_FOAMING = amazonUrl("B00NQ3463K");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_CREAM_CA = amazonCaUrl("B087GNBPXT");
const CERAVE_PM = amazonUrl("B00365DABC");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const CERAVE_RET = amazonUrl("B09NM9TFF2");
const CERAVE_RET_CA =
  canadaOptionForAsin("B09NM9TFF2")?.url ?? amazonCaUrl("B09NM9TFF2");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);

const DISCLOSURE =
  "Affiliate disclosure: product links may earn us a commission through Amazon Associates (US tag glowguidelove-20; CA tag glowguidelo0a-20 where linked) and Paula's Choice (CJ). The price you pay stays the same. Any dollar figures below are approximate as of Dec 2026 — always check the retailer before you buy.";

function pick(
  category: string,
  brand: string,
  name: string,
  reason: string,
  affiliateUrl: string,
  canadaAffiliateUrl?: string,
): GuideShopProduct {
  return { category, brand, name, reason, affiliateUrl, canadaAffiliateUrl };
}

function shopLine(label: string, url: string, ca?: string): string {
  if (ca) return `${label} ([Amazon](${url}); [Amazon.ca](${ca}))`;
  return `${label} ([Amazon](${url}))`;
}

/** Budget routine guides with skin-type variants. */
export const budgetGuides: Guide[] = [
  {
    slug: "skincare-routine-under-25",
    title: "Skincare routine under $25",
    description:
      "A realistic under-$25 starter stack with acne-prone, dry, oily, and sensitive variants — cleanser plus one treatment or cream, using real drugstore products.",
    eyebrow: "Budget",
    intro: `Under $25 usually means cleanser + one hero product first — not a full luxury four-step. Add moisturizer and SPF as the next purchases. Check the [routine builder](/tools/routine-builder) for order, rough out spend in the [routine cost calculator](/tools/routine-cost-calculator), and take the [quiz](/quiz) when you are ready for a matched set. For a fuller budget map see [skincare routine under $50](/guides/skincare-routine-under-50).`,
    quickPicks: [
      pick(
        "Cleanser",
        "CeraVe",
        "Hydrating Facial Cleanser",
        "Fragrance-free wash that stretches across skin types.",
        CERAVE_HYDRATING,
        CERAVE_HYDRATING_CA,
      ),
      pick(
        "Serum",
        "The Ordinary",
        "Niacinamide 10% + Zinc 1%",
        "Often about $6–$7 — the cheapest useful active for many faces.",
        TO_NIAC,
        TO_NIAC_CA,
      ),
      pick(
        "Moisturizer",
        "The Ordinary",
        "Natural Moisturizing Factors + HA",
        "Budget cream when the cleanser was your other spend.",
        TO_NMF,
      ),
    ],
    sections: [
      {
        heading: "What “under $25” can realistically buy",
        paragraphs: [
          "A full cleanser + serum + cream + SPF kit usually exceeds $25 at US drugstore shelves. Treat this page as a first purchase plan: pick a cleanser and one treatment or cream, then add SPF next paycheck.",
          "The Ordinary Niacinamide 10% + Zinc 1% is often about $6–$7 for 30 ml on Amazon.com; Amazon.ca was about CAD $6.60 as of Dec 2026.",
          "Cross-shop Canada-friendly staples in [best drugstore skincare in Canada](/guides/best-drugstore-skincare-in-canada).",
        ],
      },
      {
        heading: "Acne-prone (under $25 start)",
        paragraphs: [
          `${shopLine("CeraVe Foaming Facial Cleanser", CERAVE_FOAMING)} or a gentle wash you already own.`,
          `${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)} a few nights a week — or niacinamide first if your barrier is angry (${shopLine("Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)}).`,
          "Moisturizer and SPF are the next two buys — see [acne skincare routine](/guides/acne-skincare-routine) and [best The Ordinary for acne](/guides/best-the-ordinary-products-for-acne).",
        ],
      },
      {
        heading: "Dry skin (under $25 start)",
        paragraphs: [
          `${shopLine("CeraVe Hydrating Facial Cleanser", CERAVE_HYDRATING, CERAVE_HYDRATING_CA)}.`,
          `${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)} on damp skin, or jump straight to ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} if cream is the only gap.`,
          "More dry-skin structure: [dry skin routine](/guides/dry-skin-routine) and [best CeraVe for dry skin](/guides/best-cerave-products-for-dry-skin).",
        ],
      },
      {
        heading: "Oily skin (under $25 start)",
        paragraphs: [
          `${shopLine("CeraVe Foaming Facial Cleanser", CERAVE_FOAMING)}.`,
          `${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)} morning and/or night before a light lotion.`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)} if you still need a cream under $25 after the serum.`,
          "Shine-focused habits: [oily skin routine](/guides/oily-skin-routine).",
        ],
      },
      {
        heading: "Sensitive skin (under $25 start)",
        paragraphs: [
          `${shopLine("Vanicream Gentle Facial Cleanser", VANICREAM)} or CeraVe Hydrating.`,
          `Skip new acids. Seal with ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} or ${shopLine("La Roche-Posay Toleriane Double Repair", LRP_TOLERIANE)}.`,
          "More options: [fragrance-free routine for sensitive skin](/guides/fragrance-free-skincare-routine-for-sensitive-skin) and [best drugstore brands for sensitive skin](/guides/best-drugstore-brands-for-sensitive-skin).",
        ],
      },
      {
        heading: "What to buy next",
        paragraphs: [
          "SPF is the step that protects every other purchase — [best sunscreens you can buy in Canada](/guides/best-sunscreens-you-can-buy-in-canada) if you shop north of the border, or [best sunscreen for oily skin](/guides/best-sunscreen-for-oily-skin).",
          "When the budget opens to ~$50, use [skincare routine under $50](/guides/skincare-routine-under-50).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Quiz-matched budget set when you are ready for four steps.",
      },
    ],
    relatedGuides: [
      {
        slug: "skincare-routine-under-50",
        label: "Skincare routine under $50",
      },
      {
        slug: "skincare-routine-under-50",
        label: "Skincare routine under $50",
      },
      {
        slug: "minimalist-3-step-skincare-routine",
        label: "Minimalist 3-step skincare routine",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-drugstore-skincare-in-canada",
        label: "Best drugstore skincare in Canada",
      },
      { slug: "skincare-routine-for-men", label: "Skincare routine for men" },
    ],
    faqs: [
      {
        question: "Can I get cleanser, serum, cream, and SPF for under $25?",
        answer:
          "Rarely at once without minis or sales. This guide prioritizes cleanser + one treatment first, then moisturizer and SPF as the next buys.",
      },
      {
        question: "Are the dollar amounts guarantees?",
        answer:
          "No. Figures are approximate as of Dec 2026 and vary by retailer and size.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent acne, rashes, or burning need a clinician — not a cheaper bottle.",
      },
    ],
  },
  {
    slug: "skincare-routine-under-50",
    title: "Skincare routine under $50",
    description:
      "A full drugstore under-$50 routine with priced roles, AM/PM order, and acne-prone, dry, oily, and sensitive variants — real CeraVe and The Ordinary products, honest cart math.",
    eyebrow: "Budget",
    intro: `Fifty dollars is enough for a complete drugstore routine — cleanser, one treatment, moisturizer, and a basic SPF — if you stay in The Ordinary and CeraVe price band and resist prestige sunscreen. This GlowGuide page is the merged under-$50 / drugstore plan: priced roles first, then an AM/PM table, then skin-type swaps so you are not hunting a separate “drugstore routine” article. Dollar figures below are approximate US shelf or Amazon ranges as of Dec 2026 (CAD notes called out where Amazon.ca helps); always total your live cart. Use the [routine builder](/tools/routine-builder) for order, the [routine cost calculator](/tools/routine-cost-calculator) to sanity-check spend, and the [quiz](/quiz) for a matched profile. Tighter first paycheck? Start with [skincare routine under $25](/guides/skincare-routine-under-25) and add SPF next.`,
    quickPicks: [
      pick(
        "Cleanser",
        "CeraVe",
        "Hydrating Facial Cleanser",
        "Daily wash for most skin types.",
        CERAVE_HYDRATING,
        CERAVE_HYDRATING_CA,
      ),
      pick(
        "Treatment",
        "The Ordinary",
        "Niacinamide 10% + Zinc 1%",
        "Oil and pore look without a $40 serum.",
        TO_NIAC,
        TO_NIAC_CA,
      ),
      pick(
        "Moisturizer",
        "CeraVe",
        "PM Facial Moisturizing Lotion",
        "Light ceramide lotion under SPF.",
        CERAVE_PM,
      ),
      pick(
        "SPF",
        "CeraVe",
        "Hydrating Mineral Sunscreen SPF 30",
        "Drugstore mineral SPF to finish the set.",
        CERAVE_MINERAL,
      ),
    ],
    sections: [
      {
        heading: "Priced roles: where the $50 should go",
        paragraphs: [
          `Spend first on sunscreen and a moisturizer you will finish — skipping cream to “afford” a fifth serum usually means irritation and repurchase. Keep cleanser boring and pick one leave-on treatment, not three. The sample core stack is ${shopLine("CeraVe Hydrating Facial Cleanser", CERAVE_HYDRATING, CERAVE_HYDRATING_CA)} + ${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)} + ${shopLine("CeraVe PM lotion", CERAVE_PM)} + ${shopLine("CeraVe Hydrating Mineral SPF 30", CERAVE_MINERAL)}. On sale weeks that cart often lands near or under $50 before tax; on full-price weeks SPF is the item that blows the ceiling, so size-down SPF before you upgrade serum.`,
        ],
        table: {
          caption:
            "Role-based budget map for a drugstore under-$50 routine. USD ballparks as of Dec 2026 — confirm live prices before you buy.",
          headers: [
            "Role",
            "Job in the routine",
            "Sample product",
            "Approx. USD",
            "Budget tip",
          ],
          rows: [
            [
              "Cleanser",
              "Remove SPF, oil, and day’s buildup without stripping",
              "CeraVe Hydrating or Foaming",
              "$12–$16",
              "Larger bottle = lower cost per wash",
            ],
            [
              "Treatment",
              "One leave-on goal (oil look, marks, or texture)",
              "Ordinary Niacinamide 10% + Zinc 1%",
              "$6–$8",
              "Cheapest useful active for many faces",
            ],
            [
              "Moisturizer",
              "Seal water and buffer actives",
              "CeraVe PM or Moisturizing Cream",
              "$12–$18",
              "Do not skip to “save” for a second serum",
            ],
            [
              "SPF",
              "Morning UV protection — non-negotiable",
              "CeraVe Hydrating Mineral SPF 30",
              "$12–$18",
              "If over budget, keep drugstore mineral; skip prestige SPF",
            ],
          ],
        },
      },
      {
        heading: "AM / PM order for the core stack",
        paragraphs: [
          "Thin to thick: cleanse, treatment, moisturizer, sunscreen last in the morning. At night, drop SPF and keep one treatment — niacinamide most nights is enough in month one. Retinol or BHA waits until the barrier feels boring.",
        ],
        table: {
          caption:
            "Sample under-$50 AM/PM using the core drugstore stack. Lower frequency if you sting, peel, or flush.",
          headers: ["Step", "Morning", "Night", "Notes"],
          rows: [
            [
              "1. Cleanse",
              "Water rinse or CeraVe Hydrating",
              "CeraVe Hydrating or Foaming",
              "Foam if oily; hydrating if dry/sensitive",
            ],
            [
              "2. Treatment",
              "Optional: Ordinary niacinamide",
              "Ordinary niacinamide (most nights)",
              "One active only in week one",
            ],
            [
              "3. Moisturizer",
              "CeraVe PM (light) or cream",
              "CeraVe PM or Moisturizing Cream",
              "Cream on dry cheeks; lotion if makeup follows",
            ],
            [
              "4. SPF",
              "CeraVe mineral SPF 30 (or other drugstore SPF 30+)",
              "—",
              "Every morning, including cloudy commute days",
            ],
          ],
        },
      },
      {
        heading: "Acne-prone variant",
        paragraphs: [
          `Swap the nightly treatment to ${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)} a few nights a week, or ${shopLine("Azelaic Acid Suspension 10%", TO_AZE)} when flat marks and leftover bumps bother you more than clogged pores. Do not run BHA and azelaic at full strength on the same night in week one.`,
          `Keep ${shopLine("CeraVe Foaming Facial Cleanser", CERAVE_FOAMING)} and a light lotion (${shopLine("CeraVe PM", CERAVE_PM)}) so the acid has a buffer. Optional later step-up: Paula's Choice 2% BHA ([Paula's Choice](${PC_BHA})) — that bottle alone can push a strict $50 total if you add it before SPF is covered.`,
          "More depth: [acne skincare routine](/guides/acne-skincare-routine), [best CeraVe for oily acne-prone skin](/guides/best-cerave-products-for-oily-acne-prone-skin), [best The Ordinary for acne](/guides/best-the-ordinary-products-for-acne).",
        ],
      },
      {
        heading: "Dry skin variant",
        paragraphs: [
          `${shopLine("CeraVe Hydrating Cleanser", CERAVE_HYDRATING, CERAVE_HYDRATING_CA)} → optional ${shopLine("Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)} on damp skin → ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} → mineral SPF. The cream tub often replaces CeraVe PM entirely in winter.`,
          `If the cart still has room after cleanser, cream, and SPF, ${shopLine("CeraVe Resurfacing Retinol Serum", CERAVE_RET, CERAVE_RET_CA)} a few nights a week is the drugstore night step-up (about CAD $25–$26 on Amazon.ca as of Dec 2026 — that CAD price can exceed a strict USD $50 plan if you also buy full-size SPF the same day, so sequence purchases).`,
          "See [dry skin routine](/guides/dry-skin-routine) and [winter skincare for dry skin](/guides/winter-skincare-routine-for-dry-skin).",
        ],
      },
      {
        heading: "Oily skin variant",
        paragraphs: [
          "Foam cleanse → Ordinary niacinamide → light lotion → mineral or fluid drugstore SPF. The goal is oil control without stripping: squeaky-clean twice a day often means more shine by afternoon.",
          "Avoid stacking BHA every night on day one. If pores are the main complaint, niacinamide first for two weeks, then add salicylic a few nights — not both at once. Depth: [oily skin routine](/guides/oily-skin-routine) and [niacinamide for oily skin](/guides/niacinamide-for-oily-skin-and-pores).",
        ],
      },
      {
        heading: "Sensitive skin variant",
        paragraphs: [
          `${shopLine("Vanicream cleanser", VANICREAM)} or CeraVe Hydrating → no new acids in week one → ${shopLine("Toleriane Double Repair", LRP_TOLERIANE)} or CeraVe cream → mineral SPF. Fragrance-free and short ingredient lists beat “soothing” scented kits that sit beside them on the drugstore end-cap.`,
          "Pause retinoids until the face feels calm for two unbroken weeks. More: [fragrance-free sensitive routine](/guides/fragrance-free-skincare-routine-for-sensitive-skin), [best La Roche-Posay for sensitive skin](/guides/best-la-roche-posay-products-for-sensitive-skin), [drugstore brands for sensitive skin](/guides/best-drugstore-brands-for-sensitive-skin).",
        ],
      },
      {
        heading: "Stretch the same bottles further",
        paragraphs: [
          "Finish what you open before buying backups. A half-used niacinamide plus a new “better” serum is how under-$50 turns into under-$80 with nothing finished. Log open dates in the [expiry checker](/tools/expiry-checker) so you are not tossing cream you could still use.",
          "Sales calendars that actually move drugstore prices: [Boxing Day skincare sales 2026](/guides/boxing-day-skincare-sales-2026) and [after-Christmas sales](/guides/after-christmas-skincare-sales-2026). Canadian shoppers can cross-check the same CeraVe / Ordinary SKUs on [best drugstore skincare in Canada](/guides/best-drugstore-skincare-in-canada).",
          "Brand shortlists that stay in this price lane: [best The Ordinary for beginners](/guides/best-the-ordinary-products-for-beginners), [minimalist 3-step routine](/guides/minimalist-3-step-skincare-routine) if four steps still feels like too many bottles on the sink.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Quiz budget routine — cleanser, niacinamide, cream, SPF.",
      },
      {
        id: "oily-acne-clinical-budget",
        title: "Breakout Fighter",
        blurb: "When under-$50 also needs a BHA path.",
      },
    ],
    relatedGuides: [
      {
        slug: "skincare-routine-under-25",
        label: "Skincare routine under $25",
      },
      {
        slug: "minimalist-3-step-skincare-routine",
        label: "Minimalist 3-step skincare routine",
      },
      {
        slug: "best-drugstore-skincare-in-canada",
        label: "Best drugstore skincare in Canada",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-drugstore-brands-for-sensitive-skin",
        label: "Best drugstore brands for sensitive skin",
      },
    ],
    faqs: [
      {
        question: "Is this the drugstore routine page too?",
        answer:
          "Yes. GlowGuide keeps the full drugstore under-$50 plan here — priced roles, AM/PM table, and skin-type variants — instead of splitting a separate drugstore-routine URL. Canadian shelf hunting still lives on [best drugstore skincare in Canada](/guides/best-drugstore-skincare-in-canada).",
      },
      {
        question: "Will my cart really stay under $50?",
        answer:
          "Only if you stick to drugstore sizes, one treatment, and skip prestige SPF. Add tax and shipping in your head, then total the live cart — sale prices and bottle sizes move every week.",
      },
      {
        question: "Should I buy retinol on a tight budget?",
        answer:
          "Only after cleanser, moisturizer, and SPF are covered. A cheap retinoid you abandon after one irritated week wastes more money than waiting a paycheck.",
      },
      {
        question: "Can I use The Ordinary NMF instead of CeraVe PM?",
        answer:
          "Yes if you already own it or find it cheaper. The role is a light cream seal — brand loyalty matters less than finishing the bottle and wearing SPF.",
      },
      {
        question: "What if $50 only covers three products right now?",
        answer:
          "Buy cleanser + moisturizer + SPF first. Add niacinamide on the next shopping trip. Three consistent steps beat four half-used actives — see [under $25](/guides/skincare-routine-under-25) for a two-product start.",
      },
      {
        question: "Do I need different products for morning and night?",
        answer:
          "Not on this budget. Same cleanser and moisturizer both times; treatment optional in the morning; SPF morning only. Night is when you add BHA or retinol later — not a second full kit.",
      },
    ],
  },
];
