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
      slug: "best-lightweight-moisturizer-for-oily-skin",
      label: "Best lightweight moisturizer for oily skin",
    },
    {
      slug: "how-to-control-an-oily-t-zone",
      label: "How to control an oily T-zone",
    },
    {
      slug: "niacinamide-for-oily-skin-and-pores",
      label: "Niacinamide for oily skin and pores",
    },
  ],
  "oily-acne-clean-budget": [
    {
      slug: "best-sunscreen-for-acne-prone-skin",
      label: "Best sunscreen for acne-prone skin",
    },
    {
      slug: "best-lightweight-moisturizer-for-oily-skin",
      label: "Lightweight gel moisturizers for oily skin",
    },
    {
      slug: "aha-vs-bha-for-dull-skin",
      label: "AHA vs BHA when dullness and congestion overlap",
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
  ],
  "sensitive-redness-clean": [
    {
      slug: "best-gentle-cleanser-for-sensitive-skin",
      label: "Best gentle cleanser for sensitive skin",
    },
    {
      slug: "how-to-calm-irritated-red-skin",
      label: "How to calm irritated red skin",
    },
    {
      slug: "best-moisturizer-for-rosacea-prone-skin",
      label: "Best moisturizer for rosacea-prone skin",
    },
    {
      slug: "fragrance-free-skincare-routine-for-sensitive-skin",
      label: "Fragrance-free routine for sensitive skin",
    },
  ],
  "dry-aging-clean-mid": [
    {
      slug: "best-moisturizer-for-dry-skin",
      label: "Best moisturizer for dry skin",
    },
    {
      slug: "fragrance-free-skincare-routine-for-sensitive-skin",
      label: "Fragrance-free sensitive-skin routine",
    },
    {
      slug: "mineral-vs-chemical-sunscreen-for-sensitive-skin",
      label: "Mineral vs chemical sunscreen for sensitive skin",
    },
  ],
};
