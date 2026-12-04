import type { Guide, GuideShopProduct } from "@/data/guides";
import {
  amazonCaUrl,
  amazonUrl,
  awinGlowRecipeUrl,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_NIACINAMIDE_CA = amazonCaUrl("B01MDTVZTZ");
const TO_AZELAIC = amazonUrl("B06WD5J8KY");
const TO_SQUALANE = amazonUrl("B07PSKR85S");
const TO_NMF = amazonUrl("B07N74F8NP");
const TO_HA = amazonUrl("B01MYEZPC8");
const CERAVE_PM = amazonUrl("B00365DABC");
const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_FOAMING = amazonUrl("B00NQ3463K");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const HYDRO_BOOST = amazonUrl("B00NR1YQHM");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const CETAPHIL = amazonUrl("B0014CQ90I");
const ELTAMD = amazonUrl("B002MSN3QQ");
const ELTAMD_DERM = dermstoreSearchLink("EltaMD UV Clear SPF 46");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const LRP_EFFACLAR = amazonUrl("B002P3L99G");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const PC_BHA_AMZ = amazonUrl("B00949CTQQ");
const PC_CLEAR_MOIST = cjPaulasChoiceUrl("/clear-oil-free-moisturizer/380.html");
const PC_CLEAR_MOIST_AMZ = amazonUrl("B07HZWXGJ7");
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const UNSEEN_AMZ = amazonUrl("B0DPNL864S");
const DEW = awinGlowRecipeUrl("/products/watermelon-glow-niacinamide-dew-drops");
const FRESH_SOY = amazonUrl("B00AU9EBTC");
const FRESH_SOY_DERM = dermstoreSearchLink("Fresh Soy Makeup Removing Face Wash");
const PROTINI = amazonUrl("B07934S6WK");
const PROTINI_DERM = dermstoreSearchLink("Drunk Elephant Protini Polypeptide Cream");

const DISCLOSURE =
  "Affiliate disclosure: product links on this page may earn us a commission through Amazon Associates (tag glowguidelove-20 / CA glowguidelo0a-20), Paula's Choice (CJ), Glow Recipe (Awin), and Supergoop or Dermstore (Rakuten). The price you pay stays the same. Valentine pricing moves — treat ranges as approximate.";

function pick(
  category: string,
  brand: string,
  name: string,
  reason: string,
  affiliateUrl: string,
): GuideShopProduct {
  return { category, brand, name, reason, affiliateUrl };
}

const herPicks: GuideShopProduct[] = [
  pick(
    "Cleanser",
    "Fresh",
    "Soy Makeup Removing Face Wash",
    "Soft makeup melt-away that feels like a treat, not a chore.",
    FRESH_SOY,
  ),
  pick(
    "Serum",
    "Glow Recipe",
    "Watermelon Glow Niacinamide Dew Drops",
    "Dewy gift texture with a recognizable bottle.",
    DEW,
  ),
  pick(
    "Moisturizer",
    "Drunk Elephant",
    "Protini Polypeptide Cream",
    "Peptide cream when she wants a nicer jar than drugstore.",
    PROTINI,
  ),
  pick(
    "SPF",
    "Supergoop!",
    "Unseen Sunscreen SPF 50",
    "Clear SPF people hesitate to buy themselves.",
    UNSEEN,
  ),
  pick(
    "Budget serum",
    "The Ordinary",
    "Niacinamide 10% + Zinc 1%",
    "Small, useful, hard to mess up if you are unsure of her shelf.",
    TO_NIACINAMIDE,
  ),
];

const himPicks: GuideShopProduct[] = [
  pick(
    "Cleanser",
    "CeraVe",
    "Foaming Facial Cleanser",
    "No-story wash for gym-to-sink habits.",
    CERAVE_FOAMING,
  ),
  pick(
    "Moisturizer",
    "CeraVe",
    "PM Facial Moisturizing Lotion",
    "Light night cream so he does not skip moisture.",
    CERAVE_PM,
  ),
  pick(
    "Serum",
    "The Ordinary",
    "Niacinamide 10% + Zinc 1%",
    "One serum for oil and the look of pores.",
    TO_NIACINAMIDE,
  ),
  pick(
    "SPF",
    "EltaMD",
    "UV Clear SPF 46",
    "Facial SPF that does not feel like beach lotion.",
    ELTAMD,
  ),
  pick(
    "Alt wash",
    "Cetaphil",
    "Gentle Skin Cleanser",
    "Classic “just wash your face” bottle for beginners.",
    CETAPHIL,
  ),
];

const couplesPicks: GuideShopProduct[] = [
  pick(
    "Shared cleanser",
    "CeraVe",
    "Hydrating Facial Cleanser",
    "Gentle enough for mixed dry/normal bathrooms.",
    CERAVE_HYDRATING,
  ),
  pick(
    "Shared cream",
    "CeraVe",
    "Moisturizing Cream",
    "Tub both of you can finish through winter.",
    CERAVE_CREAM,
  ),
  pick(
    "Shared SPF",
    "EltaMD",
    "UV Clear SPF 46",
    "One facial SPF that suits oily and redness-prone days.",
    ELTAMD,
  ),
  pick(
    "His/hers serum fork",
    "The Ordinary",
    "Niacinamide 10% + Zinc 1%",
    "Budget oil-control bottle to share or split.",
    TO_NIACINAMIDE,
  ),
  pick(
    "Calm option",
    "La Roche-Posay",
    "Toleriane Double Repair",
    "Barrier lotion when one of you is reactive.",
    LRP_TOLERIANE,
  ),
];

const under30Picks: GuideShopProduct[] = [
  pick(
    "Serum",
    "The Ordinary",
    "Niacinamide 10% + Zinc 1%",
    "Usually lands well under $30.",
    TO_NIACINAMIDE,
  ),
  pick(
    "Hydration",
    "The Ordinary",
    "Hyaluronic Acid 2% + B5",
    "Damp-skin hydrator that layers under cream.",
    TO_HA,
  ),
  pick(
    "Cream",
    "The Ordinary",
    "Natural Moisturizing Factors + HA",
    "No-drama daily cream in a small footprint.",
    TO_NMF,
  ),
  pick(
    "Cleanser",
    "CeraVe",
    "Hydrating Facial Cleanser",
    "Safe surprise wash for most skin types.",
    CERAVE_HYDRATING,
  ),
  pick(
    "Gel cream",
    "Neutrogena",
    "Hydro Boost Water Gel",
    "Gel moisturizer gift energy without prestige pricing.",
    HYDRO_BOOST,
  ),
];

/** Valentine's Day gift guides appended into the main guides catalog. */
export const valentinesGuides: Guide[] = [
  {
    slug: "valentines-day-skincare-gifts-for-her",
    title: "Valentine's Day skincare gifts for her",
    description:
      "Thoughtful Valentine's skincare gifts for her — soft cleansers, dewy serums, peptide cream, and facial SPF she will actually finish.",
    eyebrow: "Valentine's Day",
    intro:
      "A Valentine's skincare gift works when it feels intentional, not like a random beauty aisle grab. Lead with texture and a clear job: a makeup-melting cleanser, a dewy serum, a nicer moisturizer, or the facial SPF she keeps putting off. Approximate price bands only. For tighter budgets see [Valentine's skincare gifts under $30](/guides/valentines-skincare-gifts-under-30). Holiday overlap: [best skincare gifts under $50](/guides/best-skincare-gifts-under-50) and [luxury skincare gifts](/guides/luxury-skincare-gifts). Prestige cream context: [Drunk Elephant Protini dupe](/dupes/drunk-elephant-protini-dupe).",
    quickPicks: herPicks,
    sections: [
      {
        heading: "How to pick a Valentine's gift for her",
        paragraphs: [
          "Choose one hero she will open daily — not a ten-step kit she will ignore.",
          "If you know her skin leans dry, gift cream or a soft cleanser. If she loves glow, Dew Drops or Unseen SPF feel giftable. When you are unsure, a gentle wash or facial SPF is safer than a strong acid.",
          "Include a short card: patch-test, start slow, and keep sunscreen in the morning.",
        ],
      },
      {
        heading: "Valentine's picks for her",
        paragraphs: [
          `Fresh Soy Makeup Removing Face Wash — usually around the low-$40s band ([shop on Amazon](${FRESH_SOY}); [search Dermstore](${FRESH_SOY_DERM})). Why gift it: a cult makeup melt-away that feels like a treat. Suits dry or makeup-heavy evenings.`,
          `Glow Recipe Watermelon Glow Niacinamide Dew Drops — usually mid-tier serum pricing ([shop on Glow Recipe](${DEW})). Why gift it: dewy texture with a recognizable bottle. Suits glow seekers who tolerate light fragrance after a patch test.`,
          `Drunk Elephant Protini Polypeptide Cream — usually around the mid-$60s band ([shop on Amazon](${PROTINI}); [search Dermstore](${PROTINI_DERM})). Why gift it: a peptide moisturizer with a clean-leaning reputation. Suits fragrance-avoidant firmness goals.`,
          `Supergoop Unseen Sunscreen SPF 50 — usually around $35–45 ([shop on Supergoop](${UNSEEN}); [also on Amazon](${UNSEEN_AMZ})). Why gift it: clear primer-feel SPF people hesitate to buy themselves. Suits oily or makeup days.`,
          `The Ordinary Niacinamide 10% + Zinc 1% — usually around $6–10 ([shop on Amazon](${TO_NIACINAMIDE}); [Amazon.ca](${TO_NIACINAMIDE_CA})). Why gift it: small, useful, hard to mess up. Suits oily or pore-focused skin when you are budget-aware.`,
          `La Roche-Posay Toleriane Double Repair — usually around $20–30 ([shop on Amazon](${LRP_TOLERIANE})). Why gift it: clinical barrier lotion with a calm reputation. Suits sensitive or depleted skin.`,
          `EltaMD UV Clear Broad-Spectrum SPF 46 — usually around $35–45 ([shop on Amazon](${ELTAMD}); [search Dermstore](${ELTAMD_DERM})). Why gift it: a facial SPF many people upgrade to and then refill. Suits oily, acne-prone, or redness-prone faces.`,
          `CeraVe Moisturizing Cream — usually around $15–25 ([shop on Amazon](${CERAVE_CREAM})). Why gift it: the tub people keep buying for dry cheeks. Suits winter dryness when prestige is not the goal.`,
        ],
      },
      {
        heading: "More gift ideas",
        paragraphs: [
          "Also browse [holiday gifts under $25](/guides/best-skincare-gifts-under-25), [gifts for sensitive skin](/guides/skincare-gift-ideas-for-sensitive-skin), and [couples skincare gift ideas](/guides/couples-skincare-gift-ideas) if you share a bathroom shelf.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "When the gift is peptide cream or a softer cleanse for dry skin.",
      },
      {
        id: "combo-dullness-clinical",
        title: "The Radiance Booster",
        blurb: "When you are gifting glow-leaning serum or SPF.",
      },
    ],
    relatedGuides: [
      {
        slug: "valentines-skincare-gifts-under-30",
        label: "Valentine's skincare gifts under $30",
      },
      {
        slug: "valentines-day-skincare-gifts-for-him",
        label: "Valentine's Day skincare gifts for him",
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
        slug: "couples-skincare-gift-ideas",
        label: "Couples skincare gift ideas",
      },
    ],
    faqs: [
      {
        question: "Is skincare a good Valentine's gift?",
        answer:
          "Yes if the bottle matches a habit she already has — cleanser, moisturizer, or SPF — instead of a novelty set she will not finish.",
      },
      {
        question: "What if I do not know her skin type?",
        answer:
          "Gift a gentle cleanser or facial SPF. Skip strong acids and retinoids unless you know she already uses them.",
      },
      {
        question: "Are these exact prices?",
        answer:
          "No. They are approximate ranges. Check the retailer at checkout — Valentine pricing moves.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Take the quiz for a matched routine, and see a clinician for prescription needs.",
      },
    ],
  },
  {
    slug: "valentines-day-skincare-gifts-for-him",
    title: "Valentine's Day skincare gifts for him",
    description:
      "Simple Valentine's skincare gifts for him — short routines, fragrance-light cleansers, light moisturizers, and SPF without a ten-step lecture.",
    eyebrow: "Valentine's Day",
    intro:
      "Most guys want fewer steps, not a vanity tray. For Valentine's, gift a cleanser, a light moisturizer, and SPF — or one serum that solves a named problem like oil or dryness. Keep fragrance low. Approximate ranges only. Overlaps our [skincare gifts for him](/guides/skincare-gifts-for-him) holiday list. For acne-leaning picks see [gifts for acne-prone skin](/guides/skincare-gifts-for-acne-prone-skin). Couples sharing products: [couples skincare gift ideas](/guides/couples-skincare-gift-ideas).",
    quickPicks: himPicks,
    sections: [
      {
        heading: "Keep the Valentine's routine short",
        paragraphs: [
          "Three steps beat ten: cleanse, moisturize, sunscreen. Add one treatment only if he asked for it.",
          "Skip heavy fragrance kits and glitter masks. Boring textures get used.",
          "Write the order on a card: wash → (optional serum) → cream → SPF in the morning.",
        ],
      },
      {
        heading: "Valentine's picks he will finish",
        paragraphs: [
          `CeraVe Foaming Facial Cleanser — usually around $12–18 ([shop on Amazon](${CERAVE_FOAMING})). Why gift it: a no-story wash for oily or combination faces. Suits gym-to-sink habits.`,
          `CeraVe Hydrating Facial Cleanser — usually around $12–18 ([shop on Amazon](${CERAVE_HYDRATING})). Why gift it: a creamier cleanse for dry or tight skin after shaving. Suits sensitive washers.`,
          `Cetaphil Gentle Skin Cleanser — drugstore pricing usually under $15 ([shop on Amazon](${CETAPHIL})). Why gift it: the classic “just wash your face” bottle. Suits beginners who hate foam.`,
          `CeraVe PM Facial Moisturizing Lotion — usually around $15–20 ([shop on Amazon](${CERAVE_PM})). Why gift it: light night cream with ceramides so he does not skip moisture. Suits oily or combination skin.`,
          `The Ordinary Niacinamide 10% + Zinc 1% — usually around $6–10 ([shop on Amazon](${TO_NIACINAMIDE}); [Amazon.ca](${TO_NIACINAMIDE_CA})). Why gift it: one serum for oil and the look of pores without a long routine. Suits shiny T-zones.`,
          `La Roche-Posay Effaclar Purifying Foaming Gel — usually around $15–25 ([shop on Amazon](${LRP_EFFACLAR})). Why gift it: a gel cleanser aimed at oily, blemish-prone skin. Suits breakout-prone teens and adults.`,
          `Paula's Choice CLEAR Oil-Free Moisturizer — usually around $35–45 ([shop Paula's Choice](${PC_CLEAR_MOIST}); [also on Amazon](${PC_CLEAR_MOIST_AMZ})). Why gift it: moisture without a greasy finish after treatments. Suits acne-aware combination skin.`,
          `EltaMD UV Clear Broad-Spectrum SPF 46 — usually around $35–45 ([shop on Amazon](${ELTAMD}); [search Dermstore](${ELTAMD_DERM})). Why gift it: facial SPF that does not feel like beach lotion. Suits anyone who “forgets” sunscreen.`,
          `Supergoop Unseen Sunscreen SPF 50 — usually around $35–45 ([shop on Supergoop](${UNSEEN}); [also on Amazon](${UNSEEN_AMZ})). Why gift it: clear SPF that disappears under the day. Suits oily skin and no-white-cast priorities.`,
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "When oil and breakouts are the real request behind “something for his face.”",
      },
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "A short starter set when he wants the fewest bottles possible.",
      },
    ],
    relatedGuides: [
      {
        slug: "skincare-gifts-for-him",
        label: "Skincare gifts for him",
      },
      {
        slug: "couples-skincare-gift-ideas",
        label: "Couples skincare gift ideas",
      },
      {
        slug: "valentines-skincare-gifts-under-30",
        label: "Valentine's skincare gifts under $30",
      },
      {
        slug: "skincare-gifts-for-acne-prone-skin",
        label: "Skincare gifts for acne-prone skin",
      },
      {
        slug: "best-skincare-gifts-under-25",
        label: "Best skincare gifts under $25",
      },
    ],
    faqs: [
      {
        question: "Will he use more than three products?",
        answer:
          "Often no. Lead with cleanser + moisturizer + SPF. Add a serum only if he named a concern.",
      },
      {
        question: "Is sunscreen a weird Valentine's gift for him?",
        answer:
          "It is one of the most useful. Pick a facial formula and write “morning, after moisturizer” on the card.",
      },
      {
        question: "What if he has acne?",
        answer:
          "Lean oil-free moisturizer, a gentle foaming wash, and skip heavy beard oils until he checks ingredients.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent rashes, cystic acne, or shaving wounds that will not heal need a clinician.",
      },
    ],
  },
  {
    slug: "couples-skincare-gift-ideas",
    title: "Couples skincare gift ideas",
    description:
      "Skincare gifts couples can share — gentle cleansers, barrier creams, facial SPF, and one optional serum without buying two full vanity trays.",
    eyebrow: "Valentine's Day",
    intro:
      "Couples gifts work when both people can use the same bottle — or when you buy one shared staple plus one personal add-on. Skip matching “his and hers” acid kits. Prefer a cleanser, a cream, and SPF that survive a shared bathroom shelf. Approximate ranges only. Pair with [Valentine's gifts for her](/guides/valentines-day-skincare-gifts-for-her) and [for him](/guides/valentines-day-skincare-gifts-for-him). Holiday lists: [gifts under $50](/guides/best-skincare-gifts-under-50). Prestige SPF context: [Supergoop Unseen for oily skin](/guides/supergoop-unseen-sunscreen-for-oily-skin).",
    quickPicks: couplesPicks,
    sections: [
      {
        heading: "What couples can actually share",
        paragraphs: [
          "Shared cleansers and moisturizers are easiest. Shared leave-on acids are harder — tolerance differs.",
          "One facial SPF on the counter gets used more than two half-finished bottles in separate drawers.",
          "If one partner is sensitive, lead fragrance-light and keep strong actives as optional personal gifts.",
        ],
      },
      {
        heading: "Shared Valentine's picks",
        paragraphs: [
          `CeraVe Hydrating Facial Cleanser — usually around $12–18 ([shop on Amazon](${CERAVE_HYDRATING})). Why gift it: gentle enough for mixed dry/normal bathrooms. Suits couples who want one wash.`,
          `CeraVe Moisturizing Cream — usually around $15–25 ([shop on Amazon](${CERAVE_CREAM})). Why gift it: a tub both of you can finish through winter. Suits dry or heater-season cheeks.`,
          `CeraVe PM Facial Moisturizing Lotion — usually around $15–20 ([shop on Amazon](${CERAVE_PM})). Why gift it: lighter lotion when one of you hates rich cream. Suits combination shared shelves.`,
          `EltaMD UV Clear Broad-Spectrum SPF 46 — usually around $35–45 ([shop on Amazon](${ELTAMD}); [search Dermstore](${ELTAMD_DERM})). Why gift it: one facial SPF that suits oily and redness-prone days. Suits “we both forget sunscreen” couples.`,
          `Supergoop Unseen Sunscreen SPF 50 — usually around $35–45 ([shop on Supergoop](${UNSEEN}); [also on Amazon](${UNSEEN_AMZ})). Why gift it: clear SPF that disappears under makeup or a bare face. Suits oily or makeup days.`,
          `The Ordinary Niacinamide 10% + Zinc 1% — usually around $6–10 ([shop on Amazon](${TO_NIACINAMIDE}); [Amazon.ca](${TO_NIACINAMIDE_CA})). Why gift it: a budget oil-control bottle to share or split. Suits shiny T-zones.`,
          `La Roche-Posay Toleriane Double Repair — usually around $20–30 ([shop on Amazon](${LRP_TOLERIANE})). Why gift it: barrier lotion when one of you is reactive. Suits sensitive-leaning pairs.`,
          `Vanicream Gentle Facial Cleanser — usually around $8–15 ([shop on Amazon](${VANICREAM})). Why gift it: near-empty of common irritants. Suits very reactive or freshly stripped skin.`,
          `Paula's Choice 2% BHA Liquid Exfoliant — usually around $30–40 ([shop Paula's Choice](${PC_BHA}); [also on Amazon](${PC_BHA_AMZ})). Why gift it: optional personal add-on for the partner who already tolerates leave-on acids — not a surprise for both.`,
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "A short shared starter set when you want the fewest bottles on the counter.",
      },
      {
        id: "sensitive-redness-clean",
        title: "The Calm Restore",
        blurb: "When one partner needs a calmer, fragrance-aware path.",
      },
    ],
    relatedGuides: [
      {
        slug: "valentines-day-skincare-gifts-for-her",
        label: "Valentine's Day skincare gifts for her",
      },
      {
        slug: "valentines-day-skincare-gifts-for-him",
        label: "Valentine's Day skincare gifts for him",
      },
      {
        slug: "best-skincare-gifts-under-50",
        label: "Best skincare gifts under $50",
      },
      {
        slug: "skincare-gift-ideas-for-sensitive-skin",
        label: "Skincare gift ideas for sensitive skin",
      },
      {
        slug: "valentines-skincare-gifts-under-30",
        label: "Valentine's skincare gifts under $30",
      },
    ],
    faqs: [
      {
        question: "Can we share the same cleanser?",
        answer:
          "Often yes. Pick a gentle wash both of you tolerate. If one partner is very oily and the other very dry, buy two washes instead of forcing one foam.",
      },
      {
        question: "Should we share a BHA?",
        answer:
          "Only if both already tolerate leave-on acids. Otherwise keep BHA as a personal gift and share moisturizer or SPF.",
      },
      {
        question: "What is the safest shared gift?",
        answer:
          "A facial SPF or a simple moisturizer. Those habits help both of you without guessing acid strength.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent rashes or breakouts need a clinician — not a shared bathroom experiment.",
      },
    ],
  },
  {
    slug: "valentines-skincare-gifts-under-30",
    title: "Valentine's skincare gifts under $30",
    description:
      "Sweet Valentine's skincare gifts that usually land under thirty dollars — The Ordinary staples, drugstore cleansers, and gel creams that still feel intentional.",
    eyebrow: "Valentine's Day",
    intro:
      "Under-$30 Valentine's gifts should feel useful, not cheap. Think fragrance-light serums and cleansers people actually finish. Treat thirty dollars as a shopping band — pricing moves. For fuller holiday lists see [gifts under $25](/guides/best-skincare-gifts-under-25) and [stocking stuffers under $15](/guides/skincare-stocking-stuffers-under-15). Prestige-to-drugstore context: browse [skincare dupes](/dupes).",
    quickPicks: under30Picks,
    sections: [
      {
        heading: "How to stay under about $30",
        paragraphs: [
          "Choose one bottle with a clear job: cleanse, hydrate, or oil control. Skip multi-step kits that blow the budget.",
          "The Ordinary and drugstore cleansers usually leave room for a card and wrapping.",
          "Avoid surprise retinoids and strong peels. Niacinamide, hyaluronic acid, and gentle washes are safer.",
        ],
      },
      {
        heading: "Under-$30 Valentine's picks",
        paragraphs: [
          `The Ordinary Niacinamide 10% + Zinc 1% — usually around $6–10 ([shop on Amazon](${TO_NIACINAMIDE}); [Amazon.ca](${TO_NIACINAMIDE_CA})). Why gift it: small, recognizable, and useful for oily or pore-prone skin.`,
          `The Ordinary Hyaluronic Acid 2% + B5 — usually around $8–12 ([shop on Amazon](${TO_HA})). Why gift it: damp-skin hydration that layers under cream. Suits dry or dehydrated faces.`,
          `The Ordinary Natural Moisturizing Factors + HA — usually around $8–12 ([shop on Amazon](${TO_NMF})). Why gift it: a no-drama daily cream. Suits minimalists.`,
          `The Ordinary Squalane Cleanser — usually around $10–15 ([shop on Amazon](${TO_SQUALANE})). Why gift it: a gentle melt-away cleanse. Suits dry or makeup days.`,
          `The Ordinary Azelaic Acid Suspension 10% — usually around $8–12 ([shop on Amazon](${TO_AZELAIC})). Why gift it: a leave-on for the look of texture and uneven tone. Suits people who already tolerate acids lightly — start slow.`,
          `CeraVe Hydrating Facial Cleanser — usually around $12–18 ([shop on Amazon](${CERAVE_HYDRATING})). Why gift it: the classic non-stripping wash. Suits dry, normal, or sensitive-leaning skin.`,
          `CeraVe PM Facial Moisturizing Lotion — usually around $15–20 ([shop on Amazon](${CERAVE_PM})). Why gift it: ceramides and niacinamide in a light lotion. Suits combination or oily skin.`,
          `Neutrogena Hydro Boost Water Gel — usually under $25 at drugstores ([shop on Amazon](${HYDRO_BOOST})). Why gift it: a gel moisturizer that feels like a treat without prestige pricing. Suits oily or combination skin.`,
          `Vanicream Gentle Facial Cleanser — usually around $8–15 ([shop on Amazon](${VANICREAM})). Why gift it: fragrance-free wash reactive skin already trusts. Suits sensitive faces.`,
          `CeraVe Hydrating Mineral Sunscreen SPF 30 — drugstore pricing usually under $30 ([shop on Amazon](${CERAVE_MINERAL})). Why gift it: accessible mineral SPF with barrier ingredients. Suits sun-shy sensitive skin — confirm live price at checkout.`,
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "A short budget routine when the Valentine gift is only the first step.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-skincare-gifts-under-25",
        label: "Best skincare gifts under $25",
      },
      {
        slug: "skincare-stocking-stuffers-under-15",
        label: "Skincare stocking stuffers under $15",
      },
      {
        slug: "valentines-day-skincare-gifts-for-her",
        label: "Valentine's Day skincare gifts for her",
      },
      {
        slug: "valentines-day-skincare-gifts-for-him",
        label: "Valentine's Day skincare gifts for him",
      },
      {
        slug: "drugstore-skincare-routine",
        label: "A skincare routine under $50",
      },
    ],
    faqs: [
      {
        question: "Is under $30 too cheap for Valentine's?",
        answer:
          "No. Many daily cleansers and serums people repurchase sit in this range. Thoughtfulness beats a dusty prestige sample.",
      },
      {
        question: "What if I do not know their skin type?",
        answer:
          "Gift a gentle cleanser or a simple moisturizer. Skip strong acids unless you know they already use them.",
      },
      {
        question: "Are these exact prices?",
        answer:
          "No. They are approximate bands. Check the retailer at checkout — Valentine pricing moves.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Take the quiz for a matched routine, and see a clinician for prescription needs.",
      },
    ],
  },
];
