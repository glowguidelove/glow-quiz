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
      "Canada Boxing Day skincare sales 2026: Dec 26 Shoppers/Sephora offers plus Dec 24 Amazon.ca price snapshots to restock by skin type.",
    eyebrow: "Sales guide",
    intro:
      "Boxing Day skincare sales in Canada are useful when you already know what you will finish — not when you chase every red tag. This page covers what **usually** goes on sale after Christmas at Sephora Canada, Shoppers Drug Mart, Amazon.ca, and retailers like Dermstore that ship to Canada, which GlowGuide picks are worth watching by skin type, and how to tell a real deal from a fake markdown. We include dated price snapshots checked manually on Dec 24, 2026, and prices were rechecked on Dec 26, 2026 (about 9:01–9:15 AM ET). Prices change fast — confirm the retailer page before you buy. Log open dates in the [expiry checker](/tools/expiry-checker), check sealed backups in [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last), and verify SPF age via [how long does sunscreen last](/guides/how-long-does-sunscreen-last) before you stock up. Pair with the [quiz](/quiz) if you still need a routine, and our [holiday gift guides](/guides#gift-guides) if you are shopping for someone else.",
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
        heading: "Checked Dec 26, 2026",
        paragraphs: [
          "Most recent manual recheck: Saturday, Dec 26, 2026 (about 9:01–9:15 AM ET). These notes are dated snapshots, not a live price feed. Confirm the retailer page before you buy. Status as of Dec 29, 2026: Shoppers BD20OFF and the 20x PC Optimum points event have ended; do not treat them as current.",
          "Shoppers Drug Mart homepage on Dec 26 showed “TODAY ONLY! Get 20% off* select products online only with code BD20OFF at checkout.” The hero said it ends December 26 — that code has ended (Ended Dec 26). Also shown that day: “Boxing Week Deals online” (no end date shown), a 20x PC Optimum points event that ended December 27 (Ended Dec 27), and “Get up to 20% off select skin care.” Checked CeraVe listings had no sale badge: CeraVe Hydrating Facial Cleanser at $22.79 plus tax; CeraVe Moisturizing Face & Body Cream listings at $33.99, $31.99, and $10.49 plus tax (sizes not confirmed). BD20OFF was for select products only — we did not check whether the watched CeraVe items qualified.",
          "Sephora Canada showed “Extra 20% off‡ Sale Items. Use code ENJOY20. Ends 1/3.” It is described as a Beauty Insider exclusive, with free shipping on all orders (no minimum) and select brands excluded. This is not labeled as a Boxing Day sale. Visible sale markdowns (not proven new versus Dec 24): The Ordinary Sensitive Skin Set at $25.00 (was $27.60); The Ordinary Renewal Set at $34.00 (was $37.80). We did not see our watched single products marked down.",
          "Amazon.ca was unchanged versus Dec 24 on the items below: CeraVe Moisturizing Cream, 57g (Travel Size) still a Limited-time deal at $7.64 CAD versus list $8.99 CAD (−15%), ending Dec 31, 2026 at 2:59 AM ET; The Ordinary Niacinamide 10% + Zinc 1% at $6.60 CAD; The Ordinary Hyaluronic Acid 2% + B5 at $12.00 CAD; Vanicream Gentle Facial Cleanser at $27.00 CAD (was $26.99 on Dec 24 — not a sale). EltaMD UV Clear SPF 46, Supergoop Unseen Sunscreen SPF 50, and CeraVe PM were still unavailable on Amazon.ca.",
        ],
        table: {
          caption:
            "Manual retailer snapshots from Dec 26, 2026. Confirm live price, size, and code eligibility before checkout.",
          headers: ["Item", "Retailer", "Dec 26 finding", "Notes"],
          rows: [
            [
              "BD20OFF — 20% off select products (online only)",
              "Shoppers Drug Mart",
              "Ended Dec 26",
              "Was today-only on Dec 26; select products only — eligibility was not checked; do not use as a current code",
            ],
            [
              "20x PC Optimum points event",
              "Shoppers Drug Mart",
              "Ended Dec 27",
              "Shown on Dec 26 homepage; no longer current",
            ],
            [
              "Boxing Week Deals online / up to 20% off select skin care",
              "Shoppers Drug Mart",
              "Shown on homepage Dec 26",
              "Boxing Week Deals: no end date shown on Dec 26",
            ],
            [
              "CeraVe Hydrating Facial Cleanser",
              "Shoppers Drug Mart",
              "$22.79 + tax",
              "No sale badge on the listing we checked",
            ],
            [
              "CeraVe Moisturizing Face & Body Cream (listings)",
              "Shoppers Drug Mart",
              "$33.99 / $31.99 / $10.49 + tax",
              "No sale badge; sizes not confirmed",
            ],
            [
              "ENJOY20 — Extra 20% off sale items",
              "Sephora Canada",
              "Ends 1/3; Beauty Insider exclusive",
              "Free shipping, no minimum; select brands excluded — not a Boxing Day sale label",
            ],
            [
              "The Ordinary Sensitive Skin Set / Renewal Set",
              "Sephora Canada",
              "$25.00 (was $27.60) / $34.00 (was $37.80)",
              "Visible set markdowns; watched singles not seen marked down",
            ],
            [
              "CeraVe Moisturizing Cream, 57g (Travel Size)",
              "Amazon.ca",
              "$7.64 CAD (list $8.99)",
              "Unchanged vs Dec 24 Limited-time deal; ends Dec 31, 2026 at 2:59 AM ET",
            ],
            [
              "The Ordinary Niacinamide / HA 2% + B5",
              "Amazon.ca",
              "$6.60 / $12.00 CAD",
              "Unchanged vs Dec 24",
            ],
            [
              "Vanicream Gentle Facial Cleanser, 8 oz",
              "Amazon.ca",
              "$27.00 CAD",
              "Was $26.99 on Dec 24 — not a sale",
            ],
            [
              "EltaMD UV Clear / Supergoop Unseen / CeraVe PM",
              "Amazon.ca",
              "Unavailable",
              "Still unavailable on Dec 26",
            ],
          ],
        },
      },
      {
        heading: "Prices checked Dec 24, 2026",
        paragraphs: [
          "Earlier dated snapshots checked manually on Thursday, Dec 24, 2026 (about 9:02–9:08 AM ET). Kept for comparison. Prices were rechecked on Dec 26 — see the section above for current findings.",
          "Active deal found on Dec 24: CeraVe Moisturizing Cream, 57g (Travel Size) on Amazon.ca at $7.64 CAD (list $8.99 CAD, 15% off), marked “Limited-time deal,” ending Dec 31, 2026 at 2:59 AM ET. Still live on the Dec 26 recheck.",
          "Regular price / no deal badge on Amazon.ca as of Dec 24: The Ordinary Niacinamide 10% + Zinc 1%, 30 ml at $6.60 CAD (one-time); The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides), 30 ml at $12.00 CAD (one-time); Vanicream Gentle Facial Cleanser, 8 oz at $26.99 CAD.",
          "Dermstore (ships to the US; check shipping for Canada): a sale event runs until Jan 31, 2027 at 11:59 PM PT, with an extra 10% off select items using code EXTRA10. None of our core watch-list single items were in the sale section on Dec 24, though select Paula’s Choice sets were included.",
          "Unavailable on Amazon.ca on Dec 24: EltaMD UV Clear SPF 46, Supergoop Unseen Sunscreen SPF 50, and CeraVe PM. CeraVe Hydrating Facial Cleanser and La Roche-Posay Toleriane were also unavailable to verify on Amazon.ca on Dec 24 — check those store pages directly for current stock and price.",
          "Sephora Canada / Shoppers Drug Mart on Dec 24: we had not yet verified a Boxing Day 2026 skincare promo on the public pages we checked that day. Sephora Canada showed holiday fragrance promos (for example, 20% off fragrance with code ALLSCENTS). Offers seen on Dec 26 — including Shoppers BD20OFF (Ended Dec 26), 20x PC Optimum (Ended Dec 27), and Sephora Canada ENJOY20 — are listed in the Dec 26 section above.",
        ],
        table: {
          caption:
            "Manual Amazon.ca / retailer snapshots from Dec 24, 2026. Prefer the Dec 26 section for the latest check.",
          headers: ["Product", "Retailer", "Dec 24 price", "Notes"],
          rows: [
            [
              "CeraVe Moisturizing Cream, 57g (Travel Size)",
              "Amazon.ca",
              "$7.64 CAD (list $8.99)",
              "Active Limited-time deal, 15% off; ends Dec 31, 2026 at 2:59 AM ET",
            ],
            [
              "The Ordinary Niacinamide 10% + Zinc 1%, 30 ml",
              "Amazon.ca",
              "$6.60 CAD (one-time)",
              "Regular price / no deal badge",
            ],
            [
              "The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides), 30 ml",
              "Amazon.ca",
              "$12.00 CAD (one-time)",
              "Regular price / no deal badge",
            ],
            [
              "Vanicream Gentle Facial Cleanser, 8 oz",
              "Amazon.ca",
              "$26.99 CAD",
              "Regular price / no deal badge (Dec 26: $27.00 CAD)",
            ],
            [
              "Dermstore sale event (select items)",
              "Dermstore",
              "EXTRA10 on select sale items",
              "Runs until Jan 31, 2027, 11:59 PM PT; core singles not in sale section on Dec 24",
            ],
            [
              "EltaMD UV Clear SPF 46 / Supergoop Unseen / CeraVe PM",
              "Amazon.ca",
              "Unavailable",
              "Could not verify stock or price on Dec 24",
            ],
            [
              "CeraVe Hydrating Facial Cleanser / La Roche-Posay Toleriane",
              "Amazon.ca",
              "Unavailable to verify",
              "Check the store page directly for current stock and price",
            ],
            [
              "Sephora Canada / Shoppers Drug Mart",
              "Sephora CA / Shoppers",
              "No Boxing Day skincare promo verified that day",
              "Fragrance promo ALLSCENTS seen Dec 24; see Dec 26 for BD20OFF / ENJOY20",
            ],
          ],
        },
      },
      {
        heading: "We update this page during Boxing Week",
        paragraphs: [
          "Retail calendars change. This guide pairs usual late-December patterns and deal hygiene with dated price snapshots we check manually. Prices were rechecked on Dec 26, 2026.",
          "When major Canadian Boxing Day windows change, we revise the reviewed date and add concrete watch-notes without inventing percentages or coupon codes.",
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
          "Dates vary by retailer and year. On Dec 26, 2026, Shoppers Drug Mart showed a today-only BD20OFF code (Ended Dec 26) and a 20x PC Optimum points event (Ended Dec 27), plus Boxing Week deals with no end date shown. Sephora Canada showed ENJOY20 extra 20% off sale items through 1/3 (Beauty Insider exclusive — not labeled as a Boxing Day sale). Check retailers for current terms and watch our reviewed date.",
      },
      {
        question: "Should I buy a retinoid just because it is on sale?",
        answer:
          "Only if you already planned to introduce one and your barrier is calm. A discount does not make a strong active gentler.",
      },
      {
        question: "Do you list live prices here?",
        answer:
          "We list dated price snapshots checked manually — most recently Dec 26, 2026, with an earlier Dec 24, 2026 table kept for comparison. Prices change fast. Confirm the retailer page before you buy.",
      },
      {
        question: "Is Dermstore available in Canada?",
        answer:
          "Dermstore often ships to Canada depending on the item and address. As of Dec 24, 2026, Dermstore’s sale event runs until Jan 31, 2027 (11:59 PM PT), with EXTRA10 for an extra 10% off select items. Confirm shipping and duties at checkout before you count on a deal.",
      },
    ],
  },
  {
    slug: "after-christmas-skincare-sales-2026",
    title: "After-Christmas skincare sales 2026 (US)",
    description:
      "US after-Christmas skincare sales 2026: Dec 26 Sephora and Paula's Choice checks plus Dec 24 Amazon price snapshots for restocking.",
    eyebrow: "Sales guide",
    intro:
      "After-Christmas skincare sales in the US are for restocking what you finish — not for rebuilding a ten-step shelf in one cart. This guide covers what **usually** discounts after the holidays, what is worth buying by skin type, which GlowGuide staples to watch, and how to read a real deal. We include dated price snapshots checked manually on Dec 24, 2026, and prices were rechecked on Dec 26, 2026 (about 9:01–9:15 AM ET). Prices change fast — confirm the retailer page before you buy. Cross-shop Canada? See [Boxing Day skincare sales 2026](/guides/boxing-day-skincare-sales-2026). Still need a routine? Take the [quiz](/quiz).",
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
        heading: "Checked Dec 26, 2026",
        paragraphs: [
          "Most recent manual recheck: Saturday, Dec 26, 2026 (about 9:01–9:15 AM ET). These notes are dated snapshots, not a live price feed. Confirm the retailer page before you buy.",
          "Sephora US showed “Extra 20% off‡ Sale Items. Use code ENJOY20. Ends 1/3.” It is a Beauty Insider exclusive, with free shipping and select brands excluded. Sale heading: “Up to 50% Off Sale.” This is not labeled as an after-Christmas sale. Visible set prices: The Ordinary Mini Essentials Set at $12.78 (was $14.20); The Sensitive Skin Set at $17.91 (was $19.90).",
          "Paula’s Choice banner: “20% Off Sitewide | 30% Off Orders $100+ with code YEAREND.” The 2% BHA Liquid Exfoliant, 4 fl oz, still shows “Current Price $37.00” with no crossed-out price. That $37.00 is not presented here as a marked-down price, and the 20% is not already included in the $37.00 display we saw.",
          "Amazon.com CeraVe prices were unchanged versus Dec 24: Hydrating Cleanser, 16 oz at $15.97 (list $18.99); Moisturizing Cream, 8 oz at $13.52 (list $14.99); CeraVe PM, 3 oz at $13.62 (list $19.99). Vanicream Gentle Facial Cleanser was $9.97 on Dec 26 (was $9.99 on Dec 24). The $1.20 off coupon checkbox seen on Dec 24 was not shown on Dec 26.",
          "Dermstore: watch-list prices unchanged; EXTRA10 extra 10% still runs until Jan 31, 2027 at 11:59 PM PT. Supergoop Unseen 1.7 oz stayed $38.00; the homepage now says “Ending Soon! Up to 40% off,” and the product page also showed “Limited Time Only: Spend $70+ and get a travel-size mineral gift!”",
          "Ulta: the Dec 24 banner “Big Holiday Beauty Sale: Up to 40% off” was not visible on Dec 26. The sale page showed “Love Your Skin Event” and free same-day delivery on select orders $35+ through Dec 31. No Ulta product prices were recorded on this check.",
        ],
        table: {
          caption:
            "Manual retailer snapshots from Dec 26, 2026. Confirm live price, size, and code eligibility before checkout.",
          headers: ["Item", "Retailer", "Dec 26 finding", "Notes"],
          rows: [
            [
              "ENJOY20 — Extra 20% off sale items",
              "Sephora US",
              "Ends 1/3; Beauty Insider exclusive",
              "Up to 50% Off Sale heading; free shipping; select brands excluded — not an after-Christmas sale label",
            ],
            [
              "The Ordinary Mini Essentials / Sensitive Skin sets",
              "Sephora US",
              "$12.78 (was $14.20) / $17.91 (was $19.90)",
              "Visible set markdowns only",
            ],
            [
              "YEAREND — 20% sitewide / 30% off $100+",
              "Paula's Choice",
              "Banner live on Dec 26",
              "2% BHA 4 fl oz still shows Current Price $37.00 with no strikethrough — 20% not shown as included",
            ],
            [
              "CeraVe Hydrating / Cream / PM",
              "Amazon.com",
              "$15.97 / $13.52 / $13.62 USD",
              "Unchanged vs Dec 24 list comparisons",
            ],
            [
              "Vanicream Gentle Facial Cleanser, 8 fl oz",
              "Amazon.com",
              "$9.97 USD",
              "Was $9.99 on Dec 24; $1.20 coupon not shown on Dec 26",
            ],
            [
              "Dermstore EXTRA10",
              "Dermstore",
              "Extra 10% through 1/31/2027 11:59 PM PT",
              "Watch-list prices unchanged",
            ],
            [
              "Supergoop Unseen SPF 50, 1.7 oz",
              "Supergoop",
              "$38.00 USD",
              "Homepage: Ending Soon! Up to 40% off; $70+ travel mineral gift on product page",
            ],
            [
              "Ulta Love Your Skin Event",
              "Ulta",
              "Shown on Dec 26",
              "Dec 24 Big Holiday Beauty Sale banner not visible; free same-day delivery $35+ through Dec 31; no product prices recorded",
            ],
          ],
        },
      },
      {
        heading: "Prices checked Dec 24, 2026",
        paragraphs: [
          "Earlier dated snapshots checked manually on Thursday, Dec 24, 2026 (about 9:02–9:08 AM ET). Kept for comparison. Prices were rechecked on Dec 26 — see the section above for current findings.",
          "Below list price on Amazon.com on Dec 24 (no deal badge shown): CeraVe PM Daily Facial Moisturizer, 3 oz at $13.62 USD (list $19.99, 32% below list); CeraVe Hydrating Cleanser, 16 oz at $15.97 USD (list $18.99, 16% below list); CeraVe Moisturizing Cream, 8 fl oz at $13.52 USD (list $14.99, 10% below list). Those CeraVe prices were unchanged on Dec 26.",
          "On Dec 24 only: Vanicream Gentle Facial Cleanser, 8 fl oz on Amazon.com at $9.99 USD with a $1.20 off coupon checkbox shown. On Dec 26 the price was $9.97 and that coupon was not shown.",
          "Regular price as of Dec 24: The Ordinary Niacinamide 10% + Zinc 1% at $6.00 USD on Amazon.com; The Ordinary Hyaluronic Acid 2% + B5 at $9.90 USD on Amazon.com; La Roche-Posay Toleriane Double Repair Face Moisturizer at $24.99 USD on Amazon.com and Dermstore; EltaMD UV Clear SPF 46 at $46.00 USD on Amazon.com and Dermstore (Dermstore showed a gift-with-purchase of UV Daily 0.5 oz with $115+ EltaMD spend); Supergoop! Unseen Sunscreen SPF 50 at $38.00 USD for 1.7 oz / 50 ml on Amazon.com, Dermstore, and Supergoop.com (2.5 oz is $48.00 USD; Supergoop’s Unseen Sunscreen Trio was $114.00 USD under Super Steals, not the single tube); Paula’s Choice 2% BHA Liquid Exfoliant at $37.00 USD with no sale strikethrough seen.",
          "Live retailer sale banners on Dec 24 (not Boxing Day-specific): Dermstore sale event through Jan 31, 2027 at 11:59 PM PT, with EXTRA10 for an extra 10% off select items (none of our core single watch-list products were discounted on Dec 24); Ulta “Big Holiday Beauty Sale: Up to 40% off” (no end date listed — that banner was not visible on Dec 26); Supergoop “Super Steals: Up to 40% off” (no end date listed on Dec 24).",
        ],
        table: {
          caption:
            "Manual Amazon.com / retailer snapshots from Dec 24, 2026. Prefer the Dec 26 section for the latest check.",
          headers: ["Product", "Retailer", "Dec 24 price", "Notes"],
          rows: [
            [
              "CeraVe PM Daily Facial Moisturizer, 3 oz",
              "Amazon.com",
              "$13.62 USD (list $19.99)",
              "32% below list; no deal badge shown; unchanged on Dec 26",
            ],
            [
              "CeraVe Hydrating Cleanser, 16 oz",
              "Amazon.com",
              "$15.97 USD (list $18.99)",
              "16% below list; no deal badge shown; unchanged on Dec 26",
            ],
            [
              "CeraVe Moisturizing Cream, 8 fl oz",
              "Amazon.com",
              "$13.52 USD (list $14.99)",
              "10% below list; no deal badge shown; unchanged on Dec 26",
            ],
            [
              "Vanicream Gentle Facial Cleanser, 8 fl oz",
              "Amazon.com",
              "$9.99 USD",
              "$1.20 off coupon shown Dec 24 only — not shown on Dec 26 ($9.97)",
            ],
            [
              "The Ordinary Niacinamide 10% + Zinc 1%",
              "Amazon.com",
              "$6.00 USD",
              "Regular price as of Dec 24",
            ],
            [
              "The Ordinary Hyaluronic Acid 2% + B5",
              "Amazon.com",
              "$9.90 USD",
              "Regular price as of Dec 24",
            ],
            [
              "La Roche-Posay Toleriane Double Repair Face Moisturizer",
              "Amazon.com & Dermstore",
              "$24.99 USD",
              "Regular price as of Dec 24",
            ],
            [
              "EltaMD UV Clear SPF 46",
              "Amazon.com & Dermstore",
              "$46.00 USD",
              "Dermstore GWP: UV Daily 0.5 oz with $115+ EltaMD spend",
            ],
            [
              "Supergoop! Unseen Sunscreen SPF 50, 1.7 oz / 50 ml",
              "Amazon.com, Dermstore & Supergoop.com",
              "$38.00 USD",
              "2.5 oz $48.00; Unseen Trio $114.00 under Super Steals (not the single tube)",
            ],
            [
              "Paula's Choice 2% BHA Liquid Exfoliant",
              "Paula's Choice",
              "$37.00 USD",
              "Current Price $37.00; no strikethrough on Dec 24 or Dec 26",
            ],
            [
              "Dermstore sale event (select items)",
              "Dermstore",
              "EXTRA10 on select sale items",
              "Through Jan 31, 2027, 11:59 PM PT; core singles not discounted on Dec 24",
            ],
            [
              "Ulta Big Holiday Beauty Sale",
              "Ulta",
              "Up to 40% off",
              "Live on Dec 24; banner not visible on Dec 26 (see Love Your Skin Event)",
            ],
            [
              "Supergoop Super Steals",
              "Supergoop",
              "Up to 40% off",
              "Live on Dec 24; Dec 26 homepage said Ending Soon! Up to 40% off",
            ],
          ],
        },
      },
      {
        heading: "We update this page as sales go live",
        paragraphs: [
          "This page is a shopping strategy guide with dated price snapshots checked manually. Prices were rechecked on Dec 26, 2026. We revise the reviewed date and watch-list notes when major after-Christmas windows change, without inventing percentages or coupon codes.",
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
          "Timing varies by retailer. On Dec 26, 2026, Sephora showed ENJOY20 extra 20% off sale items through 1/3 (Beauty Insider exclusive), Paula’s Choice showed YEAREND sitewide/order thresholds, Dermstore’s EXTRA10 still runs through Jan 31, 2027, and Ulta showed Love Your Skin Event instead of the Dec 24 Big Holiday Beauty Sale banner. Check brand sites for current terms and watch our reviewed date.",
      },
      {
        question: "Are gift sets always cheaper?",
        answer:
          "Not per millilitre. Compare unit size and whether you will use every product. On Dec 24, Supergoop’s Unseen Sunscreen Trio was $114.00 USD under Super Steals, while the single 1.7 oz tube stayed $38.00 USD.",
      },
      {
        question: "Do you post live coupon codes here?",
        answer:
          "We include dated price snapshots and codes we verified manually — most recently Dec 26, 2026 (including Sephora ENJOY20, Paula’s Choice YEAREND, and Dermstore EXTRA10), with an earlier Dec 24 table kept for comparison. Prices and codes change fast. Confirm on the retailer page before you buy.",
      },
      {
        question: "Should I buy SPF on sale in winter?",
        answer:
          "Yes if you will use it before expiry. UV does not take December off, especially with snow glare and travel. On Dec 24 and Dec 26, Supergoop Unseen 1.7 oz was $38.00 USD; EltaMD UV Clear SPF 46 was $46.00 USD at Amazon.com and Dermstore on Dec 24.",
      },
    ],
  },
];
