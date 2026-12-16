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
        slug: "drugstore-skincare-routine",
        label: "Drugstore skincare routine (under $50 classic)",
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
      { slug: "simple-skincare-routine-for-men-beginners", label: "Simple skincare for men beginners" },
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
      "A four-step under-$50 routine with acne-prone, dry, oily, and sensitive variants — real drugstore products, honest budget math, links to the quiz and routine builder.",
    eyebrow: "Budget",
    intro: `Around $50 you can usually cover cleanser, one treatment, moisturizer, and a basic SPF if you stay at The Ordinary / CeraVe price tier. Use the [routine builder](/tools/routine-builder) for AM/PM order, the [routine cost calculator](/tools/routine-cost-calculator) to sanity-check the cart, and the [quiz](/quiz) for a matched profile. Tighter budget? Start with [skincare routine under $25](/guides/skincare-routine-under-25).`,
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
        heading: "The core under-$50 stack",
        paragraphs: [
          "Aim for four steps: cleanser → treatment → moisturizer → SPF. Skipping moisturizer to “save” usually backfires.",
          `${shopLine("CeraVe Hydrating Facial Cleanser", CERAVE_HYDRATING, CERAVE_HYDRATING_CA)}, ${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)}, ${shopLine("CeraVe PM lotion", CERAVE_PM)}, and ${shopLine("CeraVe Hydrating Mineral SPF 30", CERAVE_MINERAL)} is a sample stack in the drugstore price band — check live totals before you buy.`,
          "Our older overview still lives at [drugstore skincare routine](/guides/drugstore-skincare-routine); this page adds skin-type variants.",
        ],
      },
      {
        heading: "Acne-prone variant",
        paragraphs: [
          `Swap the treatment to ${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)} a few nights a week, or ${shopLine("Azelaic Acid Suspension 10%", TO_AZE)} if marks and texture bother you more than clogged pores.`,
          `Keep ${shopLine("CeraVe Foaming Facial Cleanser", CERAVE_FOAMING)} and a light lotion (${shopLine("CeraVe PM", CERAVE_PM)}).`,
          `Optional step-up later: Paula's Choice 2% BHA ([Paula's Choice](${PC_BHA})) — often above a strict $50 total if you add it too early.`,
          "Read more: [acne skincare routine](/guides/acne-skincare-routine), [best CeraVe for oily acne-prone skin](/guides/best-cerave-products-for-oily-acne-prone-skin).",
        ],
      },
      {
        heading: "Dry skin variant",
        paragraphs: [
          `${shopLine("CeraVe Hydrating Cleanser", CERAVE_HYDRATING, CERAVE_HYDRATING_CA)} → optional ${shopLine("Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)} → ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} → mineral SPF.`,
          `If you have room for one night treatment, ${shopLine("CeraVe Resurfacing Retinol Serum", CERAVE_RET, CERAVE_RET_CA)} a few nights a week (about CAD $25–$26 on Amazon.ca as of Dec 2026).`,
          "See [dry skin routine](/guides/dry-skin-routine) and [winter skincare for dry skin](/guides/winter-skincare-routine-for-dry-skin).",
        ],
      },
      {
        heading: "Oily skin variant",
        paragraphs: [
          `Foam cleanse → niacinamide → light lotion → mineral or fluid SPF. Avoid stacking BHA every night on day one.`,
          "Depth: [oily skin routine](/guides/oily-skin-routine) and [niacinamide for oily skin](/guides/niacinamide-for-oily-skin-and-pores).",
        ],
      },
      {
        heading: "Sensitive skin variant",
        paragraphs: [
          `${shopLine("Vanicream cleanser", VANICREAM)} or CeraVe Hydrating → no new acids → ${shopLine("Toleriane Double Repair", LRP_TOLERIANE)} or CeraVe cream → mineral SPF.`,
          "Pause retinoids until the face feels calm for two weeks. More: [fragrance-free sensitive routine](/guides/fragrance-free-skincare-routine-for-sensitive-skin), [best La Roche-Posay for sensitive skin](/guides/best-la-roche-posay-products-for-sensitive-skin).",
        ],
      },
      {
        heading: "Stretch the budget further",
        paragraphs: [
          "Finish bottles before opening backups. Sales calendars: [Boxing Day skincare sales 2026](/guides/boxing-day-skincare-sales-2026) and [after-Christmas sales](/guides/after-christmas-skincare-sales-2026).",
          "Brand shortlists that stay drugstore-friendly: [best The Ordinary for beginners](/guides/best-the-ordinary-products-for-beginners), [Canadian drugstore map](/guides/best-drugstore-skincare-in-canada).",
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
        slug: "drugstore-skincare-routine",
        label: "Classic drugstore under-$50 overview",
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
    ],
    faqs: [
      {
        question: "How is this different from the older under-$50 guide?",
        answer:
          "The classic drugstore-skincare-routine page stays as a short overview. This page adds acne, dry, oily, and sensitive variants with product links.",
      },
      {
        question: "Will my cart really stay under $50?",
        answer:
          "Only if you stick to drugstore sizes and skip prestige SPF. Add up your cart at checkout — shelf prices move.",
      },
      {
        question: "Should I buy retinol on a tight budget?",
        answer:
          "Only after cleanser, moisturizer, and SPF are covered. Irritation from a cheap retinoid you abandon wastes money.",
      },
    ],
  },
];
