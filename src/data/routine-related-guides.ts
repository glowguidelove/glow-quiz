/**
 * Guide suggestions shown on routine pages.
 * Kept separate from products.ts so affiliate/product data stays untouched.
 */
export type RoutineRelatedGuide = {
  slug: string;
  label: string;
};

export const routineRelatedGuides: Record<string, RoutineRelatedGuide[]> = {
  "oily-acne-clinical-budget": [
    {
      slug: "best-bha-exfoliant-for-beginners",
      label: "Best BHA exfoliant for beginners",
    },
    {
      slug: "best-moisturizer-for-oily-skin",
      label: "Best moisturizer for oily skin",
    },
    {
      slug: "best-acne-spot-treatment",
      label: "Best acne spot treatment",
    },
    {
      slug: "niacinamide-for-oily-skin-and-pores",
      label: "Niacinamide for oily skin and pores",
    },
    {
      slug: "purging-vs-breakout",
      label: "Purging vs breakout",
    },
    {
      slug: "pitted-acne-scars-vs-dark-marks",
      label: "Pitted acne scars vs dark marks",
    },
  ],
  "oily-acne-clean-budget": [
    {
      slug: "best-sunscreen-for-acne-prone-skin",
      label: "Best sunscreen for acne-prone skin",
    },
    {
      slug: "best-moisturizer-for-oily-skin",
      label: "Best moisturizer for oily skin",
    },
    {
      slug: "best-acne-spot-treatment",
      label: "Best acne spot treatment",
    },
    {
      slug: "purging-vs-breakout",
      label: "Purging vs breakout",
    },
  ],
  "combo-dullness-clinical": [
    {
      slug: "best-niacinamide-serum-for-beginners",
      label: "Best niacinamide serum for beginners",
    },
    {
      slug: "how-to-fix-dull-skin",
      label: "How to fix dull skin",
    },
    {
      slug: "vitamin-c-vs-niacinamide-for-dull-skin",
      label: "Vitamin C vs niacinamide for dull skin",
    },
    {
      slug: "aha-vs-bha-for-dull-skin",
      label: "AHA vs BHA for dull skin",
    },
    {
      slug: "how-to-layer-serums",
      label: "How to layer serums",
    },
    {
      slug: "how-long-does-it-take-for-skincare-to-work",
      label: "How long does skincare take to work",
    },
  ],
  "any-darkspots-clinical": [
    {
      slug: "best-sunscreen-for-dark-spots",
      label: "Best sunscreen for dark spots",
    },
    {
      slug: "tranexamic-acid-vs-alpha-arbutin",
      label: "Tranexamic acid vs alpha arbutin",
    },
    {
      slug: "how-to-get-rid-of-melasma-at-home",
      label: "Melasma at-home care basics",
    },
    {
      slug: "pitted-acne-scars-vs-dark-marks",
      label: "Pitted acne scars vs dark marks",
    },
    {
      slug: "azelaic-acid-and-vitamin-c",
      label: "Azelaic acid and vitamin C",
    },
  ],
  "dry-aging-clinical-premium": [
    {
      slug: "best-retinol-for-beginners",
      label: "Best retinol for beginners",
    },
    {
      slug: "best-retinol-for-beginners-over-40",
      label: "Best retinol for beginners over 40",
    },
    {
      slug: "cerave-resurfacing-retinol-vs-paulas-choice-1-retinol",
      label: "CeraVe vs Paula's Choice retinol comparison",
    },
    {
      slug: "why-is-my-skin-peeling-after-retinol",
      label: "Why is my skin peeling after retinol",
    },
    {
      slug: "can-you-use-niacinamide-with-retinol",
      label: "Can you use niacinamide with retinol",
    },
  ],
  "sensitive-redness-clean": [
    {
      slug: "best-gentle-cleanser-for-sensitive-skin",
      label: "Best gentle cleanser for sensitive skin",
    },
    {
      slug: "best-azelaic-acid-for-beginners",
      label: "Best azelaic acid for beginners",
    },
    {
      slug: "best-tinted-sunscreen",
      label: "Best tinted sunscreen",
    },
    {
      slug: "best-moisturizer-for-rosacea-prone-skin",
      label: "Best moisturizer for rosacea-prone skin",
    },
    {
      slug: "makeup-over-red-dry-skin",
      label: "Makeup over red, dry skin",
    },
  ],
  "dry-aging-clean-mid": [
    {
      slug: "best-moisturizer-for-dry-skin",
      label: "Best moisturizer for dry skin",
    },
    {
      slug: "best-hydrating-toner-for-dry-skin",
      label: "Best hydrating toner for dry skin",
    },
    {
      slug: "mineral-vs-chemical-sunscreen-for-sensitive-skin",
      label: "Mineral vs chemical sunscreen for sensitive skin",
    },
    {
      slug: "do-you-need-toner",
      label: "Do you need toner",
    },
    {
      slug: "why-is-my-skin-peeling-after-retinol",
      label: "Why is my skin peeling after retinol",
    },
  ],
};
