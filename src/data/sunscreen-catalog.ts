import {
  amazonUrl,
  dermstoreSearchLink,
  misshaLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

export type SkinTypeTag =
  | "oily"
  | "dry"
  | "combination"
  | "sensitive"
  | "acne-prone"
  | "normal";

export type FinishTag = "matte" | "dewy" | "natural";

export type FilterType = "mineral" | "chemical" | "hybrid";

export type WhiteCastRisk = "low" | "medium" | "high";

export type SunscreenPick = {
  id: string;
  brand: string;
  name: string;
  spf?: number;
  skinTypes: SkinTypeTag[];
  finish?: FinishTag;
  whiteCastRisk?: WhiteCastRisk;
  filterType?: FilterType;
  tinted?: boolean;
  affiliateUrl: string;
  amazonUrl?: string;
  amazonAsin?: string;
  dermstoreUrl?: string;
  imageUrl?: string;
  guideSlug: string;
  blurb: string;
};

export type SunscreenFilters = {
  skinType?: SkinTypeTag | "any";
  finish?: FinishTag | "any";
  whiteCastRisk?: WhiteCastRisk | "any";
  filterType?: FilterType | "any";
  tinted?: "yes" | "no" | "any";
};

export const SUNSCREEN_CATALOG: SunscreenPick[] = [
  {
    id: "eltamd-uv-clear-spf-46",
    brand: "EltaMD",
    name: "UV Clear Broad-Spectrum SPF 46",
    spf: 46,
    skinTypes: ["oily", "acne-prone", "combination"],
    finish: "natural",
    whiteCastRisk: "low",
    affiliateUrl: amazonUrl("B002MSN3QQ"),
    amazonUrl: amazonUrl("B002MSN3QQ"),
    amazonAsin: "B002MSN3QQ",
    dermstoreUrl: dermstoreSearchLink("EltaMD UV Clear SPF 46"),
    imageUrl: "/products/eltamd-spf.jpg",
    guideSlug: "best-sunscreen-for-oily-skin",
    blurb:
      "Oil-free facial SPF with niacinamide that many oily and acne-prone faces tolerate.",
  },
  {
    id: "eltamd-uv-physical-spf-41",
    brand: "EltaMD",
    name: "UV Physical Broad-Spectrum SPF 41",
    spf: 41,
    skinTypes: ["sensitive", "acne-prone"],
    filterType: "mineral",
    tinted: true,
    affiliateUrl: amazonUrl("B00C8FVZZY"),
    amazonUrl: amazonUrl("B00C8FVZZY"),
    amazonAsin: "B00C8FVZZY",
    dermstoreUrl: dermstoreSearchLink("EltaMD UV Physical SPF 41"),
    imageUrl: "/products/eltamd-physical.jpg",
    guideSlug: "best-sunscreen-for-acne-prone-skin",
    blurb:
      "100% mineral tinted option when chemical filters sting or reactive skin needs a physical-filter finish.",
  },
  {
    id: "supergoop-unseen-spf-50",
    brand: "Supergoop!",
    name: "Unseen Sunscreen SPF 50",
    spf: 50,
    skinTypes: ["oily", "combination"],
    finish: "natural",
    whiteCastRisk: "low",
    filterType: "chemical",
    tinted: false,
    affiliateUrl: rakutenSupergoopUrl(
      "/products/unseen-sunscreen-spf-50?variant=41610274275426",
    ),
    amazonUrl: amazonUrl("B0DPNL864S"),
    amazonAsin: "B0DPNL864S",
    dermstoreUrl: dermstoreSearchLink("Supergoop Unseen Sunscreen SPF 50"),
    imageUrl: "/products/supergoop-unseen.jpg",
    guideSlug: "best-sunscreen-for-oily-skin",
    blurb:
      "Clear, primer-like chemical SPF with no white cast for oily makeup days.",
  },
  {
    id: "missha-glow-weightless-spf50",
    brand: "MISSHA",
    name: "Glow Weightless Priming Sunscreen SPF50+",
    spf: 50,
    skinTypes: ["oily", "combination", "normal"],
    whiteCastRisk: "low",
    affiliateUrl: misshaLink(
      "https://www.misshaus.com/products/missha-official-glow-weightless-priming-sunscreen-spf50-50ml-otc-blurring-primer-sunscreen-pore-smoothing-lightweight-for-oily-skin",
    ),
    amazonUrl: amazonUrl("B0GZSP8VR3"),
    amazonAsin: "B0GZSP8VR3",
    imageUrl: "/products/missha-glow-weightless-spf.jpg",
    guideSlug: "best-sunscreen-for-oily-skin",
    blurb:
      "Lightweight Korean priming SPF with a soft-blur finish and no white cast under makeup.",
  },
  {
    id: "lrp-anthelios-uv-hydra-spf-50",
    brand: "La Roche-Posay",
    name: "Anthelios UV Hydra Sunscreen SPF 50",
    spf: 50,
    skinTypes: ["oily", "acne-prone"],
    finish: "natural",
    affiliateUrl: amazonUrl("B0CM4JVK6H"),
    amazonUrl: amazonUrl("B0CM4JVK6H"),
    amazonAsin: "B0CM4JVK6H",
    guideSlug: "best-sunscreen-for-oily-skin",
    blurb:
      "Drugstore facial lotion SPF with everyday slip for oily and acne-adjacent routines.",
  },
  {
    id: "obagi-sun-shield-mineral-spf-50",
    brand: "Obagi",
    name: "Sun Shield Mineral Broad Spectrum SPF 50",
    spf: 50,
    skinTypes: ["dry", "normal"],
    finish: "natural",
    filterType: "mineral",
    affiliateUrl: amazonUrl("B017T7B08M"),
    amazonUrl: amazonUrl("B017T7B08M"),
    amazonAsin: "B017T7B08M",
    dermstoreUrl: dermstoreSearchLink("Obagi Sun Shield Mineral SPF 50"),
    imageUrl: "/products/obagi-spf.jpg",
    guideSlug: "anti-aging-skincare-routine",
    blurb:
      "All-mineral zinc and titanium SPF 50 with a sheer finish for retinol mornings.",
  },
  {
    id: "tula-protect-glow-spf-30",
    brand: "TULA",
    name: "Protect + Glow SPF 30",
    spf: 30,
    skinTypes: ["acne-prone", "normal"],
    finish: "dewy",
    filterType: "mineral",
    affiliateUrl: amazonUrl("B086RGJT4F"),
    amazonUrl: amazonUrl("B086RGJT4F"),
    amazonAsin: "B086RGJT4F",
    imageUrl: "/products/tula-spf.jpg",
    guideSlug: "best-sunscreen-for-acne-prone-skin",
    blurb:
      "Clean mineral sunscreen that doubles as a primer with a dewy glow.",
  },
  {
    id: "cerave-hydrating-mineral-spf-30",
    brand: "CeraVe",
    name: "Hydrating Mineral Sunscreen SPF 30",
    spf: 30,
    skinTypes: ["dry", "sensitive", "normal"],
    finish: "natural",
    whiteCastRisk: "medium",
    filterType: "mineral",
    affiliateUrl: amazonUrl("B07KL5K96X"),
    amazonUrl: amazonUrl("B07KL5K96X"),
    amazonAsin: "B07KL5K96X",
    guideSlug: "best-sunscreen-for-dry-skin",
    blurb:
      "Drugstore mineral cream with ceramides for dry or sensitive faces; mild cast that fades.",
  },
  {
    id: "lrp-anthelios-mineral-spf-50",
    brand: "La Roche-Posay",
    name: "Anthelios Mineral Sunscreen SPF 50",
    spf: 50,
    skinTypes: ["dry", "normal", "sensitive"],
    finish: "dewy",
    whiteCastRisk: "low",
    filterType: "mineral",
    tinted: true,
    affiliateUrl: amazonUrl("B007U54P36"),
    amazonUrl: amazonUrl("B007U54P36"),
    amazonAsin: "B007U54P36",
    guideSlug: "best-sunscreen-for-dry-skin",
    blurb:
      "Tinted mineral fluid with a slightly dewy finish that helps reduce chalky cast.",
  },
  {
    id: "missha-glow-dewy-spf40",
    brand: "MISSHA",
    name: "Glow Dewy Hydrating Sunscreen SPF40+",
    spf: 40,
    skinTypes: ["dry"],
    finish: "dewy",
    whiteCastRisk: "low",
    filterType: "chemical",
    affiliateUrl: misshaLink(
      "https://www.misshaus.com/products/missha-official-glow-dewy-hydrating-sunscreen-spf40-50ml-otc-hydrating-essence-sunscreen-no-white-cast-makeup-friendly",
    ),
    guideSlug: "best-sunscreen-for-dry-skin",
    blurb:
      "Essence-like dewy K-beauty SPF for dry or tight mornings when chemical filters are fine.",
  },
  {
    id: "neutrogena-ultra-gentle-spf-30",
    brand: "Neutrogena",
    name: "Ultra Gentle Daily Facial Moisturizer SPF 30",
    spf: 30,
    skinTypes: ["sensitive", "acne-prone"],
    affiliateUrl: amazonUrl("B0GHD8QSJM"),
    amazonUrl: amazonUrl("B0GHD8QSJM"),
    amazonAsin: "B0GHD8QSJM",
    imageUrl: "/products/neutrogena-ultra-gentle-spf.jpg",
    guideSlug: "drugstore-skincare-routine",
    blurb:
      "Fragrance-free, non-comedogenic facial moisturizer SPF for sensitive and acne-prone skin.",
  },
];

export function filterSunscreens(
  filters: SunscreenFilters = {},
): SunscreenPick[] {
  return SUNSCREEN_CATALOG.filter((pick) => {
    if (
      filters.skinType &&
      filters.skinType !== "any" &&
      !pick.skinTypes.includes(filters.skinType)
    ) {
      return false;
    }
    if (
      filters.finish &&
      filters.finish !== "any" &&
      pick.finish !== filters.finish
    ) {
      return false;
    }
    if (
      filters.whiteCastRisk &&
      filters.whiteCastRisk !== "any" &&
      pick.whiteCastRisk !== filters.whiteCastRisk
    ) {
      return false;
    }
    if (
      filters.filterType &&
      filters.filterType !== "any" &&
      pick.filterType !== filters.filterType
    ) {
      return false;
    }
    if (filters.tinted === "yes" && pick.tinted !== true) return false;
    if (filters.tinted === "no" && pick.tinted !== false) return false;
    return true;
  });
}

export function getSunscreenById(id: string): SunscreenPick | undefined {
  return SUNSCREEN_CATALOG.find((pick) => pick.id === id);
}
