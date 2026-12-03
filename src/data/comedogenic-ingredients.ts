/**
 * Curated labels for a paste-in pore-clog / irritant checker.
 * Ratings are educational summaries of commonly cited comedogenicity
 * references (including historical rabbit-ear scales) — not a diagnosis,
 * and not a guarantee any formula will clog or clear pores.
 */

export type PoreFlagCategory =
  | "often-pore-clogging"
  | "fragrance"
  | "possible-irritant";

export interface ComedogenicIngredient {
  id: string;
  name: string;
  aliases: string[];
  category: PoreFlagCategory;
  /** Rough 0–5 style note when commonly cited; omit when not applicable. */
  rating?: number;
  note: string;
}

export const PORE_CLOG_DISCLAIMER =
  "Comedogenic ratings often come from old animal or small-lab tests. Concentration, the rest of the formula, and your skin all matter more than a single ingredient name. This tool is educational — not medical advice. Patch-test new products and see a clinician for persistent breakouts.";

export const comedogenicIngredients: ComedogenicIngredient[] = [
  {
    id: "coconut-oil",
    name: "Coconut oil / Cocos nucifera oil",
    aliases: ["coconut oil", "cocos nucifera oil", "cocos nucifera"],
    category: "often-pore-clogging",
    rating: 4,
    note: "Frequently cited as highly comedogenic in classic scales — richer face oils may congest oily or acne-prone skin.",
  },
  {
    id: "isopropyl-myristate",
    name: "Isopropyl myristate",
    aliases: ["isopropyl myristate", "ipm"],
    category: "often-pore-clogging",
    rating: 5,
    note: "Often ranked high on comedogenicity lists; common in some emollient textures.",
  },
  {
    id: "isopropyl-palmitate",
    name: "Isopropyl palmitate",
    aliases: ["isopropyl palmitate"],
    category: "often-pore-clogging",
    rating: 4,
    note: "Emollient ester often flagged for congestion risk on acne-prone skin.",
  },
  {
    id: "isopropyl-isostearate",
    name: "Isopropyl isostearate",
    aliases: ["isopropyl isostearate"],
    category: "often-pore-clogging",
    rating: 5,
    note: "Another isopropyl ester commonly listed as highly comedogenic.",
  },
  {
    id: "myristyl-myristate",
    name: "Myristyl myristate",
    aliases: ["myristyl myristate"],
    category: "often-pore-clogging",
    rating: 5,
    note: "Fatty ester often cited near the top of older comedogenicity tables.",
  },
  {
    id: "laureth-4",
    name: "Laureth-4",
    aliases: ["laureth-4", "laureth 4"],
    category: "often-pore-clogging",
    rating: 5,
    note: "Surfactant/emulsifier that appears on many “avoid if clog-prone” lists.",
  },
  {
    id: "algae-extract",
    name: "Algae extract",
    aliases: ["algae extract", "algae", "algal extract"],
    category: "often-pore-clogging",
    rating: 5,
    note: "Some algae extracts were rated highly comedogenic in classic tests — formulas vary widely.",
  },
  {
    id: "carrageenan",
    name: "Carrageenan",
    aliases: ["carrageenan", "chondrus crispus", "chondrus crispus extract"],
    category: "often-pore-clogging",
    rating: 5,
    note: "Thickener that shows up on older high-comedogenicity lists.",
  },
  {
    id: "wheat-germ-oil",
    name: "Wheat germ oil",
    aliases: ["wheat germ oil", "triticum vulgare germ oil", "triticum vulgare oil"],
    category: "often-pore-clogging",
    rating: 5,
    note: "Rich plant oil often flagged for congestion on oily or acne-prone faces.",
  },
  {
    id: "cocoa-butter",
    name: "Cocoa butter / Theobroma cacao seed butter",
    aliases: [
      "cocoa butter",
      "theobroma cacao seed butter",
      "theobroma cacao butter",
      "cacao butter",
    ],
    category: "often-pore-clogging",
    rating: 4,
    note: "Occlusive butter — helpful for dry body skin, often heavy for acne-prone faces.",
  },
  {
    id: "acetylated-lanolin",
    name: "Acetylated lanolin / Acetylated lanolin alcohol",
    aliases: [
      "acetylated lanolin",
      "acetylated lanolin alcohol",
      "lanolin alcohol",
    ],
    category: "often-pore-clogging",
    rating: 4,
    note: "Lanolin derivatives appear on many comedogenicity charts; also a sensitivity trigger for some.",
  },
  {
    id: "sodium-lauryl-sulfate",
    name: "Sodium lauryl sulfate (SLS)",
    aliases: ["sodium lauryl sulfate", "sls", "sodium dodecyl sulfate"],
    category: "often-pore-clogging",
    rating: 5,
    note: "Harsh surfactant more famous for irritation than “clogging,” but often listed on avoid-lists for reactive/acne-prone routines.",
  },
  {
    id: "oleic-acid",
    name: "Oleic acid",
    aliases: ["oleic acid"],
    category: "often-pore-clogging",
    rating: 3,
    note: "Fatty acid sometimes associated with congestion in higher amounts — context and % matter.",
  },
  {
    id: "stearic-acid",
    name: "Stearic acid",
    aliases: ["stearic acid"],
    category: "often-pore-clogging",
    rating: 2,
    note: "Common fatty acid; moderate classic ratings — usually fine in rinse-off cleansers, watch leave-ons if you clog easily.",
  },
  {
    id: "butyl-stearate",
    name: "Butyl stearate",
    aliases: ["butyl stearate"],
    category: "often-pore-clogging",
    rating: 3,
    note: "Emollient ester that appears on mid-to-high comedogenicity lists.",
  },
  {
    id: "hexylene-glycol",
    name: "Hexylene glycol",
    aliases: ["hexylene glycol"],
    category: "often-pore-clogging",
    rating: 2,
    note: "Solvent/humectant with modest classic ratings — flag for awareness, not automatic doom.",
  },
  {
    id: "lauric-acid",
    name: "Lauric acid",
    aliases: ["lauric acid"],
    category: "often-pore-clogging",
    rating: 4,
    note: "Fatty acid related to coconut chemistry; often cited as more clogging for facial leave-ons.",
  },
  {
    id: "myristic-acid",
    name: "Myristic acid",
    aliases: ["myristic acid"],
    category: "often-pore-clogging",
    rating: 3,
    note: "Fatty acid common in cleansers; leave-on context matters more than the name alone.",
  },
  {
    id: "fragrance",
    name: "Fragrance / Parfum",
    aliases: ["fragrance", "parfum", "aroma", "perfume"],
    category: "fragrance",
    note: "Umbrella label for scent blends — a frequent irritation trigger, especially on compromised barriers.",
  },
  {
    id: "linalool",
    name: "Linalool",
    aliases: ["linalool"],
    category: "fragrance",
    note: "Fragrance allergen often listed when scent components are broken out on the label.",
  },
  {
    id: "limonene",
    name: "Limonene",
    aliases: ["limonene"],
    category: "fragrance",
    note: "Citrus-associated fragrance component; can oxidize and irritate reactive skin.",
  },
  {
    id: "citronellol",
    name: "Citronellol",
    aliases: ["citronellol"],
    category: "fragrance",
    note: "Common fragrance allergen disclosed on many EU-style labels.",
  },
  {
    id: "geraniol",
    name: "Geraniol",
    aliases: ["geraniol"],
    category: "fragrance",
    note: "Rose-associated fragrance component; watch if scent flares your skin.",
  },
  {
    id: "eugenol",
    name: "Eugenol",
    aliases: ["eugenol"],
    category: "fragrance",
    note: "Spice-associated fragrance allergen for some sensitive users.",
  },
  {
    id: "essential-oils",
    name: "Essential oils (common)",
    aliases: [
      "essential oil",
      "essential oils",
      "lavender oil",
      "lavandula oil",
      "lavandula angustifolia oil",
      "tea tree oil",
      "melaleuca alternifolia leaf oil",
      "peppermint oil",
      "mentha piperita oil",
      "eucalyptus oil",
      "eucalyptus globulus oil",
      "rosemary oil",
      "rosmarinus officinalis oil",
      "citrus oil",
      "lemon oil",
      "citrus limon peel oil",
      "orange oil",
      "citrus aurantium dulcis oil",
      "bergamot oil",
      "citrus aurantium bergamia oil",
      "ylang ylang oil",
      "cananga odorata oil",
    ],
    category: "fragrance",
    note: "Plant oils used for scent or “natural” marketing — calming for some, irritating for reactive or acne-prone barriers.",
  },
  {
    id: "alcohol-denat",
    name: "Alcohol denat. / Denatured alcohol",
    aliases: [
      "alcohol denat",
      "alcohol denat.",
      "denatured alcohol",
      "sd alcohol",
      "sd alcohol 40",
      "alcohol denatured",
    ],
    category: "possible-irritant",
    note: "Drying alcohol that can sting or compromise a weak barrier — not the same as fatty alcohols like cetyl alcohol.",
  },
  {
    id: "isopropyl-alcohol",
    name: "Isopropyl alcohol",
    aliases: ["isopropyl alcohol", "isopropanol", "rubbing alcohol"],
    category: "possible-irritant",
    note: "Volatile alcohol that can feel stripping on dry or reactive faces.",
  },
  {
    id: "witch-hazel",
    name: "Witch hazel / Hamamelis",
    aliases: [
      "witch hazel",
      "hamamelis",
      "hamamelis virginiana",
      "hamamelis virginiana water",
      "hamamelis virginiana extract",
    ],
    category: "possible-irritant",
    note: "Astringent botanical — fine for some, drying or irritating for others depending on alcohol content.",
  },
  {
    id: "menthol",
    name: "Menthol",
    aliases: ["menthol"],
    category: "possible-irritant",
    note: "Cooling agent that can sting reactive or compromised skin.",
  },
  {
    id: "camphor",
    name: "Camphor",
    aliases: ["camphor"],
    category: "possible-irritant",
    note: "Sensory agent that may irritate sensitive or acne-treated skin.",
  },
];

export const EXAMPLE_INGREDIENT_LIST = `Water, Caprylic/Capric Triglyceride, Glycerin, Cetearyl Alcohol, Isopropyl Myristate, Coconut Oil, Fragrance, Linalool, Limonene, Alcohol Denat., Carbomer, Sodium Hydroxide, Phenoxyethanol`;
