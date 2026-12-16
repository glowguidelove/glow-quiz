import type { Guide, GuideShopProduct } from "@/data/guides";
import {
  amazonUrl,
  awinGlowRecipeUrl,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_AZELAIC = amazonUrl("B06WD5J8KY");
const TO_BHA = amazonUrl("B09NGJ1PRP");
const TO_NMF = amazonUrl("B07N74F8NP");
const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_FOAMING = amazonUrl("B00NQ3463K");
const CERAVE_PM = amazonUrl("B00365DABC");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const HYDRO_BOOST = amazonUrl("B00NR1YQHM");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const LRP_EFFACLAR = amazonUrl("B002P3L99G");
const ELTAMD = amazonUrl("B002MSN3QQ");
const ELTAMD_PHYSICAL = amazonUrl("B00C8FVZZY");
const ELTAMD_DERM = dermstoreSearchLink("EltaMD UV Clear SPF 46");
const FRESH_SOY = amazonUrl("B00AU9EBTC");
const PROTINI = amazonUrl("B07934S6WK");
const BAKUCHIOL = amazonUrl("B09XN69W4M");
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const UNSEEN_AMZ = amazonUrl("B0DPNL864S");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const PC_BHA_AMZ = amazonUrl("B00949CTQQ");
const PC_CLEAR_CLEANSER = amazonUrl("B06ZYNQZKF");
const PC_CLEAR_MOIST = cjPaulasChoiceUrl("/clear-oil-free-moisturizer/380.html");
const PC_CLEAR_MOIST_AMZ = amazonUrl("B07HZWXGJ7");
const PC_C15 = cjPaulasChoiceUrl("/c15-brightening-super-booster/808.html");
const DEW = awinGlowRecipeUrl("/products/watermelon-glow-niacinamide-dew-drops");
const PINK = awinGlowRecipeUrl(
  "/products/watermelon-glow-pink-juice-oil-free-refillable-moisturizer",
);
const PTR_WATER = amazonUrl("B00YP4XGOO");
const PANOXYL = amazonUrl("B081KL2QYJ");

const DISCLOSURE =
  "Affiliate disclosure: product links on this page may earn us a commission through Amazon Associates (tag glowguidelove-20), Paula's Choice (CJ), Glow Recipe or MISSHA (Awin), and Supergoop or Dermstore (Rakuten). The price you pay stays the same. These are editor's picks for skin type fit — not awards, rankings from paid tests, or medical advice.";

function pick(
  category: string,
  brand: string,
  name: string,
  reason: string,
  affiliateUrl: string,
): GuideShopProduct {
  return { category, brand, name, reason, affiliateUrl };
}

const dryPicks: GuideShopProduct[] = [
  pick(
    "Cleanser",
    "Fresh",
    "Soy Makeup Removing Face Wash",
    "Melts makeup without that tight after-feel dry skin hates.",
    FRESH_SOY,
  ),
  pick(
    "Hydrating serum",
    "The Ordinary",
    "Hyaluronic Acid 2% + B5 (with Ceramides)",
    "Budget damp-skin hydration that layers under cream.",
    TO_HA,
  ),
  pick(
    "Treatment",
    "Herbivore",
    "Bakuchiol Retinol Alternative Serum",
    "Gentler overnight option when classic retinol feels too sharp.",
    BAKUCHIOL,
  ),
  pick(
    "Moisturizer",
    "Drunk Elephant",
    "Protini Polypeptide Cream",
    "Peptide cream that feels like a real seal for dry cheeks.",
    PROTINI,
  ),
  pick(
    "Rich cream (budget)",
    "CeraVe",
    "Moisturizing Cream",
    "Ceramide tub for heaters, flights, and flaky patches.",
    CERAVE_CREAM,
  ),
  pick(
    "SPF",
    "Supergoop!",
    "Unseen Sunscreen SPF 50",
    "Clear finish that dry/makeup days still finish.",
    UNSEEN,
  ),
  pick(
    "Optional seal",
    "The Ordinary",
    "Natural Moisturizing Factors + HA",
    "Simple cream when you want zero fragrance drama.",
    TO_NMF,
  ),
];

const oilyPicks: GuideShopProduct[] = [
  pick(
    "Cleanser",
    "CeraVe",
    "Foaming Facial Cleanser",
    "Oil-aware wash with ceramides — not a squeaky strip.",
    CERAVE_FOAMING,
  ),
  pick(
    "Treatment",
    "Paula's Choice",
    "2% BHA Liquid Exfoliant",
    "Leave-on for clogged pores without a scrub.",
    PC_BHA,
  ),
  pick(
    "Serum",
    "The Ordinary",
    "Niacinamide 10% + Zinc 1%",
    "Oil-look and pore support at a refill price.",
    TO_NIACINAMIDE,
  ),
  pick(
    "Moisturizer",
    "Neutrogena",
    "Hydro Boost Water Gel",
    "Gel moisture so oily faces do not skip cream.",
    HYDRO_BOOST,
  ),
  pick(
    "SPF",
    "Supergoop!",
    "Unseen Sunscreen SPF 50",
    "Primer-feel SPF that oily makeup days actually wear.",
    UNSEEN,
  ),
  pick(
    "Backup SPF",
    "EltaMD",
    "UV Clear Broad-Spectrum SPF 46",
    "Oil-aware facial SPF with niacinamide many already tolerate.",
    ELTAMD,
  ),
  pick(
    "Budget BHA",
    "The Ordinary",
    "Salicylic Acid 2% Anhydrous Solution",
    "Starter leave-on when you want to try BHA gently.",
    TO_BHA,
  ),
];

const comboPicks: GuideShopProduct[] = [
  pick(
    "Cleanser",
    "Paula's Choice",
    "CLEAR Pore Normalizing Cleanser",
    "Balances a shiny T-zone without punishing dry cheeks.",
    PC_CLEAR_CLEANSER,
  ),
  pick(
    "Serum",
    "Glow Recipe",
    "Watermelon Glow Niacinamide Dew Drops",
    "Dewy niacinamide finish for mixed zones.",
    DEW,
  ),
  pick(
    "Brightening",
    "Paula's Choice",
    "C15 Super Booster",
    "Vitamin C booster when dullness is the combo complaint.",
    PC_C15,
  ),
  pick(
    "Moisturizer",
    "Glow Recipe",
    "Pink Juice Oil-Free Moisturizer",
    "Oil-free gel cream that zones well by amount.",
    PINK,
  ),
  pick(
    "Alt moisturizer",
    "Peter Thomas Roth",
    "Water Drench Cloud Cream",
    "Cloud-gel moisture when cheeks need more than a film.",
    PTR_WATER,
  ),
  pick(
    "SPF",
    "EltaMD",
    "UV Clear Broad-Spectrum SPF 46",
    "One facial SPF that does not split oily/dry zones badly.",
    ELTAMD,
  ),
  pick(
    "Optional BHA",
    "Paula's Choice",
    "2% BHA Liquid Exfoliant",
    "A few nights a week for T-zone congestion only.",
    PC_BHA,
  ),
];

const sensitivePicks: GuideShopProduct[] = [
  pick(
    "Cleanser",
    "Vanicream",
    "Gentle Facial Cleanser",
    "Fragrance-free wash reactive faces already trust.",
    VANICREAM,
  ),
  pick(
    "Alt cleanser",
    "CeraVe",
    "Hydrating Facial Cleanser",
    "Milky cleanse when Vanicream is out of stock.",
    CERAVE_HYDRATING,
  ),
  pick(
    "Treatment",
    "The Ordinary",
    "Azelaic Acid Suspension 10%",
    "Calm-leaning leave-on for the look of redness — start slow.",
    TO_AZELAIC,
  ),
  pick(
    "Moisturizer",
    "La Roche-Posay",
    "Toleriane Double Repair",
    "Ceramide lotion with a quiet clinical reputation.",
    LRP_TOLERIANE,
  ),
  pick(
    "Alt moisture",
    "CeraVe",
    "PM Facial Moisturizing Lotion",
    "Lighter ceramide lotion for sensitive combination days.",
    CERAVE_PM,
  ),
  pick(
    "SPF",
    "EltaMD",
    "UV Physical Broad-Spectrum SPF 41",
    "Mineral-forward SPF when chemical filters sting.",
    ELTAMD_PHYSICAL,
  ),
  pick(
    "Budget SPF",
    "CeraVe",
    "Hydrating Mineral Sunscreen SPF 30",
    "Drugstore mineral option with barrier ingredients.",
    CERAVE_MINERAL,
  ),
];

const acnePicks: GuideShopProduct[] = [
  pick(
    "Cleanser",
    "CeraVe",
    "Foaming Facial Cleanser",
    "Reliable oil-control cleanse with ceramides.",
    CERAVE_FOAMING,
  ),
  pick(
    "Treatment",
    "Paula's Choice",
    "2% BHA Liquid Exfoliant",
    "Leave-on for blackheads and clogged texture.",
    PC_BHA,
  ),
  pick(
    "Serum",
    "The Ordinary",
    "Niacinamide 10% + Zinc 1%",
    "Supports the look of oil and pores beside BHA nights.",
    TO_NIACINAMIDE,
  ),
  pick(
    "Moisturizer",
    "Paula's Choice",
    "CLEAR Oil-Free Moisturizer",
    "Gel-cream moisture that does not feel like a pore blanket.",
    PC_CLEAR_MOIST,
  ),
  pick(
    "SPF",
    "EltaMD",
    "UV Clear Broad-Spectrum SPF 46",
    "Facial SPF built for acne-adjacent daytime routines.",
    ELTAMD,
  ),
  pick(
    "Targeted wash",
    "PanOxyl",
    "Acne Foaming Wash",
    "Benzoyl peroxide wash when they already tolerate BP carefully.",
    PANOXYL,
  ),
  pick(
    "Alt cleanser",
    "La Roche-Posay",
    "Effaclar Purifying Foaming Gel",
    "Gel cleanse aimed at oily, blemish-prone skin.",
    LRP_EFFACLAR,
  ),
];

/** Best-of-2026 roundup guides appended into the main guides catalog. */
export const bestOf2026Guides: Guide[] = [
  {
    slug: "best-skincare-products-2026-dry-skin",
    title: "Best skincare products for dry skin (2026 editor's picks)",
    description:
      "Editor's 2026 dry-skin picks: gentle cleansers, hydrating serums, richer creams, and wearable SPF — drawn from products we already recommend, not invented awards.",
    eyebrow: "Best of 2026",
    intro:
      "These are GlowGuide editor's picks for dry skin in 2026 — products we already use across routines and guides, chosen for texture and barrier fit. This is not a paid awards list, lab ranking, or medical protocol. Take the [skin quiz](/quiz) if you want a matched routine, or start with the [dry skin routine](/guides/dry-skin-routine). Prestige cream context: [Drunk Elephant Protini dupe](/dupes/drunk-elephant-protini-dupe).",
    quickPicks: dryPicks,
    sections: [
      {
        heading: "How we picked for dry skin",
        paragraphs: [
          "Dry skin needs a non-stripping cleanse, water-binding layers on damp skin, and a cream that actually seals. We favored formulas already in our product catalog or long-standing guides.",
          "We skipped “miracle” claims and exact street prices. Check the retailer at checkout — stocking moves.",
          "If products sting, pause actives and read [skin barrier repair routine](/guides/skin-barrier-repair-routine) or [winter skin barrier repair](/guides/winter-skin-barrier-repair).",
        ],
      },
      {
        heading: "Editor's picks, explained",
        paragraphs: [
          `Cleanser — Fresh Soy Makeup Removing Face Wash ([shop on Amazon](${FRESH_SOY})). Why: amino-acid cleanse that does not leave dry faces squeaky.`,
          `Hydrating serum — The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([shop on Amazon](${TO_HA})). Why: damp-skin hydration that plays under richer cream. See [how to use hyaluronic acid on dry skin](/guides/how-to-use-hyaluronic-acid-on-dry-skin).`,
          `Treatment — Herbivore Bakuchiol Retinol Alternative Serum ([shop on Amazon](${BAKUCHIOL})). Why: overnight smoothing when retinol is too much. Compare [retinol vs bakuchiol](/guides/retinol-vs-bakuchiol).`,
          `Moisturizer — Drunk Elephant Protini Polypeptide Cream ([shop on Amazon](${PROTINI})). Why: peptide cream dry cheeks finish. Budget seal: CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})).`,
          `SPF — Supergoop Unseen Sunscreen SPF 50 ([shop on Supergoop](${UNSEEN}); [also on Amazon](${UNSEEN_AMZ})). Why: clear daily SPF dry/makeup days finish. Alternate mineral path: CeraVe Hydrating Mineral SPF 30 ([shop on Amazon](${CERAVE_MINERAL})).`,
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
        blurb: "Clean-leaning dry routine built around several of these picks.",
      },
      {
        id: "dry-aging-clinical-premium",
        title: "The Clinical Lift",
        blurb: "Richer clinical path when dry skin also wants stronger actives.",
      },
    ],
    relatedGuides: [
      { slug: "dry-skin-routine", label: "A skincare routine for dry, tight skin" },
      {
        slug: "best-moisturizer-for-dry-skin",
        label: "Best moisturizer for dry skin",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare routine for dry skin",
      },
      {
        slug: "best-skincare-products-2026-sensitive-skin",
        label: "Best skincare products for sensitive skin (2026)",
      },
      { slug: "is-tatcha-dewy-skin-cream-worth-it", label: "Is Tatcha Dewy Skin Cream worth it?" },
      { slug: "skincare-routine-in-your-50s", label: "Skincare routine in your 50s" },
      { slug: "is-neutrogena-hydro-boost-worth-it", label: "Is Hydro Boost worth it?" },
    ],
    faqs: [
      {
        question: "Are these ranked #1 awards?",
        answer:
          "No. They are editor's picks for dry-skin fit from products we already recommend.",
      },
      {
        question: "Do I need every product?",
        answer:
          "No. Start with cleanser, cream, and SPF. Add serum or bakuchiol once the basics feel comfortable.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Cracking, eczema flares, or persistent rash need a clinician.",
      },
    ],
  },
  {
    slug: "best-skincare-products-2026-oily-skin",
    title: "Best skincare products for oily skin (2026 editor's picks)",
    description:
      "Editor's 2026 oily-skin picks: foaming cleansers, BHA, niacinamide, gel moisture, and lightweight SPF — with honest reasons.",
    eyebrow: "Best of 2026",
    intro:
      "Oily skin does better with light textures and leave-on treatments that respect pores — not harsher scrubbing. These 2026 editor's picks come from products already in GlowGuide routines and guides. Take the [quiz](/quiz) for a full match, or read the [oily skin routine](/guides/oily-skin-routine). Clear SPF context: [Supergoop Unseen dupe](/dupes/supergoop-unseen-sunscreen-dupe).",
    quickPicks: oilyPicks,
    sections: [
      {
        heading: "How we picked for oily skin",
        paragraphs: [
          "We looked for cleansers that control oil without wrecking the barrier, a sensible BHA, niacinamide for the look of pores, gel moisture, and SPF people will wear.",
          "Paste heavy “glow oils” into the [pore-clogging checker](/tools/pore-clogging-checker) before you buy them.",
        ],
      },
      {
        heading: "Editor's picks, explained",
        paragraphs: [
          `Cleanser — CeraVe Foaming Facial Cleanser ([shop on Amazon](${CERAVE_FOAMING})). Why: ceramides plus foam that does not have to squeak to work.`,
          `Treatment — Paula's Choice 2% BHA Liquid Exfoliant ([shop Paula's Choice](${PC_BHA}); [also on Amazon](${PC_BHA_AMZ})). Why: leave-on for congestion. See [best BHA exfoliant for beginners](/guides/best-bha-exfoliant-for-beginners).`,
          `Serum — The Ordinary Niacinamide 10% + Zinc 1% ([shop on Amazon](${TO_NIACINAMIDE})). Why: oil-look support without a prestige markup. See [niacinamide for oily skin and pores](/guides/niacinamide-for-oily-skin-and-pores).`,
          `Moisturizer — Neutrogena Hydro Boost Water Gel ([shop on Amazon](${HYDRO_BOOST})). Why: gel cream oily faces finish. Alt oil-free: Paula's Choice CLEAR moisturizer ([shop Paula's Choice](${PC_CLEAR_MOIST}); [Amazon](${PC_CLEAR_MOIST_AMZ})).`,
          `SPF — Supergoop Unseen ([shop on Supergoop](${UNSEEN}); [Amazon](${UNSEEN_AMZ})) or EltaMD UV Clear ([shop on Amazon](${ELTAMD}); [Dermstore](${ELTAMD_DERM})). Why: facial SPF that does not feel like beach lotion.`,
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
        blurb: "When oily skin also breaks out — BHA and oil-free moisture.",
      },
      {
        id: "oily-acne-clean-budget",
        title: "The Gentle Clarifier",
        blurb: "A gentler oily/acne-leaning path.",
      },
    ],
    relatedGuides: [
      { slug: "oily-skin-routine", label: "A skincare routine for oily skin" },
      {
        slug: "best-lightweight-moisturizer-for-oily-skin",
        label: "Best lightweight moisturizer for oily skin",
      },
      {
        slug: "best-sunscreen-for-oily-skin",
        label: "Best sunscreen for oily skin",
      },
      {
        slug: "best-skincare-products-2026-acne-prone-skin",
        label: "Best skincare products for acne-prone skin (2026)",
      },
      { slug: "pregnancy-safe-skincare-routine", label: "Pregnancy-safe skincare routine" },
      { slug: "is-la-roche-posay-toleriane-worth-it", label: "Is La Roche-Posay Toleriane worth it?" },
      { slug: "is-skin1004-centella-ampoule-worth-it", label: "Is SKIN1004 centella worth it?" },
    ],
    faqs: [
      {
        question: "Should oily skin skip moisturizer?",
        answer:
          "No. Skipping cream often increases daytime shine. Use a gel or oil-free lotion.",
      },
      {
        question: "How often should I use BHA?",
        answer:
          "Start a few nights a week. Daily use is not a beginner default.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Cystic or scarring acne needs a clinician.",
      },
    ],
  },
  {
    slug: "best-skincare-products-2026-combination-skin",
    title: "Best skincare products for combination skin (2026 editor's picks)",
    description:
      "Editor's 2026 combination-skin picks: balancing cleansers, niacinamide dew, vitamin C, gel-creams, and one facial SPF for mixed zones.",
    eyebrow: "Best of 2026",
    intro:
      "Combination skin wants one routine with flexible amounts — not two unrelated shelves. These editor's picks for 2026 come from products already in our combo routines and guides. Take the [quiz](/quiz), or read the [combination skin routine](/guides/combination-skin-routine). Water-cream context: [Tatcha Water Cream dupe](/dupes/tatcha-water-cream-dupe).",
    quickPicks: comboPicks,
    sections: [
      {
        heading: "How we picked for combination skin",
        paragraphs: [
          "We favored cleansers that respect dry cheeks, treatments you can zone, gel-creams, and SPF that does not split the face into two textures.",
          "Use thinner layers on the T-zone and a bit more on cheeks. Same bottle, different dose — see [best moisturizer for combination skin](/guides/best-moisturizer-for-combination-skin).",
        ],
      },
      {
        heading: "Editor's picks, explained",
        paragraphs: [
          `Cleanser — Paula's Choice CLEAR Pore Normalizing Cleanser ([shop on Amazon](${PC_CLEAR_CLEANSER})). Why: T-zone oil without stripping cheeks.`,
          `Serum — Glow Recipe Dew Drops ([shop on Glow Recipe](${DEW})). Why: dewy niacinamide for mixed zones. Compare [Dew Drops vs Ordinary niacinamide](/guides/glow-recipe-dew-drops-vs-ordinary-niacinamide).`,
          `Brightening — Paula's Choice C15 Super Booster ([shop Paula's Choice](${PC_C15})). Why: vitamin C when dullness is the main combo complaint.`,
          `Moisturizer — Glow Recipe Pink Juice ([shop on Glow Recipe](${PINK})) or Peter Thomas Roth Water Drench ([shop on Amazon](${PTR_WATER})). Why: gel-cream textures that zone by amount.`,
          `SPF — EltaMD UV Clear ([shop on Amazon](${ELTAMD}); [Dermstore](${ELTAMD_DERM})). Why: one facial SPF for mixed oil and dry patches.`,
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
    ],
    routines: [
      {
        id: "combo-dullness-clinical",
        title: "The Radiance Booster",
        blurb: "Combo routine with brightening and balanced moisture.",
      },
    ],
    relatedGuides: [
      {
        slug: "combination-skin-routine",
        label: "A skincare routine for combination skin",
      },
      {
        slug: "how-to-control-an-oily-t-zone",
        label: "How to control an oily T-zone",
      },
      {
        slug: "best-skincare-products-2026-oily-skin",
        label: "Best skincare products for oily skin (2026)",
      },
      {
        slug: "best-skincare-products-2026-dry-skin",
        label: "Best skincare products for dry skin (2026)",
      },
    ],
    faqs: [
      {
        question: "Do I need separate moisturizers for T-zone and cheeks?",
        answer:
          "Usually no. One gel-cream with different amounts is easier to stick with.",
      },
      {
        question: "Can I use BHA only on my nose?",
        answer:
          "Yes — zone leave-ons if cheeks are dry or reactive.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
  },
  {
    slug: "best-skincare-products-2026-sensitive-skin",
    title: "Best skincare products for sensitive skin (2026 editor's picks)",
    description:
      "Editor's 2026 sensitive-skin picks: fragrance-light cleansers, azelaic acid, ceramide lotions, and mineral-friendly SPF — calm formulas, no hype awards.",
    eyebrow: "Best of 2026",
    intro:
      "Sensitive skin usually needs fewer products, not a longer soothing shelf. These 2026 editor's picks stick to fragrance-light basics already in our catalog. Take the [quiz](/quiz), read the [sensitive skin routine](/guides/sensitive-skin-routine), or go fragrance-free with the [fragrance-free sensitive routine](/guides/fragrance-free-skincare-routine-for-sensitive-skin).",
    quickPicks: sensitivePicks,
    sections: [
      {
        heading: "How we picked for sensitive skin",
        paragraphs: [
          "We prioritized short ingredient stories, ceramides, and mineral or calm facial SPF. Strong peels and fragrance kits stayed off the list.",
          "Patch-test anything new. Mid-flare, follow [how to calm irritated red skin](/guides/how-to-calm-irritated-red-skin) before adding azelaic.",
        ],
      },
      {
        heading: "Editor's picks, explained",
        paragraphs: [
          `Cleanser — Vanicream Gentle Facial Cleanser ([shop on Amazon](${VANICREAM})) or CeraVe Hydrating ([shop on Amazon](${CERAVE_HYDRATING})). Why: low-drama washes.`,
          `Treatment — The Ordinary Azelaic Acid Suspension 10% ([shop on Amazon](${TO_AZELAIC})). Why: calm-leaning leave-on for the look of redness — start slow. See [best azelaic acid for beginners](/guides/best-azelaic-acid-for-beginners).`,
          `Moisturizer — La Roche-Posay Toleriane Double Repair ([shop on Amazon](${LRP_TOLERIANE})) or CeraVe PM ([shop on Amazon](${CERAVE_PM})). Why: ceramide lotions without perfume theater.`,
          `SPF — EltaMD UV Physical SPF 41 ([shop on Amazon](${ELTAMD_PHYSICAL})) or CeraVe Hydrating Mineral SPF 30 ([shop on Amazon](${CERAVE_MINERAL})). Why: mineral-forward options when chemical filters sting.`,
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "The Calm Restore",
        blurb: "Gentle routine shape for reactive, redness-prone skin.",
      },
    ],
    relatedGuides: [
      {
        slug: "sensitive-skin-routine",
        label: "A skincare routine for skin that reacts easily",
      },
      {
        slug: "best-gentle-cleanser-for-sensitive-skin",
        label: "Best gentle cleanser for sensitive skin",
      },
      {
        slug: "best-mineral-sunscreen-for-sensitive-skin",
        label: "Best mineral sunscreen for sensitive skin",
      },
      {
        slug: "skincare-gift-ideas-for-sensitive-skin",
        label: "Skincare gift ideas for sensitive skin",
      },
    ],
    faqs: [
      {
        question: "Should sensitive skin use acids?",
        answer:
          "Only carefully. Azelaic is often better tolerated than strong glycolic peels — still patch-test and go slow.",
      },
      {
        question: "Is fragrance-free required?",
        answer:
          "Not always, but it is the safer default for surprise gifts and reactive faces.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Rosacea, eczema, or spreading rash need a clinician.",
      },
    ],
  },
  {
    slug: "best-skincare-products-2026-acne-prone-skin",
    title: "Best skincare products for acne-prone skin (2026 editor's picks)",
    description:
      "Editor's 2026 acne-prone picks: oil-aware cleansers, BHA, niacinamide, oil-free moisture, and facial SPF — practical bottles, not miracle claims.",
    eyebrow: "Best of 2026",
    intro:
      "Acne-prone skin needs consistency more than a ten-step shelf: cleanse, one leave-on treatment, light moisture, SPF every morning. These editor's picks for 2026 are products already wired through our affiliate helpers. Take the [quiz](/quiz), follow the [acne skincare routine](/guides/acne-skincare-routine), or compare gifts in [skincare gifts for acne-prone skin](/guides/skincare-gifts-for-acne-prone-skin).",
    quickPicks: acnePicks,
    sections: [
      {
        heading: "How we picked for acne-prone skin",
        paragraphs: [
          "We favored oil-aware cleansers, leave-on BHA, niacinamide, oil-free moisture, and facial SPF — not heavy balm kits.",
          "Benzoyl peroxide stays optional and only if already tolerated. Check new creams in the [pore-clogging checker](/tools/pore-clogging-checker).",
        ],
      },
      {
        heading: "Editor's picks, explained",
        paragraphs: [
          `Cleanser — CeraVe Foaming ([shop on Amazon](${CERAVE_FOAMING})) or La Roche-Posay Effaclar ([shop on Amazon](${LRP_EFFACLAR})). Why: gel/foam cleanses that fit oily, breakout-prone mornings.`,
          `Treatment — Paula's Choice 2% BHA ([shop Paula's Choice](${PC_BHA}); [Amazon](${PC_BHA_AMZ})). Why: leave-on for clogged pores. How-to: [how to use Paula's Choice 2% BHA](/guides/how-to-use-paulas-choice-2-percent-bha).`,
          `Serum — The Ordinary Niacinamide 10% + Zinc 1% ([shop on Amazon](${TO_NIACINAMIDE})). Why: oil-look support on non-irritating mornings.`,
          `Moisturizer — Paula's Choice CLEAR Oil-Free Moisturizer ([shop Paula's Choice](${PC_CLEAR_MOIST}); [Amazon](${PC_CLEAR_MOIST_AMZ})). Why: moisture without a greasy finish. See [best moisturizer for acne-prone skin](/guides/best-moisturizer-for-acne-prone-skin).`,
          `SPF — EltaMD UV Clear ([shop on Amazon](${ELTAMD}); [Dermstore](${ELTAMD_DERM})). Why: facial SPF acne-adjacent routines already use. See [best sunscreen for acne-prone skin](/guides/best-sunscreen-for-acne-prone-skin).`,
          `Optional wash — PanOxyl Acne Foaming Wash ([shop on Amazon](${PANOXYL})). Why: BP for stubborn spots when fabrics and dryness are understood.`,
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
        blurb: "Matched acne-aware routine using several of these picks.",
      },
      {
        id: "oily-acne-clean-budget",
        title: "The Gentle Clarifier",
        blurb: "Gentler acne-leaning path if skin is also reactive.",
      },
    ],
    relatedGuides: [
      {
        slug: "acne-skincare-routine",
        label: "A simple skincare routine for acne-prone skin",
      },
      {
        slug: "best-bha-exfoliant-for-beginners",
        label: "Best BHA exfoliant for beginners",
      },
      {
        slug: "purging-vs-breakout",
        label: "Purging vs breakout",
      },
      {
        slug: "best-skincare-products-2026-oily-skin",
        label: "Best skincare products for oily skin (2026)",
      },
    ],
    faqs: [
      {
        question: "Will these clear cystic acne?",
        answer:
          "Over-the-counter routines help mild congestion for many people. Painful cysts need a clinician.",
      },
      {
        question: "Can I use BHA and niacinamide together?",
        answer:
          "Many people do — often BHA at night and niacinamide in the morning. If you sting, separate days.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
  },
];
