import { dupesBatch2 } from "@/data/dupes-batch2";
import type { GuideSource, GuideTable } from "@/data/guides";
import { getDupeSources } from "@/data/guide-sources";
import { getDupeDates } from "@/data/page-dates";
import {
  amazonUrl,
  awinGlowRecipeUrl,
  cjPaulasChoiceUrl,
  dermstoreLink,
  dermstoreSearchLink,
  misshaLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

export interface DupeSection {
  heading: string;
  paragraphs: string[];
  /** Side-by-side comparison or size/price table. */
  table?: GuideTable;
}

export interface DupeFaq {
  question: string;
  answer: string;
}

export interface DupeRelatedLink {
  slug: string;
  label: string;
}

export interface DupePage {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  originalName: string;
  intro: string;
  sections: DupeSection[];
  relatedDupes: DupeRelatedLink[];
  relatedGuides: DupeRelatedLink[];
  faqs: DupeFaq[];
  /** Verifiable citations (PubMed/PMC, AAD, brand product/INCI pages). */
  sources?: GuideSource[];
  published?: string;
  reviewed?: string;
}

const DEW = awinGlowRecipeUrl("/products/watermelon-glow-niacinamide-dew-drops");
const PINK = awinGlowRecipeUrl(
  "/products/watermelon-glow-pink-juice-oil-free-refillable-moisturizer",
);
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const MISSHA_WEIGHTLESS = misshaLink(
  "https://www.misshaus.com/products/missha-official-glow-weightless-priming-sunscreen-spf50-50ml-otc-blurring-primer-sunscreen-pore-smoothing-lightweight-for-oily-skin",
);
const PC_CLEAR = cjPaulasChoiceUrl("/clear-oil-free-moisturizer/380.html");
const PC_C15 = cjPaulasChoiceUrl("/c15-brightening-super-booster/808.html");
const PC_AHA = cjPaulasChoiceUrl("/skin-perfecting-8pct-aha-gel/190.html");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);

const DISCLOSURE =
  "Affiliate disclosure: product links may earn commissions through Amazon Associates (tag glowguidelove-20), Paula's Choice (CJ), Glow Recipe or MISSHA (Awin), and Supergoop or Dermstore (Rakuten). The price you pay stays the same. Dupes are ingredient- and texture-based comparisons — not identical formulas.";

