/**
 * Conservative, general shelf-life guidance for opened skincare.
 * Framed as educational defaults — always prefer printed PAO / expiry dates.
 */

export type PaoMonths = 6 | 12 | 18 | 24;

export type ProductShelfLifeId =
  | "sunscreen"
  | "vitamin-c-serum"
  | "retinol"
  | "exfoliating-acids"
  | "moisturizer"
  | "cleanser"
  | "eye-cream"
  | "face-oil"
  | "mascara-eye"
  | "lip-products"
  | "hyaluronic-acid-serum"
  | "benzoyl-peroxide"
  | "niacinamide-serum"
  | "azelaic-acid"
  | "toner"
  | "face-mask"
  | "unopened-default";

export type ProductShelfLife = {
  id: ProductShelfLifeId;
  label: string;
  /** Default months after opening when no PAO is chosen */
  defaultOpenMonths: number;
  /** Suggested PAO choices to show in the UI */
  commonPao: PaoMonths[];
  /** Prefer printed jar expiry over opened timer */
  preferPrintedExpiry?: boolean;
  signsGoneBad: string[];
  storageTips: string[];
  notes: string;
  /** Slug for companion guide when present */
  guideSlug?: string;
};

export const PRODUCT_SHELF_LIFE: ProductShelfLife[] = [
  {
    id: "sunscreen",
    label: "Sunscreen",
    defaultOpenMonths: 12,
    commonPao: [6, 12, 24],
    preferPrintedExpiry: true,
    signsGoneBad: [
      "Texture turns watery, grainy, or separates and will not remix",
      "Smell turns sharp, sour, or chemical compared with when you opened it",
      "Color shifts or the finish feels chalky or greasy in a new way",
      "You notice more stinging on skin that used to tolerate it",
    ],
    storageTips: [
      "Keep out of hot cars and direct sun — heat can break emulsions",
      "Close the cap tightly after each use",
      "Do not dilute sunscreen with other creams in the same bottle",
    ],
    notes:
      "Follow the printed expiry date on the package when one is listed. Opened-date guidance is a backup only. Replace sunscreen that has been heat-damaged even if the date has not passed.",
    guideSlug: "how-long-does-sunscreen-last",
  },
  {
    id: "vitamin-c-serum",
    label: "Vitamin C serum",
    defaultOpenMonths: 3,
    commonPao: [6, 12],
    signsGoneBad: [
      "Serum darkens from pale to deep orange or brown",
      "Smell turns metallic or sour",
      "Texture thickens, crystallizes, or separates",
    ],
    storageTips: [
      "Store opaque or amber bottles away from bright light and heat",
      "Keep the dropper clean and the bottle closed",
      "Buy sizes you will finish within a few months",
    ],
    notes:
      "L-ascorbic acid formulas often oxidize within a few months after opening. Color darkening is a common cue to replace the bottle. Follow any PAO printed on the pack.",
    guideSlug: "how-long-does-vitamin-c-serum-last",
  },
  {
    id: "retinol",
    label: "Retinol / retinoid",
    defaultOpenMonths: 6,
    commonPao: [6, 12],
    signsGoneBad: [
      "Unexpected color change or oil separation that will not mix back",
      "Strong off smell compared with day one",
      "More irritation than your usual adjustment period without other routine changes",
    ],
    storageTips: [
      "Keep cool and out of direct light",
      "Avoid leaving the jar open while you do other steps",
      "Do not store in a steamy shower cabinet if you can help it",
    ],
    notes:
      "Many leave-on retinoids are used within about 6–12 months after opening. Prefer the PAO symbol when printed. Discard anything that smells or looks wrong.",
    guideSlug: "how-long-does-retinol-last",
  },
  {
    id: "exfoliating-acids",
    label: "AHA / BHA exfoliant",
    defaultOpenMonths: 12,
    commonPao: [6, 12, 24],
    signsGoneBad: [
      "Liquid clouds, separates, or grows unexpected particles",
      "Cap or pad dries out and the formula no longer spreads evenly",
      "Smell turns vinegary or otherwise off from the original",
    ],
    storageTips: [
      "Wipe the bottle neck so the cap seals cleanly",
      "Keep away from high heat",
      "Do not dilute acids with water in the original bottle",
    ],
    notes:
      "Leave-on AHA and BHA liquids are often finished within about a year after opening when no PAO is listed. Replace contaminated applicators.",
    guideSlug: "how-long-does-exfoliating-acids-last",
  },
  {
    id: "moisturizer",
    label: "Moisturizer / cream",
    defaultOpenMonths: 12,
    commonPao: [6, 12, 24],
    signsGoneBad: [
      "Watery layer that will not remix, or grainy texture",
      "Mold spots, unusual fuzz, or color streaks",
      "Smell turns rancid or yeasty",
    ],
    storageTips: [
      "Jar products: scoop with clean fingers or a spatula",
      "Keep lids closed between uses",
      "Avoid leaving cream in a hot windowsill",
    ],
    notes:
      "Creams and lotions are commonly used within 6–12 months after opening. Jar formats pick up more contamination than pumps.",
    guideSlug: "how-long-does-moisturizer-last",
  },
  {
    id: "cleanser",
    label: "Cleanser",
    defaultOpenMonths: 12,
    commonPao: [12, 24],
    signsGoneBad: [
      "Smell turns sour or rancid",
      "Texture separates permanently or grows unexpected chunks",
      "Color changes dramatically",
    ],
    storageTips: [
      "Keep the cap closed so water does not sit in the bottle",
      "Rinse pump tips if residue builds up",
      "Store upright",
    ],
    notes:
      "Rinse-off cleansers are often fine for about a year after opening when sealed well. Follow PAO when printed.",
    guideSlug: "how-long-does-cleanser-last",
  },
  {
    id: "eye-cream",
    label: "Eye cream",
    defaultOpenMonths: 6,
    commonPao: [6, 12],
    signsGoneBad: [
      "Separation, graininess, or unexpected color change",
      "Off smell",
      "Stinging that is new for you without other product changes",
    ],
    storageTips: [
      "Use a clean spatula or washed fingertips",
      "Keep the tube tip clean",
      "Do not share eye products",
    ],
    notes:
      "Eye-area leave-ons are often replaced within about 6–12 months after opening. Discard sooner if contamination is possible.",
    guideSlug: "how-long-does-eye-cream-last",
  },
  {
    id: "face-oil",
    label: "Face oil",
    defaultOpenMonths: 12,
    commonPao: [6, 12],
    signsGoneBad: [
      "Smell turns rancid or like old crayons",
      "Oil thickens, clouds, or separates oddly",
      "Skin stings when it used to feel comfortable",
    ],
    storageTips: [
      "Keep away from heat and bright light",
      "Close droppers tightly",
      "Buy smaller bottles if you use oil slowly",
    ],
    notes:
      "Plant oils can go rancid. Many are used within about 6–12 months after opening. Smell is often the clearest cue.",
    guideSlug: "how-long-does-face-oil-last",
  },
  {
    id: "mascara-eye",
    label: "Mascara / eye makeup",
    defaultOpenMonths: 3,
    commonPao: [6],
    signsGoneBad: [
      "Dry, clumpy, or stringy texture",
      "Odd smell",
      "Any eye irritation, redness, or discharge — stop and seek care if needed",
    ],
    storageTips: [
      "Do not pump the wand (it pushes air and bacteria into the tube)",
      "Never share mascara",
      "Replace after eye infections as advised by a clinician",
    ],
    notes:
      "Mascara and similar eye products are typically replaced every few months after opening because of contamination risk near the eyes.",
    guideSlug: undefined,
  },
  {
    id: "lip-products",
    label: "Lip balm / lip product",
    defaultOpenMonths: 12,
    commonPao: [12, 24],
    signsGoneBad: [
      "Rancid or wax-crayon smell",
      "Texture crumbles, separates, or grows spots",
      "Flavor or scent turns sharply off",
    ],
    storageTips: [
      "Keep caps on",
      "Avoid dipping unclean fingers into pots",
      "Heat can melt and reform texture oddly — cool storage helps",
    ],
    notes:
      "Lip balms and sticks are often used within about a year after opening. Toss anything that smells rancid.",
    guideSlug: undefined,
  },
  {
    id: "hyaluronic-acid-serum",
    label: "Hyaluronic acid serum",
    defaultOpenMonths: 12,
    commonPao: [6, 12, 24],
    signsGoneBad: [
      "Cloudiness, unexpected particles, or mold-like spots",
      "Smell turns sour",
      "Texture thins to water or thickens into gel clumps",
    ],
    storageTips: [
      "Keep droppers clean",
      "Store away from heat",
      "Do not add water to “stretch” the bottle",
    ],
    notes:
      "Water-based HA serums are commonly finished within about 6–12 months after opening. Follow PAO when printed.",
    guideSlug: "how-long-does-hyaluronic-acid-serum-last",
  },
  {
    id: "benzoyl-peroxide",
    label: "Benzoyl peroxide",
    defaultOpenMonths: 3,
    commonPao: [6, 12],
    signsGoneBad: [
      "Product dries out, cakes, or will not dispense evenly",
      "Unexpected color change",
      "Bleaching of fabrics gets worse in a way that suggests the formula has broken down oddly — still handle BP carefully either way",
    ],
    storageTips: [
      "Keep the tube closed; BP can dry out",
      "Store cool and away from direct sun",
      "Wash hands after use — BP bleaches fabric",
    ],
    notes:
      "Benzoyl peroxide can lose strength and dry out after opening. Many people replace tubes within a few months; follow the label and PAO.",
    guideSlug: undefined,
  },
  {
    id: "niacinamide-serum",
    label: "Niacinamide serum",
    defaultOpenMonths: 12,
    commonPao: [6, 12, 24],
    signsGoneBad: [
      "Cloudiness, particles, or mold-like growth",
      "Off smell",
      "Separation that will not remix",
    ],
    storageTips: [
      "Close the dropper after each use",
      "Keep away from high heat",
      "Discard if the bottle tip looks contaminated",
    ],
    notes:
      "Simple niacinamide serums are often used within about a year after opening when no PAO is listed.",
    guideSlug: undefined,
  },
  {
    id: "azelaic-acid",
    label: "Azelaic acid",
    defaultOpenMonths: 12,
    commonPao: [6, 12],
    signsGoneBad: [
      "Graininess beyond the product’s normal texture",
      "Color or smell change",
      "Contamination around the tube opening",
    ],
    storageTips: [
      "Wipe the tube tip",
      "Store cool and closed",
      "Do not mix leftover product into other bottles",
    ],
    notes:
      "Azelaic leave-ons are commonly finished within about a year after opening. Prefer printed PAO dates.",
    guideSlug: undefined,
  },
  {
    id: "toner",
    label: "Toner / essence",
    defaultOpenMonths: 12,
    commonPao: [6, 12, 24],
    signsGoneBad: [
      "Cloudiness or floating particles",
      "Sour or fermented smell that is new",
      "Pad or cotton discoloration that transfers oddly",
    ],
    storageTips: [
      "Keep the opening clean",
      "Avoid dipping used cotton back into the bottle",
      "Store upright with the cap on",
    ],
    notes:
      "Watery toners and essences are often used within about a year after opening.",
    guideSlug: undefined,
  },
  {
    id: "face-mask",
    label: "Face mask (rinse-off)",
    defaultOpenMonths: 12,
    commonPao: [6, 12, 24],
    signsGoneBad: [
      "Mold, unexpected color streaks, or rancid smell",
      "Texture dries into unusable chalk",
      "Jar contamination from unclean fingers",
    ],
    storageTips: [
      "Use a clean spatula for jars",
      "Seal tightly after each use",
      "Do not add water to revive a dried mask",
    ],
    notes:
      "Rinse-off masks vary widely. When no PAO is printed, many people finish jars within about a year after opening.",
    guideSlug: undefined,
  },
  {
    id: "unopened-default",
    label: "Unopened skincare (general)",
    defaultOpenMonths: 30,
    commonPao: [12, 24],
    signsGoneBad: [
      "Package is swollen, leaking, or badly heat-warped",
      "Printed expiry has passed",
      "Product looks or smells wrong the moment you open it",
    ],
    storageTips: [
      "Store cool and dry, away from bathrooms that steam daily if you can",
      "Keep boxes sealed until you need them",
      "Rotate stock — open older backups first",
    ],
    notes:
      "Unopened products often last until the printed expiry. When no date is listed, many brands still suggest using items within a few years of purchase if stored well. Opened-date rules apply once you break the seal.",
    guideSlug: "how-long-does-unopened-skincare-last",
  },
];

