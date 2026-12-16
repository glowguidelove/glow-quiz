import type { Guide } from "@/data/guides";
import {
  amazonUrl,
  amazonCaUrl,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_NIACINAMIDE_CA = amazonCaUrl("B01MDTVZTZ");
const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_HYDRATING_CA = amazonCaUrl("B01MSSDEPK");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_CREAM_CA = amazonCaUrl("B087GNBPXT");
const CERAVE_PM = amazonUrl("B00365DABC");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const ELTAMD = amazonUrl("B002MSN3QQ");
const ELTAMD_DERM = dermstoreSearchLink("EltaMD UV Clear SPF 46");
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const UNSEEN_AMZ = amazonUrl("B0DPNL864S");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const TO_HA = amazonUrl("B01MYEZPC8");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");

const DISCLOSURE_CA =
  "Affiliate disclosure: product links may earn us a commission through Amazon.ca Associates (tag glowguidelo0a-20), Amazon.com (glowguidelove-20), Paula's Choice (CJ), Supergoop or Dermstore (Rakuten), and other approved partners. The price you pay stays the same. Sale prices and dates change — check the retailer before you buy.";

const DISCLOSURE_US =
  "Affiliate disclosure: product links may earn us a commission through Amazon Associates (tag glowguidelove-20), Paula's Choice (CJ), Glow Recipe (Awin), and Supergoop or Dermstore (Rakuten). The price you pay stays the same. Sale prices and dates change — check the retailer before you buy.";

/** Seasonal sales planning guides. */
export const salesGuides: Guide[] = [
  {
    slug: "boxing-day-skincare-sales-2026",
    title: "Boxing Day skincare sales 2026 (Canada)",
    description:
      "How to shop Boxing Day and late-December skincare sales in Canada — what usually goes on sale at Sephora CA, Shoppers, Amazon.ca, and Dermstore, what is worth stocking up on by skin type, and how to spot a real deal. Updated as sales go live.",
    eyebrow: "Sales guide",
    intro:
      "Boxing Day skincare sales in Canada are useful when you already know what you will finish — not when you chase every red tag. This page covers what **usually** goes on sale after Christmas at Sephora Canada, Shoppers Drug Mart, Amazon.ca, and retailers like Dermstore that ship to Canada, which GlowGuide picks are worth watching by skin type, and how to tell a real deal from a fake markdown. When a sale is live, we update this guide. Log open dates in the [expiry checker](/tools/expiry-checker), check sealed backups in [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last), and verify SPF age via [how long does sunscreen last](/guides/how-long-does-sunscreen-last) before you stock up. Pair with the [quiz](/quiz) if you still need a routine, and our [holiday gift guides](/guides#gift-guides) if you are shopping for someone else.",
    sections: [
      {
        heading: "What usually goes on sale",
        paragraphs: [
          "Late December in Canada often discounts gift sets, larger sizes, and popular drugstore and prestige staples — cleansers, moisturizers, SPF, and well-known serums — once holiday gift demand drops.",
          "Sephora Canada and Shoppers commonly run sitewide or category promotions; Amazon.ca rotates Lightning-style deals and coupon badges; Dermstore periodically runs site events that still ship to many Canadian addresses (check shipping at checkout).",
          "Sets can look cheaper per item but only help if you will use every product. A single cleanser or SPF you already trust is often the better stock-up.",
        ],
      },
      {
        heading: "What is worth stocking up on by skin type",
        paragraphs: [
          `**Dry or barrier-stressed:** Gentle cleanser and a ceramide cream you already tolerate — for example CeraVe Hydrating Facial Cleanser ([Amazon.ca](${CERAVE_HYDRATING_CA}); [Amazon.com](${CERAVE_HYDRATING})) and CeraVe Moisturizing Cream ([Amazon.ca](${CERAVE_CREAM_CA}); [Amazon.com](${CERAVE_CREAM})). See [winter skincare for dry skin](/guides/winter-skincare-routine-for-dry-skin).`,
          `**Oily or congested:** A cleanser you finish quickly and a leave-on BHA you already introduced — Paula's Choice 2% BHA Liquid Exfoliant is a common watch item ([shop Paula's Choice](${PC_BHA})). Do not stockpile three new acids.`,
          `**Sensitive / redness-prone:** Fragrance-free moisturizer and mineral or gentle SPF you already wear. La Roche-Posay Toleriane and Vanicream-style cleansers are typical staples ([Vanicream on Amazon](${VANICREAM}); [Toleriane on Amazon](${LRP_TOLERIANE})).`,
          `**Everyone outdoors in winter:** SPF is the stock-up that still matters in January — for example EltaMD UV Clear ([Amazon](${ELTAMD}); [Dermstore search](${ELTAMD_DERM})) or a clear finish you already like such as Supergoop Unseen ([Supergoop](${UNSEEN}); [Amazon](${UNSEEN_AMZ})).`,
        ],
      },
      {
        heading: "GlowGuide picks to watch",
        paragraphs: [
          `Niacinamide if it is already in your routine: The Ordinary Niacinamide 10% + Zinc 1% ([Amazon.ca](${TO_NIACINAMIDE_CA}); [Amazon.com](${TO_NIACINAMIDE})).`,
          `Hydrating serum for dry heat indoors: The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) on damp skin ([Amazon](${TO_HA})).`,
          "Build order before you buy extras — use the [routine builder](/tools/routine-builder) and check actives in the [ingredient checker](/tools/ingredient-checker).",
        ],
      },
      {
        heading: "How to tell a real deal",
        paragraphs: [
          "Compare the shelf price to what you paid last time — not only to a crossed-out “was” price on the card.",
          "Check unit size. A “50% off” mini can still cost more per millilitre than a full size on a mild discount.",
          "Skip mystery actives in gift sets you have never patch-tested. Irritation is more expensive than waiting for a better price.",
          "Confirm return windows and authenticity on marketplace listings. Prefer sellers you already trust for SPF and retinoids.",
        ],
      },
      {
        heading: "We update this page as sales go live",
        paragraphs: [
          "Retail calendars change. Until a retailer publishes terms, treat this as a planning guide — categories that usually discount, products worth watching, and deal hygiene — not a live price list.",
          "When major Canadian Boxing Day windows are announced, we revise the updated date and add concrete watch-notes without fabricating percentages.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE_CA],
      },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "A short budget set if you are stocking basics, not a haul.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "Dry-skin calm set",
        blurb: "Richer moisture directions when indoor heat is the problem.",
      },
    ],
    relatedGuides: [
      {
        slug: "after-christmas-skincare-sales-2026",
        label: "After-Christmas skincare sales 2026 (US)",
      },
      {
        slug: "last-minute-skincare-gifts",
        label: "Last-minute skincare gifts",
      },
      {
        slug: "best-skincare-gifts-under-25",
        label: "Best skincare gifts under $25",
      },
      {
        slug: "skincare-stocking-stuffers-under-15",
        label: "Skincare stocking stuffers under $15",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare for dry skin",
      },
      {
        slug: "new-year-skincare-reset",
        label: "New year skincare reset",
      },
      {
        slug: "best-drugstore-skincare-in-canada",
        label: "Best drugstore skincare in Canada",
      },
      {
        slug: "best-sunscreens-you-can-buy-in-canada",
        label: "Best sunscreens you can buy in Canada",
      },
      {
        slug: "how-long-does-unopened-skincare-last",
        label: "How long does unopened skincare last?",
      },
      {
        slug: "how-long-does-sunscreen-last",
        label: "How long does sunscreen last?",
      },
      {
        slug: "skincare-routine-under-50",
        label: "Skincare routine under $50",
      },
    ],
    faqs: [
      {
        question: "When do Boxing Day skincare sales start in Canada?",
        answer:
          "Dates vary by retailer and year. Check Sephora CA, Shoppers, Amazon.ca, and Dermstore when they publish terms, and watch our updated date.",
      },
      {
        question: "Should I buy a retinoid just because it is on sale?",
        answer:
          "Only if you already planned to introduce one and your barrier is calm. A discount does not make a strong active gentler.",
      },
      {
        question: "Do you list live prices here?",
        answer:
          "No. We describe what usually discounts and which staples are worth watching, then update when sales are live.",
      },
      {
        question: "Is Dermstore available in Canada?",
        answer:
          "Dermstore often ships to Canada depending on the item and address. Confirm shipping and duties at checkout before you count on a deal.",
      },
    ],
  },
  {
    slug: "after-christmas-skincare-sales-2026",
    title: "After-Christmas skincare sales 2026 (US)",
    description:
      "How to shop after-Christmas and late-December skincare sales in the US — what usually goes on sale, what is worth stocking by skin type, which GlowGuide picks to watch, and how to spot a real deal. Updated as sales go live.",
    eyebrow: "Sales guide",
    intro:
      "After-Christmas skincare sales in the US are for restocking what you finish — not for rebuilding a ten-step shelf in one cart. This guide covers what **usually** discounts after the holidays, what is worth buying by skin type, which GlowGuide staples to watch, and how to read a real deal. When major US promotions are announced, we update this page. Cross-shop Canada? See [Boxing Day skincare sales 2026](/guides/boxing-day-skincare-sales-2026). Still need a routine? Take the [quiz](/quiz).",
    sections: [
      {
        heading: "What usually goes on sale after Christmas",
        paragraphs: [
          "US retailers often discount holiday gift sets, travel kits, and high-volume cleansers, moisturizers, SPF, and hero serums once gift traffic slows.",
          "Amazon, Sephora, Ulta, brand sites, and Dermstore-style shops commonly rotate end-of-year codes or markdowns — the mix changes every year.",
          "Gift sets are only a bargain if you wanted every product. Orphans you will never open are not savings.",
        ],
      },
      {
        heading: "What is worth stocking up on by skin type",
        paragraphs: [
          `**Dry / dehydrated:** Cleanser + cream you already like — e.g. CeraVe Hydrating Cleanser ([Amazon](${CERAVE_HYDRATING})) and CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})). See [winter dry skin](/guides/winter-skincare-routine-for-dry-skin).`,
          `**Oily / acne-prone:** A gentle gel cleanser and one leave-on treatment you tolerate — not three new acids. Paula's Choice 2% BHA is a frequent watch ([Paula's Choice](${PC_BHA})).`,
          `**Sensitive:** Fragrance-free moisturizer and a mineral or calm SPF. Vanicream cleanser ([Amazon](${VANICREAM})) and Toleriane-style moisturizers ([Amazon](${LRP_TOLERIANE})) are typical staples.`,
          `**Anyone commuting outdoors:** SPF first — EltaMD UV Clear ([Amazon](${ELTAMD}); [Dermstore](${ELTAMD_DERM})) or Supergoop Unseen if that is already your texture ([Supergoop](${UNSEEN}); [Amazon](${UNSEEN_AMZ})).`,
        ],
      },
      {
        heading: "GlowGuide picks to watch",
        paragraphs: [
          `The Ordinary Niacinamide 10% + Zinc 1% if it is already in your AM or PM ([Amazon](${TO_NIACINAMIDE})).`,
          `CeraVe PM for lighter nights ([Amazon](${CERAVE_PM})) when you want lotion, not a heavy jar.`,
          "Sort what you already own in the [routine builder](/tools/routine-builder) before you buy duplicates.",
        ],
      },
      {
        heading: "How to tell a real deal",
        paragraphs: [
          "Screenshot or note your last paid price. A inflated “compare at” is not a discount.",
          "Check expiry on SPF and actives — a deep discount on nearly expired sunscreen is not a win. Use the [expiry checker](/tools/expiry-checker), see [how long does sunscreen last](/guides/how-long-does-sunscreen-last), and read [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last) before you stockpile sealed backups.",
          "Avoid stacking a sale retinoid, strong vitamin C, and an acid peel kit in the same order if your barrier is quiet only because your routine was simple.",
          "Use the [pore-clogging checker](/tools/pore-clogging-checker) on unfamiliar gift-set formulas before you commit.",
        ],
      },
      {
        heading: "We update this page as sales go live",
        paragraphs: [
          "Until retailers publish terms, treat this as a strategy guide. We will revise the updated date and watch-list notes when major after-Christmas windows are public.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE_US],
      },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Budget basics when the sale is for restocking, not experimenting.",
      },
      {
        id: "oily-acne-clinical-budget",
        title: "Oily / acne budget path",
        blurb: "A short clinical-leaning list if congestion is your focus.",
      },
    ],
    relatedGuides: [
      {
        slug: "boxing-day-skincare-sales-2026",
        label: "Boxing Day skincare sales 2026 (Canada)",
      },
      {
        slug: "last-minute-skincare-gifts",
        label: "Last-minute skincare gifts",
      },
      {
        slug: "best-skincare-gifts-under-50",
        label: "Best skincare gifts under $50",
      },
      {
        slug: "luxury-skincare-gifts",
        label: "Luxury skincare gifts",
      },
      {
        slug: "new-year-skincare-reset",
        label: "New year skincare reset",
      },
      {
        slug: "post-holiday-skin-recovery",
        label: "Post-holiday skin recovery",
      },
      { slug: "skincare-routine-under-50", label: "Skincare routine under $50" },
      { slug: "how-long-does-unopened-skincare-last", label: "How long does unopened skincare last?" },
      { slug: "how-long-does-sunscreen-last", label: "How long does sunscreen last?" },
      { slug: "best-the-ordinary-products-for-beginners", label: "Best The Ordinary for beginners" },
      { slug: "best-cerave-products-for-dry-skin", label: "Best CeraVe for dry skin" },
      { slug: "canadian-skincare-brands", label: "Canadian skincare brands" },
    ],
    faqs: [
      {
        question: "When do after-Christmas skincare sales happen in the US?",
        answer:
          "Timing varies by retailer. Check brand sites and major retailers when they announce terms, and watch our updated date.",
      },
      {
        question: "Are gift sets always cheaper?",
        answer:
          "Not per millilitre. Compare unit size and whether you will use every product.",
      },
      {
        question: "Do you post live coupon codes here?",
        answer:
          "No. We explain what usually goes on sale and what is worth watching, then update when promotions are live.",
      },
      {
        question: "Should I buy SPF on sale in winter?",
        answer:
          "Yes if you will use it before expiry. UV does not take December off, especially with snow glare and travel.",
      },
    ],
  },
];