export const dupes: DupePage[] = [
  {
    slug: "glow-recipe-dew-drops-dupe",
    title: "Glow Recipe Dew Drops dupe",
    description:
      "Honest Glow Recipe Watermelon Glow Niacinamide Dew Drops alternatives: what the original does, cheaper niacinamide options, and who should splurge vs save.",
    eyebrow: "Dupe",
    originalName: "Glow Recipe Watermelon Glow Niacinamide Dew Drops",
    intro:
      "Glow Recipe Watermelon Glow Niacinamide Dew Drops are a dewy, lower-strength niacinamide emulsion people buy for glow and makeup grip — not a medical brightening treatment. This page compares the original to cheaper options that share niacinamide or a gel-cream finish. Nothing here is an identical copy. For a head-to-head with The Ordinary, see [Glow Recipe Dew Drops vs Ordinary niacinamide](/guides/glow-recipe-dew-drops-vs-ordinary-niacinamide). It is not medical advice. Take the quiz for a full match.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          `Watermelon Glow Niacinamide Dew Drops sit in Glow Recipe's mid-to-prestige price range and use a modest niacinamide percentage in a dewy emulsion with hyaluronic acid and watermelon extract. Fragrance is part of the experience for many people — patch test if you are sensitive. Shop the original on Glow Recipe ([shop on Glow Recipe](${DEW})).`,
          "Key ideas: glow finish, makeup-friendly slip, lower-strength niacinamide than many 10% watery serums. It is not a pore eraser and not a prescription pigment treatment.",
          "See also [best niacinamide serum for beginners](/guides/best-niacinamide-serum-for-beginners) if you are still choosing a first bottle.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          `The Ordinary Niacinamide 10% + Zinc 1% — best budget watery treatment serum ([shop on Amazon](${amazonUrl("B01MDTVZTZ")})). Similar: niacinamide for the look of oil and pores. Different: much higher percentage, fragrance-free watery texture, no dewy emulsion glow, zinc can feel odd under makeup if you over-apply.`,
          `CeraVe PM Facial Moisturizing Lotion — best when you want niacinamide inside a lightweight moisturizer instead of a glow serum ([shop on Amazon](${amazonUrl("B00365DABC")})). Similar: niacinamide plus ceramides for barrier comfort. Different: lotion finish, not a highlighting emulsion; lower “glass skin” drama.`,
          `Glow Recipe Watermelon Glow Pink Juice Oil-Free Moisturizer — not cheaper than Dew Drops for everyone, but a same-brand gel cream if you liked the watermelon family and want moisture more than a serum-highlighter ([shop on Glow Recipe](${PINK})). Similar: oil-free gel-cream vibe. Different: moisturizer step, not a niacinamide treatment serum.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar shopping goal: a niacinamide-forward step for the look of pores, oil, or dullness support.",
          "Different experience: Dew Drops sell finish and fragrance. Ordinary sells strength and simplicity. CeraVe PM sells barrier lotion with niacinamide built in.",
          "Do not expect Ordinary 10% to feel like a dewy primer. Do not expect Dew Drops to match a 10% watery serum’s intensity.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Dew Drops if the dewy emulsion and Glow Recipe texture are the reason you open the bottle — and fragrance passes a patch test.",
          "Save with The Ordinary if you want a fragrance-free treatment serum and will use fewer drops under moisturizer.",
          "Save with CeraVe PM if you want fewer steps and a lotion texture more than a glow serum.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "No drugstore bottle duplicates Glow Recipe’s exact emulsion, scent, or marketing claims.",
          "Niacinamide may support the look of oil and uneven tone for some people. It is not a medical treatment.",
          "See a clinician for sudden pigment changes or persistent cystic acne.",
        ],
      },
    ],
    relatedDupes: [
      { slug: "tatcha-water-cream-dupe", label: "Tatcha Water Cream dupe" },
      { slug: "glossier-futuredew-dupe", label: "Glossier Futuredew dupe" },
      { slug: "supergoop-unseen-sunscreen-dupe", label: "Supergoop Unseen dupe" },
    ],
    relatedGuides: [
      {
        slug: "glow-recipe-dew-drops-vs-ordinary-niacinamide",
        label: "Dew Drops vs Ordinary niacinamide",
      },
      {
        slug: "best-niacinamide-serum-for-beginners",
        label: "Best niacinamide serum for beginners",
      },
      {
        slug: "niacinamide-for-oily-skin-and-pores",
        label: "Niacinamide for oily skin and pores",
      },
    ],
    faqs: [
      {
        question: "Is there a perfect Dew Drops dupe?",
        answer:
          "No. Budget options can share niacinamide or a gel finish, but the dewy emulsion and scent profile are specific to Glow Recipe.",
      },
      {
        question: "Is The Ordinary stronger than Dew Drops?",
        answer:
          "The Ordinary’s common 10% niacinamide serum is a higher percentage watery treatment. Dew Drops use a lower percentage in a dewy emulsion. Stronger on paper is not always better for reactive skin.",
      },
      {
        question: "Can I use Dew Drops under sunscreen?",
        answer:
          "Yes if both are tolerated. Use a thin layer, wait, then SPF. If the pair pills, use Dew Drops at night only.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Take the GlowGuide quiz for a routine match, and see a clinician for medical concerns.",
      },
    ],
  },
  {
    slug: "supergoop-unseen-sunscreen-dupe",
    title: "Supergoop Unseen sunscreen dupe",
    description:
      "Honest Supergoop Unseen SPF 50 alternatives for oily skin: clear and lightweight facial SPFs, what matches the finish, and what does not.",
    eyebrow: "Dupe",
    originalName: "Supergoop Unseen Sunscreen SPF 50",
    intro:
      "Supergoop Unseen Sunscreen SPF 50 is a clear, primer-like chemical SPF popular for oily and makeup days. This page compares it to other lightweight facial SPFs — not identical clear gels. For a deeper Unseen review, see [Supergoop Unseen sunscreen for oily skin](/guides/supergoop-unseen-sunscreen-for-oily-skin). For a wider oily-skin shortlist, see [best sunscreen for oily skin](/guides/best-sunscreen-for-oily-skin). It is not medical advice.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          `Unseen is a clear, oil-free chemical sunscreen with a velvety, primer-like finish and broad spectrum SPF 50. It sits in Supergoop’s prestige facial-SPF price range. Shop the original via our Rakuten helper ([shop on Supergoop](${UNSEEN}); [search Dermstore](${dermstoreSearchLink("Supergoop Unseen Sunscreen SPF 50")}); [also on Amazon](${amazonUrl("B0DPNL864S")})).`,
          "Key ideas: invisible finish, makeup grip, chemical filters. It is not a mineral sunscreen and not a moisturizer replacement for dry cheeks.",
        ],
      },
      {
        heading: "Cheaper or different-finish alternatives",
        paragraphs: [
          `La Roche-Posay Anthelios UV Hydra Sunscreen SPF 50 — best drugstore lotion slip when you want daily SPF without a clear gel ([shop on Amazon](${amazonUrl("B0CM4JVK6H")})). Similar: facial SPF 50, lighter than body sunscreen. Different: lotion texture, not a clear primer gel.`,
          `MISSHA Glow Weightless Priming Sunscreen SPF50+ — best soft-blur K-beauty priming finish ([shop on MISSHA](${MISSHA_WEIGHTLESS}); [also on Amazon](${amazonUrl("B0GZSP8VR3")})). Similar: makeup-friendly priming feel. Different: not clear/invisible the same way; K-beauty filter system and finish.`,
          `EltaMD UV Clear Broad-Spectrum SPF 46 — best when you want a familiar facial fluid many oily or redness-prone faces already tolerate ([shop on Amazon](${amazonUrl("B002MSN3QQ")}); [search Dermstore](${dermstoreSearchLink("EltaMD UV Clear")})). Similar: face SPF for oily/acne-adjacent routines. Different: not a clear silicone-gel primer; finish and filters differ.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: a wear-every-day facial SPF that does not feel like beach lotion.",
          "Different: Unseen’s clear gel is hard to clone. Drugstore lotions and K-beauty priming SPFs solve wearability differently.",
          "If chemical filters sting, none of these “clear gel” vibes beat a mineral option you will actually wear — see [mineral vs chemical sunscreen for sensitive skin](/guides/mineral-vs-chemical-sunscreen-for-sensitive-skin).",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Unseen if the clear primer finish is why you rebuy SPF.",
          "Save with Anthelios UV Hydra if a lotion SPF at drugstore pricing keeps you consistent.",
          "Choose MISSHA if you want a soft-blur priming SPF and like K-beauty textures.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "No bottle is a perfect Unseen clone. Finish and filter systems differ.",
          "SPF only works when you apply enough and reapply outdoors.",
          "See a clinician for sunscreen allergy or severe photosensitivity questions.",
        ],
      },
    ],
    relatedDupes: [
      { slug: "glow-recipe-dew-drops-dupe", label: "Glow Recipe Dew Drops dupe" },
      { slug: "tatcha-water-cream-dupe", label: "Tatcha Water Cream dupe" },
    ],
    relatedGuides: [
      {
        slug: "supergoop-unseen-sunscreen-for-oily-skin",
        label: "Supergoop Unseen for oily skin",
      },
      {
        slug: "best-sunscreen-for-oily-skin",
        label: "Best sunscreen for oily skin",
      },
      {
        slug: "best-sunscreen-for-acne-prone-skin",
        label: "Best sunscreen for acne-prone skin",
      },
    ],
    faqs: [
      {
        question: "Is there a drugstore Unseen dupe that is also clear?",
        answer:
          "True clear-gel matches are uncommon at drugstore prices. Most “dupes” are lighter lotions or priming SPFs with a different finish.",
      },
      {
        question: "Can I use Unseen on dry skin?",
        answer:
          "Some dry faces find it too matte or gripping. Hydrating SPFs or cream under SPF may feel better — see the dry-skin SPF guide.",
      },
      {
        question: "Is Unseen mineral?",
        answer:
          "No. It is a chemical-filter facial SPF. Choose mineral if chemical filters sting.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Take the quiz for a matched routine.",
      },
    ],
  },
  {
    slug: "drunk-elephant-protini-dupe",
    title: "Drunk Elephant Protini dupe",
    description:
      "Honest Drunk Elephant Protini polypeptide cream alternatives: peptides, texture, and cheaper moisturizers that are similar in goal — not identical formulas.",
    eyebrow: "Dupe",
    originalName: "Drunk Elephant Protini Polypeptide Cream",
    intro:
      "Drunk Elephant Protini is a prestige polypeptide moisturizer people buy for firmness marketing and a cushiony cream texture. This page compares ingredient themes — peptides, amino acids, humectants — to cheaper options. None are the same cream. Locate the original on Amazon when you want that listing ([shop on Amazon](" +
      amazonUrl("B07934S6WK") +
      ")). It is not medical advice. Take the quiz for a full match.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "Protini is a polypeptide cream in Drunk Elephant’s prestige moisturizer price range. Marketing centers on a nine-peptide blend plus amino acids and support ingredients in a rich cream. Fragrance-free positioning is part of the brand story — always check the current label.",
          "Key ideas: peptide-forward cream, cushy texture, prestige price. It is not a retinoid and not a medical firming treatment.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          `The Ordinary Multi-Peptide + HA (formerly Buffet) — best budget multi-peptide serum to layer under a simple cream ([shop on Amazon](${amazonUrl("B0BLHW7JZM")})). Similar: multiple peptides plus hyaluronic acid for the look of firmness support. Different: watery serum, not a rich cream; you still need a moisturizer on top.`,
          `CeraVe Moisturizing Cream — best drugstore barrier cream when dryness — not peptide marketing — is the real problem ([shop on Amazon](${amazonUrl("B087GNBPXT")})). Similar: rich cream seal. Different: ceramides and humectants, not a multi-peptide spotlight formula.`,
          `CeraVe PM Facial Moisturizing Lotion — best lighter drugstore lotion with niacinamide if Protini feels too heavy ([shop on Amazon](${amazonUrl("B00365DABC")})). Similar: daily face moisturizer habit. Different: niacinamide lotion, not polypeptide prestige cream.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: a night or day cream people hope will support the look of firmness and comfort.",
          "Different: Protini’s peptide blend and cream chassis are not copied by CeraVe. Ordinary Multi-Peptide is a serum step, not a cream dupe by texture.",
          "If your barrier is dry, ceramides may matter more than peptide count. See [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin).",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Protini if you specifically want that cream’s peptide story and texture after sampling.",
          "Save with Ordinary Multi-Peptide + a basic cream if peptides are the shopping goal and budget matters.",
          "Save with CeraVe cream if dryness and barrier repair are the actual complaint.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "Peptide moisturizers are not proven “Botox in a jar.” Expect comfort and gradual look-of-firmness support at best.",
          "We do not invent clinical scores comparing Protini to drugstore creams.",
          "See a clinician for significant aging or medical skin concerns.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "drunk-elephant-lala-retro-dupe",
        label: "Drunk Elephant Lala Retro dupe",
      },
      {
        slug: "la-mer-moisturizing-cream-dupe",
        label: "La Mer Moisturizing Cream dupe",
      },
      { slug: "tatcha-water-cream-dupe", label: "Tatcha Water Cream dupe" },
    ],
    relatedGuides: [
      {
        slug: "best-moisturizer-for-dry-skin",
        label: "Best moisturizer for dry skin",
      },
      {
        slug: "best-ceramide-moisturizer-for-sensitive-skin",
        label: "Best ceramide moisturizer for sensitive skin",
      },
      {
        slug: "anti-aging-skincare-routine",
        label: "Anti-aging skincare routine",
      },
    ],
    faqs: [
      {
        question: "Is CeraVe a Protini dupe?",
        answer:
          "No. CeraVe is a ceramide barrier cream. Protini is a prestige peptide cream. They can share a “rich moisturizer” job without matching ingredients.",
      },
      {
        question: "Can The Ordinary Multi-Peptide replace Protini alone?",
        answer:
          "It can cover a peptide serum step, but it is not a cream. Most faces still want a moisturizer after it.",
      },
      {
        question: "Do peptides work with retinol?",
        answer:
          "Many people use peptides on recovery nights or under moisturizer while retinoids are scheduled separately. Patch test and go slow.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Take the quiz for a matched routine.",
      },
    ],
  },
  {
    slug: "la-mer-moisturizing-cream-dupe",
    title: "La Mer Moisturizing Cream dupe",
    description:
      "Honest La Mer Moisturizing Cream alternatives: rich barrier creams, what “miracle cream” marketing skips, and drugstore options that hydrate without the prestige price.",
    eyebrow: "Dupe",
    originalName: "La Mer Moisturizing Cream",
    intro:
      "La Mer Moisturizing Cream is a luxury rich cream people buy for dense moisture and brand ritual as much as for a single hero ingredient. This page compares richer drugstore creams that share a barrier-repair job — not the same ferment complex or scent experience. Find the original via Dermstore search ([search Dermstore](" +
      dermstoreSearchLink("La Mer Moisturizing Cream") +
      ")). It is not medical advice.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "La Mer’s cream sits in a high luxury price range. Marketing centers on a fermented seaweed complex and a rich, occlusive cream texture. Exact formulas change over time — read the current jar.",
          "Key ideas: very rich cream, luxury ritual, fragrance/sensory experience for many users. It is not a prescription eczema treatment.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          `CeraVe Moisturizing Cream — best drugstore ceramide cream for face and body dryness ([shop on Amazon](${amazonUrl("B087GNBPXT")})). Similar: rich cream that seals in water. Different: ceramides/cholesterol/fatty-acid barrier focus, no luxury ferment story, usually fragrance-free.`,
          `La Roche-Posay Toleriane Double Repair Face Moisturizer — best lighter clinical lotion if La Mer feels too heavy ([shop on Amazon](${amazonUrl("B01N9SPQHQ")})). Similar: barrier-minded moisturizer with ceramides and niacinamide. Different: lotion slip, not a dense luxury cream.`,
          `CeraVe PM Facial Moisturizing Lotion — best night lotion when you want ceramides without a tub cream ([shop on Amazon](${amazonUrl("B00365DABC")})). Similar: daily moisturizer habit. Different: lighter texture and niacinamide lotion formula.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: stop tightness and flaking with a richer cream.",
          "Different: La Mer sells ritual and a proprietary complex. CeraVe sells transparent barrier lipids at drugstore pricing.",
          "If fragrance bothers you, drugstore fragrance-free creams are often easier to live with than luxury scented jars.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on La Mer if the sensory ritual is the product for you and your budget absorbs luxury moisturizers.",
          "Save with CeraVe cream if dryness and barrier repair are the real complaint.",
          "Choose Toleriane if you want a lighter clinical moisturizer under SPF and makeup.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "No drugstore cream is “La Mer without the label.” Texture and proprietary complexes differ.",
          "Rich creams can feel greasy on oily or acne-prone skin.",
          "See a clinician for eczema, dermatitis, or cracked painful skin.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "drunk-elephant-protini-dupe",
        label: "Drunk Elephant Protini dupe",
      },
      {
        slug: "kiehls-ultra-facial-cream-dupe",
        label: "Kiehl's Ultra Facial Cream dupe",
      },
      { slug: "tatcha-dewy-skin-cream-dupe", label: "Tatcha Dewy Skin Cream dupe" },
    ],
    relatedGuides: [
      {
        slug: "best-moisturizer-for-dry-skin",
        label: "Best moisturizer for dry skin",
      },
      {
        slug: "cerave-vs-la-roche-posay-moisturizer",
        label: "CeraVe vs La Roche-Posay moisturizer",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare routine for dry skin",
      },
    ],
    faqs: [
      {
        question: "Is CeraVe as good as La Mer?",
        answer:
          "For barrier dryness, many people do well with ceramide creams. That is not the same as matching La Mer’s sensory experience or proprietary complex.",
      },
      {
        question: "Can oily skin use La Mer?",
        answer:
          "Often it feels too rich. Gel-creams may suit better — see combination and oily moisturizer guides.",
      },
      {
        question: "Do I need luxury cream if I use hyaluronic acid?",
        answer:
          "Hyaluronic acid hydrates; a cream seals. You can use both without buying luxury pricing.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Take the quiz for a matched routine.",
      },
    ],
  },
  {
    slug: "skinceuticals-ce-ferulic-dupe",
    title: "SkinCeuticals C E Ferulic dupe",
    description:
      "Honest SkinCeuticals C E Ferulic alternatives: what the original formula is known for, cheaper vitamin C options, and why “identical” claims are usually wrong.",
    eyebrow: "Dupe",
    originalName: "SkinCeuticals C E Ferulic",
    intro:
      "SkinCeuticals C E Ferulic is a prestige vitamin C serum known for a high-strength L-ascorbic acid blend with vitamin E and ferulic acid. This page explains the idea behind that trio and compares more affordable vitamin C directions — none are proven identical copies. Locate the original on Dermstore ([shop on Dermstore](" +
      dermstoreLink("https://www.dermstore.com/p/skinceuticals-c-e-ferulic-with-15-l-ascorbic-acid-vitamin-c-serum-30ml/11289609/") +
      ")). See [best vitamin C serum for beginners](/guides/best-vitamin-c-serum-for-beginners). It is not medical advice.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "C E Ferulic is typically discussed as a water-based antioxidant serum with a high percentage of pure L-ascorbic acid plus vitamin E and ferulic acid, sold in a premium clinical-skincare price range. Packaging and exact percentages should be confirmed on the current label.",
          "Key ideas: potent L-ascorbic acid, antioxidant support ingredients, prestige clinical branding. It can sting reactive skin and oxidize if stored poorly.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          `Paula's Choice C15 Super Booster — best mid-range 15% vitamin C booster via CJ when you already tolerate vitamin C ([shop Paula's Choice](${PC_C15}); [also on Amazon](${amazonUrl("B00EYVSOKY")})). Similar: high-strength vitamin C treatment energy. Different: booster format and supporting ingredients are not the C E Ferulic trio formula.`,
          `CeraVe Skin Brightening Vitamin C Serum — best drugstore cushioned vitamin C with ceramides ([shop on Amazon](${amazonUrl("B07PNCCLD2")})). Similar: morning antioxidant/brightening step. Different: stabilized vitamin C forms and ceramides — not pure high-strength L-ascorbic acid with ferulic in the same classic ratio.`,
          `Timeless-style CE Ferulic serums are often compared online — search Dermstore for current Timeless CE Ferulic stock if you want that retailer ([search Dermstore](${dermstoreSearchLink("Timeless CE Ferulic")})). Similar: marketed CE Ferulic concept. Different: brand, stability, and feel vary; do not assume lab-identical results.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: a morning vitamin C step for the look of dullness and antioxidant support under sunscreen.",
          "Different: concentration, pH, ferulic/E ratios, packaging, and sting potential vary widely. “Dupe” is a shopping shorthand, not a chemistry certificate.",
          "Always wear sunscreen after vitamin C mornings. See [best sunscreen for dark spots](/guides/best-sunscreen-for-dark-spots) if tone is your concern.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on C E Ferulic if you already tolerate strong L-ascorbic acid and want that specific clinical serum after comparing current labels.",
          "Save with CeraVe if you want a gentler drugstore vitamin C with barrier support.",
          "Choose Paula's Choice C15 if you want a mid-range booster and will patch test carefully.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "We do not claim any serum is chemically identical to SkinCeuticals C E Ferulic.",
          "Strong vitamin C can irritate. Stop if stinging lasts or a rash appears.",
          "See a clinician for melasma or prescription pigment plans.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "skinceuticals-phloretin-cf-dupe",
        label: "SkinCeuticals Phloretin CF dupe",
      },
      {
        slug: "sunday-riley-good-genes-dupe",
        label: "Sunday Riley Good Genes dupe",
      },
      {
        slug: "glow-recipe-dew-drops-dupe",
        label: "Glow Recipe Dew Drops dupe",
      },
    ],
    relatedGuides: [
      {
        slug: "best-vitamin-c-serum-for-beginners",
        label: "Best vitamin C serum for beginners",
      },
      {
        slug: "best-drugstore-vitamin-c-serum",
        label: "Best drugstore vitamin C serum",
      },
      {
        slug: "best-serum-for-dark-spots",
        label: "Best serum for dark spots",
      },
    ],
    faqs: [
      {
        question: "What makes C E Ferulic famous?",
        answer:
          "A high-strength L-ascorbic acid formula with vitamin E and ferulic acid in a prestige clinical serum. Exact percentages belong on the current product label.",
      },
      {
        question: "Are CE Ferulic dupes identical?",
        answer:
          "Usually no. Similar marketing language does not mean the same stability, pH, or feel.",
      },
      {
        question: "Can beginners start with C E Ferulic?",
        answer:
          "Many beginners do better with a gentler vitamin C first. Patch test and introduce slowly.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Take the quiz for a matched routine.",
      },
    ],
  },
  {
    slug: "tatcha-water-cream-dupe",
    title: "Tatcha Water Cream dupe",
    description:
      "Honest Tatcha The Water Cream alternatives: oil-free gel creams, what the original finish feels like, and cheaper options for combination skin.",
    eyebrow: "Dupe",
    originalName: "Tatcha The Water Cream",
    intro:
      "Tatcha The Water Cream is a prestige oil-free gel cream people buy for a watery, pore-blurring moisturizer finish. This page compares lighter gel creams that share a combination-skin job — not the same Japanese botanical complex. Pair with [best moisturizer for combination skin](/guides/best-moisturizer-for-combination-skin). It is not medical advice.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "The Water Cream sits in Tatcha’s prestige moisturizer range. It is known for a lightweight, oil-free gel-cream texture and Japanese botanical storytelling (including water-based moisture and pore-focused marketing). Check the current ingredient list for fragrance and botanicals if you are reactive.",
          "Key ideas: gel-cream finish, combination/oily-friendly moisture, prestige packaging. It is not a treatment serum for acne.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          `Neutrogena Hydro Boost Water Gel — best drugstore water-gel moisturizer for oily or combination days ([shop on Amazon](${amazonUrl("B00NR1YQHM")})). Similar: light gel texture with hyaluronic acid. Different: drugstore humectant gel, not Tatcha’s botanical complex or prestige finish.`,
          `Paula's Choice CLEAR Oil-Free Moisturizer — best oil-free gel-cream when breakouts travel with combination skin ([shop Paula's Choice](${PC_CLEAR}); [also on Amazon](${amazonUrl("B07HZWXGJ7")})). Similar: oil-free moisturizer step. Different: clinical CLEAR formula with niacinamide/ceramides, not a water-cream ritual jar.`,
          `Glow Recipe Watermelon Glow Pink Juice Oil-Free Moisturizer — best same-vibe oil-free gel cream if you like fragrance and a glowy gel finish ([shop on Glow Recipe](${PINK})). Similar: oil-free gel cream for combination/oily faces. Different: watermelon fragrance profile and brand feel — still not Tatcha.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: moisturize combination skin without a heavy cream film.",
          "Different: Tatcha’s water-cream aesthetics and botanicals are not copied by Hydro Boost or CLEAR.",
          "If fragrance is a dealbreaker, prefer CLEAR or fragrance-free gel options over scented gel creams.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Tatcha if the water-cream texture and brand ritual are why you moisturize consistently.",
          "Save with Hydro Boost if you want a simple drugstore water gel.",
          "Choose Paula's Choice CLEAR if oil-free moisture around acne treatments matters more than luxury packaging.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "Gel creams hydrate; they do not unclog pores alone.",
          "Botanical prestige creams can still irritate sensitive skin.",
          "See a clinician for persistent acne or barrier damage.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "glow-recipe-dew-drops-dupe",
        label: "Glow Recipe Dew Drops dupe",
      },
      {
        slug: "supergoop-unseen-sunscreen-dupe",
        label: "Supergoop Unseen dupe",
      },
    ],
    relatedGuides: [
      {
        slug: "best-moisturizer-for-combination-skin",
        label: "Best moisturizer for combination skin",
      },
      {
        slug: "best-lightweight-moisturizer-for-oily-skin",
        label: "Best lightweight moisturizer for oily skin",
      },
      {
        slug: "best-moisturizer-for-oily-skin",
        label: "Best moisturizer for oily skin",
      },
    ],
    faqs: [
      {
        question: "Is Hydro Boost a Tatcha Water Cream dupe?",
        answer:
          "Only in the broad “light gel moisturizer” sense. Ingredients, botanicals, and finish still differ.",
      },
      {
        question: "Can dry skin use Water Cream?",
        answer:
          "Very dry skin often wants a richer cream. Water creams can feel skimpy on flaky cheeks.",
      },
      {
        question: "Should I use Water Cream under SPF?",
        answer:
          "Yes as a moisturizer step, then sunscreen last. If pilling happens, use less product and wait between layers.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Take the quiz for a matched routine.",
      },
    ],
  },
  {
    slug: "sunday-riley-good-genes-dupe",
    title: "Sunday Riley Good Genes dupe",
    description:
      "Honest Sunday Riley Good Genes alternatives: lactic acid exfoliants, what the original is known for, and cheaper AHA options with clear differences.",
    eyebrow: "Dupe",
    originalName: "Sunday Riley Good Genes",
    intro:
      "Sunday Riley Good Genes is a prestige lactic acid treatment people buy for the look of smoother, brighter skin. This page compares other AHA options — especially lactic and glycolic leave-ons — without claiming identical formulas. Find the original via Dermstore search ([search Dermstore](" +
      dermstoreSearchLink("Sunday Riley Good Genes") +
      ")). See [aha vs bha for dull skin](/guides/aha-vs-bha-for-dull-skin). It is not medical advice.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "Good Genes is typically positioned as a lactic acid treatment in Sunday Riley’s prestige price range, often with supporting ingredients for the look of radiance and texture. Confirm acids and percentages on the current label — formulas can change.",
          "Key ideas: AHA exfoliation (lactic acid), prestige treatment texture, night use with sunscreen the next day. It is not a gentle moisturizer and not a retinoid.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          `The Ordinary Lactic Acid 10% + HA — best budget lactic acid serum for the look of smoother texture ([shop on Amazon](${amazonUrl("B07NDNPCKW")})). Similar: lactic acid AHA exfoliation with hyaluronic acid. Different: watery serum format, no prestige treatment cream feel; strength and supporting ingredients differ.`,
          `Paula's Choice Skin Perfecting 8% AHA Gel — best mid-range glycolic gel when you want a leave-on AHA with a gel texture ([shop Paula's Choice](${PC_AHA})). Similar: leave-on AHA for dullness and texture. Different: glycolic-focused 8% gel, not a lactic prestige treatment.`,
          `Paula's Choice 2% BHA Liquid — best when clogged pores — not surface dullness — are the main texture story ([shop Paula's Choice](${PC_BHA}); [also on Amazon](${amazonUrl("B00949CTQQ")})). Similar: chemical exfoliant habit. Different: BHA inside pores, not an AHA “Good Genes” style treatment.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: chemical exfoliation for the look of smoother, brighter skin.",
          "Different: lactic vs glycolic vs BHA are not interchangeable. Prestige textures and extras are not copied by The Ordinary’s watery acids.",
          "Start slowly. AHAs increase sun sensitivity — daily SPF is required. See [skin cycling routine for beginners](/guides/skin-cycling-routine-for-beginners) to schedule exfoliant nights.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Good Genes if you like that treatment texture and already tolerate lactic acid.",
          "Save with The Ordinary Lactic Acid 10% if you want a straightforward budget lactic serum.",
          "Choose Paula's Choice 8% AHA gel if you prefer glycolic in a gel and buy via Paula's Choice.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "No acid is a Perfect Good Genes clone. Percentage, pH, and base formula matter.",
          "Over-exfoliation causes peeling and barrier damage — more product is not better.",
          "See a clinician for stubborn pigmentation or painful irritation.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "skinceuticals-ce-ferulic-dupe",
        label: "SkinCeuticals C E Ferulic dupe",
      },
      {
        slug: "drunk-elephant-protini-dupe",
        label: "Drunk Elephant Protini dupe",
      },
    ],
    relatedGuides: [
      { slug: "aha-vs-bha-for-dull-skin", label: "AHA vs BHA for dull skin" },
      { slug: "how-to-fix-dull-skin", label: "How to fix dull skin" },
      {
        slug: "skin-cycling-routine-for-beginners",
        label: "Skin cycling routine for beginners",
      },
    ],
    faqs: [
      {
        question: "Is The Ordinary Lactic Acid a Good Genes dupe?",
        answer:
          "It is a budget lactic acid option with a similar acid family, not an identical formula or texture.",
      },
      {
        question: "Can I use Good Genes every night?",
        answer:
          "Many beginners should not. Start a few nights a week and watch for stinging or peeling.",
      },
      {
        question: "AHA or BHA for dull skin?",
        answer:
          "AHA is often the dullness/texture path; BHA is often the clogged-pore path. See the AHA vs BHA guide.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Take the quiz for a matched routine.",
      },
    ],
  },
  ...dupesBatch2,
];

function withDupeMeta(dupe: DupePage): DupePage {
  const dates = getDupeDates(dupe.slug);
  const sources = dupe.sources ?? getDupeSources(dupe.slug);
  return {
    ...dupe,
    ...(sources?.length ? { sources } : {}),
    ...(dates?.published ? { published: dupe.published ?? dates.published } : {}),
    ...(dates?.reviewed || dupe.reviewed
      ? { reviewed: dupe.reviewed ?? dates?.reviewed }
      : {}),
  };
}

export const dupesWithMeta: DupePage[] = dupes.map(withDupeMeta);

export function getDupe(slug: string): DupePage | undefined {
  return dupesWithMeta.find((dupe) => dupe.slug === slug) ??
    dupes.find((dupe) => dupe.slug === slug);
}