export function getShelfLife(id: string): ProductShelfLife | undefined {
  return PRODUCT_SHELF_LIFE.find((item) => item.id === id);
}

export function addMonths(date: Date, months: number): Date {
  const result = new Date(date.getTime());
  const day = result.getDate();
  result.setMonth(result.getMonth() + months);
  if (result.getDate() < day) {
    result.setDate(0);
  }
  return result;
}

export function startOfLocalDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function daysBetween(from: Date, to: Date): number {
  const ms = startOfLocalDay(to).getTime() - startOfLocalDay(from).getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export type ExpiryResult = {
  tossBy: Date;
  daysLeft: number;
  status: "ok" | "soon" | "expired";
  basis: string;
  product: ProductShelfLife;
};

/**
 * Compute a toss-by date from opened date + optional PAO, or unopened expiry.
 * Sunscreen: printed expiry wins when provided.
 */
export function computeExpiry(input: {
  productId: ProductShelfLifeId;
  openedDate?: string;
  paoMonths?: PaoMonths | null;
  printedExpiry?: string | null;
  mode: "opened" | "unopened";
}): ExpiryResult | { error: string } {
  const product = getShelfLife(input.productId);
  if (!product) return { error: "Unknown product type." };

  const today = startOfLocalDay(new Date());

  if (input.mode === "unopened") {
    if (!input.printedExpiry) {
      return {
        error:
          "Add the printed expiry date for unopened products when you have one.",
      };
    }
    const tossBy = startOfLocalDay(new Date(input.printedExpiry + "T12:00:00"));
    if (Number.isNaN(tossBy.getTime())) {
      return { error: "That expiry date does not look valid." };
    }
    const daysLeft = daysBetween(today, tossBy);
    return {
      tossBy,
      daysLeft,
      status: daysLeft < 0 ? "expired" : daysLeft <= 30 ? "soon" : "ok",
      basis: "Printed expiry date on the unopened package",
      product,
    };
  }

  if (!input.openedDate) {
    return { error: "Add the date you opened the product." };
  }
  const opened = startOfLocalDay(new Date(input.openedDate + "T12:00:00"));
  if (Number.isNaN(opened.getTime())) {
    return { error: "That opened date does not look valid." };
  }
  if (opened.getTime() > today.getTime()) {
    return { error: "Opened date cannot be in the future." };
  }

  if (product.preferPrintedExpiry && input.printedExpiry) {
    const printed = startOfLocalDay(
      new Date(input.printedExpiry + "T12:00:00"),
    );
    if (Number.isNaN(printed.getTime())) {
      return { error: "That printed expiry date does not look valid." };
    }
    const daysLeft = daysBetween(today, printed);
    return {
      tossBy: printed,
      daysLeft,
      status: daysLeft < 0 ? "expired" : daysLeft <= 30 ? "soon" : "ok",
      basis: "Printed expiry date (preferred for sunscreen)",
      product,
    };
  }

  const months = input.paoMonths ?? product.defaultOpenMonths;
  const tossBy = addMonths(opened, months);
  const daysLeft = daysBetween(today, tossBy);
  const basis = input.paoMonths
    ? `PAO symbol ${input.paoMonths}M after opening`
    : `General opened guidance (~${product.defaultOpenMonths} months) — prefer a printed PAO when you have one`;

  return {
    tossBy,
    daysLeft,
    status: daysLeft < 0 ? "expired" : daysLeft <= 30 ? "soon" : "ok",
    basis,
    product,
  };
}
