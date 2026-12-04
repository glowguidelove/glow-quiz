import type { DupePage } from "@/data/dupes";
import {
  amazonUrl,
  awinGlowRecipeUrl,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
} from "@/lib/affiliate";

const DEW = awinGlowRecipeUrl("/products/watermelon-glow-niacinamide-dew-drops");
const PINK = awinGlowRecipeUrl(
  "/products/watermelon-glow-pink-juice-oil-free-refillable-moisturizer",
);
const PC_CLEAR = cjPaulasChoiceUrl("/clear-oil-free-moisturizer/380.html");
const PC_C15 = cjPaulasChoiceUrl("/c15-brightening-super-booster/808.html");

const DISCLOSURE =
  "Affiliate disclosure: product links may earn commissions through Amazon Associates (tag glowguidelove-20), Paula's Choice (CJ), Glow Recipe or MISSHA (Awin), and Supergoop or Dermstore (Rakuten). The price you pay stays the same. Dupes are ingredient- and texture-based comparisons — not identical formulas.";

/** Second-wave dupe pages appended into the main dupes catalog. */
export const dupesBatch2: DupePage[] = [
  {
    slug: "drunk-elephant-lala-retro-dupe",
    title: "Drunk Elephant Lala Retro dupe",
    description:
      "Honest Drunk Elephant Lala Retro Whipped Cream alternatives: rich ceramide creams, what the original texture is known for, and cheaper barrier options.",
    eyebrow: "Dupe",
    originalName: "Drunk Elephant Lala Retro Whipped Cream",
    intro:
      "Drunk Elephant Lala Retro Whipped Cream is a prestige whipped moisturizer people buy for dry, depleted skin and a ceramide-forward story. This page compares richer creams that share a barrier job — not the same plant-oil blend or packaging. Find the original via Dermstore search ([search Dermstore](" +
      dermstoreSearchLink("Drunk Elephant Lala Retro Whipped Cream") +
      ")). Pair with [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin) and [skin barrier repair routine](/guides/skin-barrier-repair-routine). It is not medical advice.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "Lala Retro sits in Drunk Elephant’s prestige moisturizer range. It is known for a whipped, rich cream texture and a ceramide / fatty-acid style barrier narrative with plant oils. Check the current label for fragrance-free status and oils if you are reactive or congestion-prone.",
          "Key ideas: rich whipped cream, dry-skin comfort, clean-leaning prestige branding. It is not a treatment serum and not a lightweight gel for oily T-zones.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          `CeraVe Moisturizing Cream — best drugstore ceramide tub for dry faces and body spillover ([shop on Amazon](${amazonUrl("B087GNBPXT")})). Similar: ceramides and barrier lipids in a rich cream. Different: denser pharmacy texture, no whipped prestige aesthetic or plant-oil cocktail.`,
          `La Roche-Posay Toleriane Double Repair — best mid-drugstore face lotion with ceramides and niacinamide ([shop on Amazon](${amazonUrl("B01N9SPQHQ")})). Similar: barrier-focused daily cream. Different: lighter lotion than a whipped Lala jar; clinical packaging.`,
          `The Ordinary Natural Moisturizing Factors + HA — best minimal budget cream when you want plain daily moisture ([shop on Amazon](${amazonUrl("B07N74F8NP")})). Similar: no-drama moisturizer step. Different: thinner, simpler formula — not a rich whipped barrier cream.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: moisturize dry, tight skin with barrier-supporting lipids.",
          "Different: Lala’s whipped texture and oil blend are not copied by CeraVe’s denser cream.",
          "If plant oils congest you, prefer a simpler ceramide cream and patch-test rich balms.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Lala Retro if the whipped texture is why you moisturize consistently and oils agree with you.",
          "Save with CeraVe Moisturizing Cream if you want ceramides at drugstore pricing.",
          "Choose Toleriane Double Repair if you want a lighter face lotion with niacinamide built in.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "No cream rebuilds a barrier overnight. Pause acids if products sting — see winter barrier repair guidance.",
          "Rich creams can bother very oily or fungal-acne-prone zones.",
          "See a clinician for cracking that bleeds or spreading rash.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "drunk-elephant-protini-dupe",
        label: "Drunk Elephant Protini dupe",
      },
      {
        slug: "la-mer-moisturizing-cream-dupe",
        label: "La Mer Moisturizing Cream dupe",
      },
      {
        slug: "kiehls-ultra-facial-cream-dupe",
        label: "Kiehl's Ultra Facial Cream dupe",
      },
    ],
    relatedGuides: [
      {
        slug: "best-moisturizer-for-dry-skin",
        label: "Best moisturizer for dry skin",
      },
      {
        slug: "skin-barrier-repair-routine",
        label: "Skin barrier repair routine",
      },
      {
        slug: "winter-skin-barrier-repair",
        label: "Winter skin barrier repair",
      },
    ],
    faqs: [
      {
        question: "Is CeraVe a Lala Retro dupe?",
        answer:
          "Only in the broad “rich ceramide cream” sense. Texture, oils, and finish still differ.",
      },
      {
        question: "Can oily skin use Lala Retro?",
        answer:
          "Many oily faces find it heavy. Zone-apply on dry cheeks or choose a lighter lotion.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Take the quiz for a matched routine.",
      },
    ],
  },
  {
    slug: "sol-de-janeiro-bum-bum-cream-dupe",
    title: "Sol de Janeiro Bum Bum Cream dupe",
    description:
      "Honest Sol de Janeiro Brazilian Bum Bum Cream alternatives: firming-feel body creams, scent tradeoffs, and cheaper texture matches — not identical formulas.",
    eyebrow: "Dupe",
    originalName: "Sol de Janeiro Brazilian Bum Bum Cream",
    intro:
      "Sol de Janeiro Brazilian Bum Bum Cream is a cult body cream people buy for a cushiony texture and a signature gourmand scent as much as for skin feel. This page compares body moisturizers that share a rich cream job — not the same fragrance or marketing claims. Find the original via Dermstore search ([search Dermstore](" +
      dermstoreSearchLink("Sol de Janeiro Brazilian Bum Bum Cream") +
      ")). It is not a face treatment and not medical advice. For face barrier care, see [skin barrier repair routine](/guides/skin-barrier-repair-routine).",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "Bum Bum Cream is a richly textured body moisturizer in Sol de Janeiro’s mid-to-prestige body range, famous for scent and a plush, quick-absorbing cream feel with caffeine and other supporting ingredients on the label. Confirm the current INCI if you avoid fragrance.",
          "Key ideas: body cream (not facial serum), scent-forward experience, cushiony slip. It is not a cellulite medical treatment.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          `CeraVe Moisturizing Cream — best fragrance-light drugstore body-and-face cream when scent is optional ([shop on Amazon](${amazonUrl("B087GNBPXT")})). Similar: rich cream that softens dry skin. Different: clinical unscented vibe, no Sol de Janeiro fragrance story.`,
          `Neutrogena Hydro Boost Water Gel — best when you want a lighter gel-cream feel on arms in humid weather ([shop on Amazon](${amazonUrl("B00NR1YQHM")})). Similar: easy-spread moisture. Different: face-leaning gel, not a plush scented body cream.`,
          `The Ordinary Natural Moisturizing Factors + HA — best tiny travel cream for scent-free basics ([shop on Amazon](${amazonUrl("B07N74F8NP")})). Similar: simple moisture. Different: face-sized jar energy, not a body-luxe ritual.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: moisturize dry body skin with a cream you will actually use.",
          "Different: the scent and “summer body” branding are the product for many fans — drugstore creams will not clone that.",
          "Fragrance-sensitive shoppers should skip scent clones and pick bland ceramide creams.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Bum Bum if the scent and texture ritual are why you moisturize your body.",
          "Save with CeraVe Moisturizing Cream if you want dry-skin relief without perfume.",
          "Choose a lighter gel if rich creams feel sticky in your climate.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "Body creams soften skin; they do not medically reshape tissue.",
          "Fragrance can irritate. Patch-test scented body products.",
          "Do not use heavy fragrance body creams as a face moisturizer without checking ingredients.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "drunk-elephant-lala-retro-dupe",
        label: "Drunk Elephant Lala Retro dupe",
      },
      {
        slug: "kiehls-ultra-facial-cream-dupe",
        label: "Kiehl's Ultra Facial Cream dupe",
      },
    ],
    relatedGuides: [
      {
        slug: "best-moisturizer-for-dry-skin",
        label: "Best moisturizer for dry skin",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare routine for dry skin",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free skincare routine for sensitive skin",
      },
    ],
    faqs: [
      {
        question: "Is there a perfect Bum Bum scent dupe?",
        answer:
          "Not from GlowGuide’s fragrance-free-leaning recommendations. If scent is the point, the original is the product.",
      },
      {
        question: "Can I use Bum Bum Cream on my face?",
        answer:
          "It is sold as a body cream. Face use can congest or irritate — prefer face moisturizers.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Take the quiz for a matched face routine.",
      },
    ],
  },
  {
    slug: "laneige-lip-sleeping-mask-dupe",
    title: "Laneige Lip Sleeping Mask dupe",
    description:
      "Honest Laneige Lip Sleeping Mask alternatives: overnight lip balms and ointments, what the original jelly texture does, and cheaper seal options.",
    eyebrow: "Dupe",
    originalName: "Laneige Lip Sleeping Mask",
    intro:
      "Laneige Lip Sleeping Mask is a cult overnight lip treatment people buy for a thick jelly balm texture and berry-leaning scent variants. This page compares simpler occlusive lip options — not identical berry masks. Find the original via Dermstore search ([search Dermstore](" +
      dermstoreSearchLink("Laneige Lip Sleeping Mask") +
      ")). It is not medical advice for chronic cheilitis.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "Laneige Lip Sleeping Mask sits in a mid-prestige lip-care band. It is known for a cushiony, gel-balm overnight texture with humectants and oils, often with a noticeable scent/flavor profile depending on variant.",
          "Key ideas: overnight lip moisture, jelly-balm feel, K-beauty packaging. It is not a prescription for cracked corner infections.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          "Aquaphor Lip Repair or plain Aquaphor ointment — best drugstore occlusive seal when fragrance is optional (widely available at pharmacies; search your usual retailer). Similar: overnight seal that reduces water loss. Different: ointment slip, not a scented jelly mask jar.",
          `The Ordinary 100% Plant-Derived Squalane — best minimal oil seal for lips and dry patches ([shop on Amazon](${amazonUrl("B07PSKR85S")})). Similar: simple occlusive-leaning last step. Different: liquid oil, no Laneige jelly or scent.`,
          `CeraVe Moisturizing Cream — best when lips and perioral skin are both dry and you want ceramides nearby ([shop on Amazon](${amazonUrl("B087GNBPXT")})). Similar: rich moisture support. Different: face/body cream texture, not a dedicated lip mask.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: wake up with less tight, flaky lips.",
          "Different: Laneige sells texture and scent ritual; Aquaphor sells bland occlusion.",
          "If flavored lip products sting, choose unscented ointment.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Laneige if the jelly mask ritual is why you remember overnight lip care.",
          "Save with Aquaphor-style ointment if you only need a seal.",
          "Choose squalane if you already use it on face and want one bottle for patches.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "Chronic cracking, bleeding, or yeast-prone corners need a clinician — not a thicker mask.",
          "Licking lips defeats any overnight product.",
          "Scented lip masks can irritate reactive mouths.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "summer-fridays-jet-lag-mask-dupe",
        label: "Summer Fridays Jet Lag Mask dupe",
      },
      {
        slug: "la-mer-moisturizing-cream-dupe",
        label: "La Mer Moisturizing Cream dupe",
      },
    ],
    relatedGuides: [
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare routine for dry skin",
      },
      {
        slug: "post-holiday-skin-recovery",
        label: "Post-holiday skin recovery",
      },
      {
        slug: "skin-barrier-repair-routine",
        label: "Skin barrier repair routine",
      },
    ],
    faqs: [
      {
        question: "Is Aquaphor a Laneige lip mask dupe?",
        answer:
          "It is a strong overnight seal alternative, not the same jelly texture or scent.",
      },
      {
        question: "Can I use Lip Sleeping Mask every night?",
        answer:
          "Many people do if it does not sting. Stop if irritation appears.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
  },
  {
    slug: "tatcha-dewy-skin-cream-dupe",
    title: "Tatcha Dewy Skin Cream dupe",
    description:
      "Honest Tatcha The Dewy Skin Cream alternatives: richer gel-creams for dry skin, what the original finish feels like, and cheaper moisture options.",
    eyebrow: "Dupe",
    originalName: "Tatcha The Dewy Skin Cream",
    intro:
      "Tatcha The Dewy Skin Cream is a prestige moisturizer for drier skin that wants a dewy, plump finish — richer than The Water Cream. This page compares hydrating creams that share a dry-skin job, not the same Japanese botanical complex. Find the original via Dermstore search ([search Dermstore](" +
      dermstoreSearchLink("Tatcha The Dewy Skin Cream") +
      ")). See also [Tatcha Water Cream dupe](/dupes/tatcha-water-cream-dupe) for the lighter sister. It is not medical advice.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "Dewy Skin Cream sits in Tatcha’s prestige range as the richer, glow-leaning cream for dry or depleted skin. Expect botanical storytelling and a dewy cream finish rather than a matte lotion.",
          "Key ideas: dewy moisture, dry-skin comfort, prestige ritual. It is not an acne treatment gel.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          `La Roche-Posay Toleriane Double Repair — best accessible ceramide lotion for dry, sensitive-leaning faces ([shop on Amazon](${amazonUrl("B01N9SPQHQ")})). Similar: daily moisture with barrier lipids. Different: clinical lotion, not a dewy prestige cream.`,
          `CeraVe Moisturizing Cream — best rich drugstore cream for very dry cheeks ([shop on Amazon](${amazonUrl("B087GNBPXT")})). Similar: sealing moisture. Different: denser pharmacy finish, less “glass skin” dew.`,
          `Glow Recipe Watermelon Glow Pink Juice Oil-Free Moisturizer — best glowy gel cream if you want dew but less richness ([shop on Glow Recipe](${PINK})). Similar: glow-leaning moisture vibe. Different: oil-free gel for combination/oily lean; not a dry-skin cream clone.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: moisturize dry skin without a flat matte finish.",
          "Different: Tatcha’s dewy prestige aesthetics are not copied by CeraVe’s dense cream.",
          "Water Cream ≠ Dewy Skin Cream — pick based on how dry you actually are.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Dewy Skin Cream if the dewy cream finish is why you stick to moisturizer.",
          "Save with Toleriane or CeraVe if barrier lipids matter more than packaging.",
          "Choose Pink Juice if you are combination and dew matters more than richness.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "Dewy creams hydrate; they do not replace sunscreen.",
          "Botanicals and fragrance in prestige creams can irritate.",
          "See a clinician for persistent eczema-like patches.",
        ],
      },
    ],
    relatedDupes: [
      { slug: "tatcha-water-cream-dupe", label: "Tatcha Water Cream dupe" },
      {
        slug: "drunk-elephant-lala-retro-dupe",
        label: "Drunk Elephant Lala Retro dupe",
      },
      {
        slug: "glow-recipe-dew-drops-dupe",
        label: "Glow Recipe Dew Drops dupe",
      },
    ],
    relatedGuides: [
      {
        slug: "best-moisturizer-for-dry-skin",
        label: "Best moisturizer for dry skin",
      },
      {
        slug: "best-moisturizer-for-combination-skin",
        label: "Best moisturizer for combination skin",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare routine for dry skin",
      },
    ],
    faqs: [
      {
        question: "Dewy Skin Cream vs Water Cream?",
        answer:
          "Dewy is the richer dry-skin cream; Water Cream is the lighter oil-free gel cream. Choose by dryness, not packaging.",
      },
      {
        question: "Is CeraVe dewy like Tatcha?",
        answer:
          "Usually no. CeraVe seals; Tatcha markets a dewier finish. Similar job, different feel.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Take the quiz for a matched routine.",
      },
    ],
  },
  {
    slug: "summer-fridays-jet-lag-mask-dupe",
    title: "Summer Fridays Jet Lag Mask dupe",
    description:
      "Honest Summer Fridays Jet Lag Mask alternatives: hydrating cream-masks, what the original is used for, and cheaper recovery textures.",
    eyebrow: "Dupe",
    originalName: "Summer Fridays Jet Lag Mask",
    intro:
      "Summer Fridays Jet Lag Mask is a popular hydrating cream-mask people use for dry, tired-looking skin after travel. This page compares richer moisturizers and mask-like creams that share a recovery texture — not the same formula. Find the original via Dermstore search ([search Dermstore](" +
      dermstoreSearchLink("Summer Fridays Jet Lag Mask") +
      ")). Pair with [post-holiday skin recovery](/guides/post-holiday-skin-recovery). It is not medical advice.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "Jet Lag Mask is positioned as a hydrating cream that can be used as a moisturizer or a short mask, often with humectants and soothing-leaning ingredients in a mid-prestige price band. Check the current label for fragrance.",
          "Key ideas: travel-recovery moisture, cream-mask flexibility, Instagram-era cult status. It is not a prescription barrier drug.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          `La Roche-Posay Toleriane Double Repair — best everyday recovery lotion with ceramides ([shop on Amazon](${amazonUrl("B01N9SPQHQ")})). Similar: calm daily moisture after stress weeks. Different: lotion moisturizer, not a marketed mask jar.`,
          `CeraVe Moisturizing Cream — best thick drugstore cream for post-travel dryness ([shop on Amazon](${amazonUrl("B087GNBPXT")})). Similar: sealing hydration. Different: denser pharmacy cream without the mask ritual.`,
          `The Ordinary Hyaluronic Acid 2% + B5 under cream — best budget damp-skin hydration layer ([shop on Amazon](${amazonUrl("B01MYEZPC8")})). Similar: water-binding step before a seal. Different: serum, not a cream-mask.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: plump dry, tired-looking skin after flights or late nights.",
          "Different: Jet Lag’s mask marketing and finish are not identical to CeraVe.",
          "Sleep and SPF still beat a single mask night.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Jet Lag Mask if the cream-mask habit is what you will actually use after trips.",
          "Save with Toleriane or CeraVe if you want barrier lipids without prestige pricing.",
          "Layer Ordinary HA under cream if you already own both.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "Masks do not erase alcohol or sleep debt.",
          "If skin stings, stop masking and repair the barrier.",
          "See a clinician for persistent dermatitis after travel.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "laneige-lip-sleeping-mask-dupe",
        label: "Laneige Lip Sleeping Mask dupe",
      },
      {
        slug: "tatcha-dewy-skin-cream-dupe",
        label: "Tatcha Dewy Skin Cream dupe",
      },
    ],
    relatedGuides: [
      {
        slug: "post-holiday-skin-recovery",
        label: "Post-holiday skin recovery",
      },
      {
        slug: "new-year-skincare-reset",
        label: "New year skincare reset",
      },
      {
        slug: "how-to-fix-dull-skin",
        label: "How to fix dull skin",
      },
    ],
    faqs: [
      {
        question: "Can Jet Lag Mask replace moisturizer?",
        answer:
          "Many people use it as a cream. If it feels too rich by day, use a lighter lotion AM and mask at night.",
      },
      {
        question: "Is CeraVe a Jet Lag dupe?",
        answer:
          "It can cover the dry-skin recovery job, not the same mask texture or brand feel.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
  },
  {
    slug: "glossier-futuredew-dupe",
    title: "Glossier Futuredew dupe",
    description:
      "Honest Glossier Futuredew alternatives: oil-serum glow finishes, what the original is for, and cheaper dewy options without identical formulas.",
    eyebrow: "Dupe",
    originalName: "Glossier Futuredew",
    intro:
      "Glossier Futuredew is an oil-serum hybrid people buy for a glassy, dewy finish more than for a high-percentage treatment active. This page compares glow finishes and niacinamide-leaning alternatives — not a perfect oil clone. Find the original via Dermstore search ([search Dermstore](" +
      dermstoreSearchLink("Glossier Futuredew") +
      ")). See [Glow Recipe Dew Drops dupe](/dupes/glow-recipe-dew-drops-dupe) for another glow-serum path. It is not medical advice.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "Futuredew sits in Glossier’s prestige-accessible range as a highlighting oil-serum for the look of glow. Expect oils and a shiny finish; it is not a matte moisturizer and not a strong exfoliant.",
          "Key ideas: dewy makeup-like finish, oil-serum slip, “skin care as highlighter.” Patch-test if oils congest you.",
        ],
      },
      {
        heading: "Cheaper or different-finish alternatives",
        paragraphs: [
          `Glow Recipe Watermelon Glow Niacinamide Dew Drops — best dewy emulsion when you want glow plus modest niacinamide ([shop on Glow Recipe](${DEW})). Similar: intentional dew finish. Different: emulsion vs oil-serum; fragrance and watermelon story.`,
          `The Ordinary Niacinamide 10% + Zinc 1% — best budget treatment serum if glow marketing is secondary ([shop on Amazon](${amazonUrl("B01MDTVZTZ")})). Similar: can support the look of pores/oil. Different: watery matte-leaning serum, not an oil highlighter.`,
          `The Ordinary 100% Plant-Derived Squalane — best simple oil sheen for dry patches ([shop on Amazon](${amazonUrl("B07PSKR85S")})). Similar: last-step slip and soft shine. Different: single-ingredient oil, no Glossier hybrid formula.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: face looks dewier in photos and under makeup.",
          "Different: Futuredew’s oil-serum hybrid is not Ordinary’s watery 10% niacinamide.",
          "Oily, acne-prone skin may prefer Dew Drops or skip oils — check formulas in the pore-clogging checker.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Futuredew if the oil-serum highlight finish is the product.",
          "Choose Dew Drops if you want dew with a niacinamide emulsion instead of an oil hybrid.",
          "Save with squalane or skip glow oils if congestion is the main risk.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "Glow oils do not replace sunscreen.",
          "Shine is not the same as barrier repair.",
          "See a clinician for sudden cystic breakouts after new oils.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "glow-recipe-dew-drops-dupe",
        label: "Glow Recipe Dew Drops dupe",
      },
      {
        slug: "tatcha-water-cream-dupe",
        label: "Tatcha Water Cream dupe",
      },
    ],
    relatedGuides: [
      {
        slug: "glow-recipe-dew-drops-vs-ordinary-niacinamide",
        label: "Dew Drops vs Ordinary niacinamide",
      },
      {
        slug: "how-to-fix-dull-skin",
        label: "How to fix dull skin",
      },
      {
        slug: "best-niacinamide-serum-for-beginners",
        label: "Best niacinamide serum for beginners",
      },
    ],
    faqs: [
      {
        question: "Is Futuredew a moisturizer?",
        answer:
          "It is closer to a finishing oil-serum. Most people still need a separate moisturizer underneath if skin is dry.",
      },
      {
        question: "Will Futuredew clog pores?",
        answer:
          "Oils can congest some faces. Patch-test and check ingredients if you are acne-prone.",
      },
      {
        question: "Is this medical advice?",
        answer: "No.",
      },
    ],
  },
  {
    slug: "skinceuticals-phloretin-cf-dupe",
    title: "SkinCeuticals Phloretin CF dupe",
    description:
      "Honest SkinCeuticals Phloretin CF alternatives: antioxidant vitamin C serums for combination skin, what the original is known for, and cheaper options with clear limits.",
    eyebrow: "Dupe",
    originalName: "SkinCeuticals Phloretin CF",
    intro:
      "SkinCeuticals Phloretin CF is a prestige antioxidant serum with L-ascorbic acid, phloretin, and ferulic acid, often discussed for combination or discoloration-prone skin alongside the brand’s C E Ferulic. This page compares other vitamin C options — not an identical patented formula. Find the original via Dermstore search ([search Dermstore](" +
      dermstoreSearchLink("SkinCeuticals Phloretin CF") +
      ")). See also [SkinCeuticals C E Ferulic dupe](/dupes/skinceuticals-ce-ferulic-dupe). It is not medical advice.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "Phloretin CF sits in SkinCeuticals’ prestige antioxidant line. It is known for a combination of L-ascorbic acid with phloretin and ferulic acid in a lightweight serum texture aimed at the look of uneven tone and environmental dullness. Formulas and percentages should be confirmed on the current bottle.",
          "Key ideas: morning antioxidant serum, prestige clinical branding, pair with SPF. It is not a moisturizer and not a retinoid.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          `CeraVe Skin Brightening Vitamin C Serum — best drugstore vitamin C direction with barrier-friendly extras ([shop on Amazon](${amazonUrl("B07PNCCLD2")})). Similar: daytime brightening serum habit. Different: not L-ascorbic + phloretin + ferulic in the SkinCeuticals system.`,
          `Paula's Choice C15 Brightening Booster — best mid-range vitamin C booster when you shop Paula's Choice ([shop Paula's Choice](${PC_C15})). Similar: active vitamin C step. Different: booster format and supporting ingredients; not Phloretin CF.`,
          `The Ordinary Ascorbic Acid 8% + Alpha Arbutin 2% — best budget L-ascorbic experiment for beginners who accept a watery texture ([shop on Amazon](${amazonUrl("B09SGTWSSD")})). Similar: vitamin C family for the look of dullness. Different: lower prestige stability system; different supporting actives.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: a morning antioxidant vitamin C step under sunscreen.",
          "Different: SkinCeuticals’ specific acid blend and packaging claims are not copied by drugstore serums.",
          "C E Ferulic and Phloretin CF are sibling prestige options — pick based on skin feel and clinician/brand guidance, not Internet myth.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Phloretin CF if you already tolerate L-ascorbic acid and want that specific antioxidant blend.",
          "Save with CeraVe or Paula's Choice if you want a vitamin C habit at lower cost.",
          "Start cheaper if you have never used vitamin C — irritation is common with strong L-ascorbic formulas.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "No serum replaces daily SPF for pigment.",
          "Vitamin C can sting compromised barriers — repair first.",
          "See a clinician for melasma or sudden pigment changes.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "skinceuticals-ce-ferulic-dupe",
        label: "SkinCeuticals C E Ferulic dupe",
      },
      {
        slug: "sunday-riley-good-genes-dupe",
        label: "Sunday Riley Good Genes dupe",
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
        slug: "how-to-layer-niacinamide-and-vitamin-c",
        label: "How to layer niacinamide and vitamin C",
      },
    ],
    faqs: [
      {
        question: "Phloretin CF vs C E Ferulic?",
        answer:
          "Both are SkinCeuticals antioxidant serums with different supporting ingredients and textures. Compare current labels and how your skin feels — this page is not a clinical prescription.",
      },
      {
        question: "Can I use Phloretin CF at night?",
        answer:
          "Vitamin C is commonly used in the morning under SPF. Follow the product directions on your bottle.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Take the quiz for a matched routine.",
      },
    ],
  },
  {
    slug: "kiehls-ultra-facial-cream-dupe",
    title: "Kiehl's Ultra Facial Cream dupe",
    description:
      "Honest Kiehl's Ultra Facial Cream alternatives: everyday face creams, what the original texture is known for, and drugstore moisture options.",
    eyebrow: "Dupe",
    originalName: "Kiehl's Ultra Facial Cream",
    intro:
      "Kiehl's Ultra Facial Cream is a widely known daily moisturizer people buy for a balanced cream texture that suits many normal-to-dry faces. This page compares accessible creams that share an everyday moisture job — not an identical squalane formula. Find the original via Dermstore search ([search Dermstore](" +
      dermstoreSearchLink("Kiehl's Ultra Facial Cream") +
      ")). Pair with [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin). It is not medical advice.",
    sections: [
      {
        heading: "What the original is",
        paragraphs: [
          "Ultra Facial Cream sits in Kiehl’s mid-prestige moisturizer range. It is known as a reliable, somewhat universal face cream with squalane and a soft cream finish rather than a heavy ointment.",
          "Key ideas: daily cream, approachable prestige branding, year-round moisture. It is not a leave-on acid and not a mineral sunscreen.",
        ],
      },
      {
        heading: "Cheaper alternatives",
        paragraphs: [
          `CeraVe PM Facial Moisturizing Lotion — best lighter drugstore lotion with ceramides and niacinamide ([shop on Amazon](${amazonUrl("B00365DABC")})). Similar: daily face moisture. Different: lotion texture and clinical formula, not Kiehl’s cream aesthetic.`,
          `CeraVe Moisturizing Cream — best richer drugstore cream when Ultra Facial feels too light in winter ([shop on Amazon](${amazonUrl("B087GNBPXT")})). Similar: sealing daily cream. Different: denser tub texture.`,
          `The Ordinary Natural Moisturizing Factors + HA — best budget plain cream ([shop on Amazon](${amazonUrl("B07N74F8NP")})). Similar: uncomplicated moisturizer step. Different: thinner, minimal formula.`,
          `Paula's Choice CLEAR Oil-Free Moisturizer — best when breakouts travel with combination skin ([shop Paula's Choice](${PC_CLEAR}); [also on Amazon](${amazonUrl("B07HZWXGJ7")})). Similar: daily moisture step. Different: oil-free gel-cream for acne-aware shelves.`,
        ],
      },
      {
        heading: "What is similar vs different",
        paragraphs: [
          "Similar goal: one reliable face cream most mornings and nights.",
          "Different: Kiehl’s branding and squalane cream feel vs CeraVe’s ceramide pharmacy textures.",
          "Fragrance preferences and finish still decide rebuy more than marketing “dupe” claims.",
        ],
      },
      {
        heading: "Who should splurge vs save",
        paragraphs: [
          "Splurge on Ultra Facial Cream if that specific cream finish is your holy grail texture.",
          "Save with CeraVe PM or NMF if you want simple daily moisture for less.",
          "Choose CLEAR if oil-free moisture around acne treatments matters more.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "No cream replaces sunscreen.",
          "If products sting, repair the barrier before hunting prestige jars.",
          "See a clinician for persistent facial dermatitis.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "drunk-elephant-lala-retro-dupe",
        label: "Drunk Elephant Lala Retro dupe",
      },
      {
        slug: "tatcha-dewy-skin-cream-dupe",
        label: "Tatcha Dewy Skin Cream dupe",
      },
      {
        slug: "la-mer-moisturizing-cream-dupe",
        label: "La Mer Moisturizing Cream dupe",
      },
    ],
    relatedGuides: [
      {
        slug: "best-moisturizer-for-dry-skin",
        label: "Best moisturizer for dry skin",
      },
      {
        slug: "best-moisturizer-for-combination-skin",
        label: "Best moisturizer for combination skin",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare routine for dry skin",
      },
    ],
    faqs: [
      {
        question: "Is CeraVe a Kiehl's Ultra Facial Cream dupe?",
        answer:
          "It can cover the everyday moisture job. Texture and finish still differ.",
      },
      {
        question: "Ultra Facial Cream vs Ultra Facial Oil-Free Gel-Cream?",
        answer:
          "Kiehl’s makes related textures for different oil levels. Match the product to how oily you are — this page focuses on the classic cream.",
      },
      {
        question: "Is this medical advice?",
        answer: "No. Take the quiz for a matched routine.",
      },
    ],
  },
];
