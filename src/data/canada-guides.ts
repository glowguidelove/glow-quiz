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
const LRP_ANTH_MIN = amazonUrl("B007U54P36");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const ELTAMD = amazonUrl("B002MSN3QQ");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);

const DECIEM = "https://deciem.com/";
const ORDINARY = "https://theordinary.com/";
const PROVINCE = "https://provinceapothecary.com/";
const CONSONANT = "https://www.consonant.com/";

const DISCLOSURE =
  "Affiliate disclosure: product links may earn us a commission through Amazon.ca Associates (tag glowguidelo0a-20), Amazon.com (glowguidelove-20), Paula's Choice (CJ), and other approved partners. The price you pay stays the same. Retail prices change — always check the seller before you buy.";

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

/** Canada-focused shopping and brand guides. */
export const canadaGuides: Guide[] = [
  {
    slug: "best-sunscreens-you-can-buy-in-canada",
    title: "Best sunscreens you can buy in Canada",
    description:
      "How Health Canada sunscreen filters work in plain language, plus drugstore and pharmacy SPF picks commonly sold in Canada — with Amazon.ca links where they exist.",
    eyebrow: "Canada",
    intro: `Sunscreen sold in Canada must be authorized by Health Canada — look for a DIN (drug) or NPN (natural health product) on the label. Filters and claims are limited to what the Primary Sunscreen Monograph allows; that is why some viral US-only formulas never appear on Canadian shelves. This guide sticks to products you can actually buy here. Match finish with the [sunscreen finder](/tools/sunscreen-finder), check bottle age in [how long does sunscreen last](/guides/how-long-does-sunscreen-last), and pair with the [quiz](/quiz) or [routine builder](/tools/routine-builder) if you still need a full routine.`,
    quickPicks: [
      pick(
        "Mineral SPF",
        "CeraVe",
        "Hydrating Mineral Sunscreen SPF 30",
        "Drugstore mineral option with ceramides.",
        CERAVE_MINERAL,
      ),
      pick(
        "Mineral SPF",
        "La Roche-Posay",
        "Anthelios mineral SPF",
        "Pharmacy mineral finish many sensitive faces use.",
        LRP_ANTH_MIN,
      ),
      pick(
        "Daily SPF",
        "EltaMD",
        "UV Clear SPF 46",
        "Often stocked via Canadian retailers and Amazon.ca searches.",
        ELTAMD,
      ),
    ],
    sections: [
      {
        heading: "Health Canada filters, simply",
        paragraphs: [
          "In Canada, sunscreens are regulated as drugs or natural health products — not as ordinary cosmetics. Authorized products carry a DIN or NPN.",
          "Mineral-only formulas use zinc oxide and/or titanium dioxide (NPN route when those are the only filters). Chemical filters such as avobenzone, octocrylene, or octisalate put a product on the drug (DIN) path.",
          "Not every US SPF is legal to sell here. Buying from a Canadian pharmacy, Shoppers, Sephora Canada, or Amazon.ca listing that ships in Canada is safer than assuming a US jar will clear the border.",
          "We do not claim one filter family is “stronger” than another — both routes follow Health Canada’s monograph rules. Choose by finish, skin feel, and what you will reapply.",
        ],
      },
      {
        heading: "Drugstore and pharmacy picks",
        paragraphs: [
          `${shopLine("CeraVe Hydrating Mineral Sunscreen SPF 30", CERAVE_MINERAL)} — a ceramide-friendly mineral cream many dry and sensitive faces recognize from Canadian pharmacies.`,
          `${shopLine("La Roche-Posay Anthelios mineral SPF", LRP_ANTH_MIN)} — pharmacy mineral option; check the exact Anthelios SKU’s DIN/NPN on the box you buy.`,
          `${shopLine("EltaMD UV Clear SPF 46", ELTAMD)} — widely recommended for acne-prone and sensitive faces; confirm the Canadian listing ships to your province.`,
          "For oily skin that hates cream SPF, see our [best sunscreen for oily skin](/guides/best-sunscreen-for-oily-skin) and compare finishes in store when possible.",
        ],
      },
      {
        heading: "How to shop SPF in Canada",
        paragraphs: [
          "Read the active ingredients and the DIN/NPN — not just the marketing front.",
          "Prefer sellers you trust for SPF (pharmacy chains, brand sites, Amazon.ca sold-by-Amazon when available).",
          "Pair morning SPF with a simple moisturizer from our [best drugstore skincare in Canada](/guides/best-drugstore-skincare-in-canada) list so the filter does not pill.",
          "Boxing Day and late-December sales often discount SPF — see [Boxing Day skincare sales 2026](/guides/boxing-day-skincare-sales-2026).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "Budget starter",
        blurb: "Short set if you still need cleanser and moisturizer under SPF.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-drugstore-skincare-in-canada",
        label: "Best drugstore skincare in Canada",
      },
      {
        slug: "canadian-skincare-brands",
        label: "Canadian skincare brands",
      },
      {
        slug: "best-sunscreen-for-oily-skin",
        label: "Best sunscreen for oily skin",
      },
      {
        slug: "mineral-vs-chemical-sunscreen-for-sensitive-skin",
        label: "Mineral vs chemical sunscreen for sensitive skin",
      },
      {
        slug: "how-long-does-sunscreen-last",
        label: "How long does sunscreen last?",
      },
      {
        slug: "boxing-day-skincare-sales-2026",
        label: "Boxing Day skincare sales 2026",
      },
    ],
    faqs: [
      {
        question: "Why can’t I find some US sunscreens in Canada?",
        answer:
          "Health Canada only authorizes filters and claims that meet its monograph. Formulas sold only in the US may never get a Canadian DIN or NPN.",
      },
      {
        question: "Is mineral SPF always better for sensitive skin?",
        answer:
          "Not automatically. Mineral and chemical routes are both regulated; sensitivity is personal. Patch-test and pick a finish you will wear daily.",
      },
      {
        question: "Do I still need SPF in a Canadian winter?",
        answer:
          "UV still reaches skin on bright days and near snow. Daily SPF on exposed face skin remains the usual dermatology advice.",
      },
    ],
  },
  {
    slug: "best-drugstore-skincare-in-canada",
    title: "Best drugstore skincare in Canada",
    description:
      "Cleansers, moisturizers, and treatments commonly sold at Canadian pharmacies and drugstores — with Amazon.ca shopping links where they help.",
    eyebrow: "Canada",
    intro: `Shoppers, Rexall, London Drugs, and Amazon.ca carry many of the same barrier-friendly staples GlowGuide already recommends. This page maps a short Canadian drugstore shelf — not a price tracker. Build order with the [routine builder](/tools/routine-builder) or take the [quiz](/quiz).`,
    quickPicks: [
      pick(
        "Cleanser",
        "CeraVe",
        "Hydrating Facial Cleanser",
        "Fragrance-free cleanse for dry and sensitive skin.",
        CERAVE_HYDRATING,
        CERAVE_HYDRATING_CA,
      ),
      pick(
        "Moisturizer",
        "CeraVe",
        "Moisturizing Cream",
        "Ceramide cream for face and body.",
        CERAVE_CREAM,
        CERAVE_CREAM_CA,
      ),
      pick(
        "Serum",
        "The Ordinary",
        "Niacinamide 10% + Zinc 1%",
        "Toronto-made Deciem serum sold widely in Canada.",
        TO_NIAC,
        TO_NIAC_CA,
      ),
      pick(
        "Treatment",
        "CeraVe",
        "Resurfacing Retinol Serum",
        "Beginner retinol you can also find on Amazon.ca.",
        CERAVE_RET,
        CERAVE_RET_CA,
      ),
    ],
    sections: [
      {
        heading: "Cleansers",
        paragraphs: [
          `${shopLine("CeraVe Hydrating Facial Cleanser", CERAVE_HYDRATING, CERAVE_HYDRATING_CA)} — common at Canadian pharmacies; about CAD $18–$21 for larger bottles on Amazon.ca as of Dec 2026.`,
          `${shopLine("CeraVe Foaming Facial Cleanser", CERAVE_FOAMING)} — oil-aware wash when Hydrating feels too creamy.`,
          `${shopLine("Vanicream Gentle Facial Cleanser", VANICREAM)} — minimalist option for reactive skin when fragrance-free is non-negotiable.`,
        ],
      },
      {
        heading: "Moisturizers",
        paragraphs: [
          `${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} — jar or tub ceramides for dry faces and winter heat.`,
          `${shopLine("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)} — lighter night lotion with niacinamide.`,
          `${shopLine("La Roche-Posay Toleriane Double Repair", LRP_TOLERIANE)} — pharmacy moisturizer many sensitive routines already use.`,
        ],
      },
      {
        heading: "Treatments and serums",
        paragraphs: [
          `${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)} — about CAD $6.60 for 30 ml on Amazon.ca as of Dec 2026. Also stocked at Sephora Canada and Shoppers.`,
          `${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)} — damp-skin hydrator before cream.`,
          `${shopLine("CeraVe Resurfacing Retinol Serum", CERAVE_RET, CERAVE_RET_CA)} — beginner retinol on Amazon.ca (about CAD $25–$26 as of Dec 2026).`,
          `Paula's Choice 2% BHA Liquid ([Paula's Choice](${PC_BHA})) ships to many Canadian addresses from the brand site when Amazon.ca does not stock a SKU.`,
        ],
      },
      {
        heading: "Build a full Canadian routine",
        paragraphs: [
          "Use cleanser → optional serum → moisturizer → SPF. See [best sunscreens you can buy in Canada](/guides/best-sunscreens-you-can-buy-in-canada) for DIN/NPN context.",
          "Brand deep-dives: [best CeraVe for dry skin](/guides/best-cerave-products-for-dry-skin), [best The Ordinary for beginners](/guides/best-the-ordinary-products-for-beginners), [drugstore brands for sensitive skin](/guides/best-drugstore-brands-for-sensitive-skin).",
          "Canadian-founded / made-in-Canada context: [Canadian skincare brands](/guides/canadian-skincare-brands).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Budget four-step direction if you want a matched quiz routine.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "Dry-skin calm",
        blurb: "Richer moisture when pharmacy cream is the main need.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-sunscreens-you-can-buy-in-canada",
        label: "Best sunscreens you can buy in Canada",
      },
      {
        slug: "canadian-skincare-brands",
        label: "Canadian skincare brands",
      },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "skincare-routine-under-50",
        label: "Skincare routine under $50",
      },
      {
        slug: "boxing-day-skincare-sales-2026",
        label: "Boxing Day skincare sales 2026",
      },
    ],
    faqs: [
      {
        question: "Are these prices guaranteed?",
        answer:
          "No. Any CAD figures here are approximate shelf or Amazon.ca prices as of Dec 2026 and change often.",
      },
      {
        question: "Can I buy Paula’s Choice at Shoppers?",
        answer:
          "Availability varies by store. Brand-site and authorized retailers are the reliable fallback when a local shelf is empty.",
      },
      {
        question: "Is The Ordinary still Canadian?",
        answer:
          "DECIEM/The Ordinary products are still made in Toronto; ownership is now under Estée Lauder. See our Canadian brands guide for the distinction.",
      },
    ],
  },
  {
    slug: "canadian-skincare-brands",
    title: "Canadian skincare brands worth knowing",
    description:
      "The Ordinary/DECIEM, Province Apothecary, Consonant, and how “Canadian” differs for made-in-Canada vs ownership — with brand-site and Amazon.ca shopping notes.",
    eyebrow: "Canada",
    intro: `“Canadian skincare” can mean made in Canada, Canadian-owned, or Canadian-founded. This page covers brands you can research and shop — and keeps ownership claims precise. Shop staples on [Amazon.ca](https://www.amazon.ca/?tag=glowguidelo0a-20) or brand sites, then match a routine with the [quiz](/quiz).`,
    quickPicks: [
      pick(
        "Serum",
        "The Ordinary",
        "Niacinamide 10% + Zinc 1%",
        "Toronto-made DECIEM staple.",
        TO_NIAC,
        TO_NIAC_CA,
      ),
      pick(
        "Serum",
        "The Ordinary",
        "Hyaluronic Acid 2% + B5 (with Ceramides)",
        "Budget hydrator made in Toronto.",
        TO_HA,
        TO_HA_CA,
      ),
    ],
    sections: [
      {
        heading: "The Ordinary / DECIEM (Toronto)",
        paragraphs: [
          "DECIEM founded The Ordinary in Toronto; formulas are still developed and produced in Toronto labs. Estée Lauder now owns DECIEM, so “Canadian-owned” no longer applies — “made in Canada” still does for many products.",
          `${shopLine("Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)} and ${shopLine("Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)} are widely sold at Sephora Canada, Shoppers, and Amazon.ca.`,
          `Brand sites: [The Ordinary](${ORDINARY}) and [DECIEM](${DECIEM}). For shortlists see [best The Ordinary for beginners](/guides/best-the-ordinary-products-for-beginners) and [for acne](/guides/best-the-ordinary-products-for-acne).`,
        ],
      },
      {
        heading: "Province Apothecary (Toronto)",
        paragraphs: [
          "Province Apothecary is a Toronto-based, Canadian-owned organic skincare brand known for reactive and sensitive-skin formulas, with a spa practice alongside the product line.",
          `Shop directly at [provinceapothecary.com](${PROVINCE}). Check the live site for current prices and stock.`,
          "If you need fragrance-free drugstore backups while you explore plant-forward lines, see [best drugstore brands for sensitive skin](/guides/best-drugstore-brands-for-sensitive-skin).",
        ],
      },
      {
        heading: "Consonant Skincare (Toronto)",
        paragraphs: [
          "Consonant is a Toronto-made, Canadian-owned clean-skincare brand with a long track record in Canadian clean beauty retail.",
          `Shop at [consonant.com](${CONSONANT}). Pair with pharmacy SPF from [best sunscreens you can buy in Canada](/guides/best-sunscreens-you-can-buy-in-canada).`,
        ],
      },
      {
        heading: "How to shop Canadian without the hype",
        paragraphs: [
          "Decide whether you care more about manufacturing jobs (made in Canada) or ownership (Canadian-owned) — they are not the same.",
          "Cross-check labels for DIN/NPN on SPF and for fragrance if you are reactive.",
          "Drugstore staples that ship nationally: [best drugstore skincare in Canada](/guides/best-drugstore-skincare-in-canada).",
          "Seasonal stock-ups: [Boxing Day skincare sales 2026](/guides/boxing-day-skincare-sales-2026).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "Smart Start",
        blurb: "When you want Ordinary-level pricing in a full matched set.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-drugstore-skincare-in-canada",
        label: "Best drugstore skincare in Canada",
      },
      {
        slug: "best-sunscreens-you-can-buy-in-canada",
        label: "Best sunscreens you can buy in Canada",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "is-the-ordinary-niacinamide-worth-it",
        label: "Is The Ordinary niacinamide worth it?",
      },
      {
        slug: "best-drugstore-brands-for-sensitive-skin",
        label: "Best drugstore brands for sensitive skin",
      },
    ],
    faqs: [
      {
        question: "Is The Ordinary still Canadian-owned?",
        answer:
          "No. Estée Lauder owns DECIEM. Products are still made in Toronto for many SKUs — ownership and manufacturing are different.",
      },
      {
        question: "Are Province Apothecary and Consonant Canadian-owned?",
        answer:
          "Both are widely described as Toronto-based Canadian-owned brands. Confirm current ownership on their sites if that criterion matters to you.",
      },
      {
        question: "Where should I start if I only buy drugstore?",
        answer:
          "CeraVe cleanser and cream plus The Ordinary niacinamide cover most beginners — see the drugstore Canada guide for Amazon.ca links.",
      },
    ],
  },
];
