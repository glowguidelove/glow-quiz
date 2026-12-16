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
      "Editor's 2026 dry-skin shortlist: non-stripping cleansers, damp-skin hydration, richer creams, and wearable SPF — drugstore-to-mid picks we already use in GlowGuide, not invented awards.",
    eyebrow: "Best of 2026",
    intro:
      "Dry skin in 2026 still responds to the same boring physics: clean without stripping, bind water on damp skin, then seal with a cream that actually finishes the job. This GlowGuide shortlist is an editor's shopping map drawn from products already wired through our routines, dupes, and affiliate helpers — not a paid awards show, not a lab ranking, and not a clinical protocol. If you want a matched path instead of a shelf tour, take the [skin quiz](/quiz) or start with the [dry skin routine](/guides/dry-skin-routine). Prestige cream context lives in [Drunk Elephant Protini dupe](/dupes/drunk-elephant-protini-dupe).",
    quickPicks: dryPicks,
    sections: [
      {
        heading: "What dry skin needs from a shortlist",
        paragraphs: [
          "Tightness after cleansing is the tell. Flakes on the cheeks, makeup that catches on dry patches, and that mid-afternoon “paper” feel under indoor heat all point to barrier stress more than a missing ten-step serum stack. Dry skin usually fails when the wash is too foamy, the “serum” goes on bone-dry skin, or the moisturizer is a thin gel that evaporates before it seals.",
          "Our 2026 dry-skin shortlist therefore weights roles differently than the oily or acne pages: the cleanser must leave the face soft, the hydrating step is non-optional for many people, the cream does more work than a fancy mist, and SPF has to be something you will wear over richer textures. Actives like bakuchiol sit behind those basics — smoothing is optional; comfort is not.",
          "Prices move. Stock rotates. We name formulas we already recommend elsewhere on GlowGuide and skip “miracle in seven days” language. If sting shows up after a new active, pause it and read [skin barrier repair routine](/guides/skin-barrier-repair-routine) or [winter skin barrier repair](/guides/winter-skin-barrier-repair) before you buy another treatment bottle.",
        ],
      },
      {
        heading: "Role map: cleanser, moisture, SPF, treatment",
        paragraphs: [
          "Use this table as a job description for each slot. Dry routines collapse when you buy three “glow oils” and skip a real cream seal. Build in order: wash → water-binding layer on damp skin → cream → morning SPF. Add bakuchiol only after that sequence feels uneventful for a week or two.",
        ],
        table: {
          caption:
            "Dry-skin roles for this shortlist. Strengths and textures are shopping guidance from product labeling and how we use them in GlowGuide — not clinical rankings.",
          headers: [
            "Role",
            "Editor pick",
            "Job on dry skin",
            "Texture cue",
            "Skip if…",
          ],
          rows: [
            [
              "Cleanser",
              "Fresh Soy Makeup Removing Face Wash",
              "Remove makeup and day film without a squeaky finish",
              "Creamy amino-acid wash",
              "You already love a milky cleanser that never tightens — keep it",
            ],
            [
              "Hydrating serum",
              "The Ordinary HA 2% + B5 (with Ceramides)",
              "Bind water on damp skin before cream",
              "Light watery serum",
              "Humectants sting mid-flare — repair first, then retry",
            ],
            [
              "Moisturizer (mid)",
              "Drunk Elephant Protini",
              "Peptide cream seal for cheeks that drink lotion",
              "Cushiony cream",
              "Budget is the constraint — use CeraVe cream as the seal instead",
            ],
            [
              "Moisturizer (budget)",
              "CeraVe Moisturizing Cream",
              "Ceramide-rich seal for heaters, flights, flaky patches",
              "Rich tub cream",
              "You prefer a lighter face lotion under makeup by day",
            ],
            [
              "SPF",
              "Supergoop! Unseen SPF 50",
              "Clear daily SPF dry and makeup days still finish",
              "Clear gel-cream",
              "Chemical filters bother you — try CeraVe mineral SPF instead",
            ],
            [
              "Treatment (optional)",
              "Herbivore Bakuchiol serum",
              "Overnight smoothing when classic retinol feels sharp",
              "Serum oil-leaning",
              "Skin is actively cracked or burning — wait",
            ],
          ],
        },
      },
      {
        heading: "Walking through the dry-skin picks",
        paragraphs: [
          `Cleanser — Fresh Soy Makeup Removing Face Wash ([shop on Amazon](${FRESH_SOY})). Amino-acid cleansers earn their keep on dry faces because they dissolve makeup without that squeaky “clean” that is really barrier damage. Keep water lukewarm, keep contact time short, and follow with serum while the face is still slightly damp. If Fresh Soy is out of stock, a milky drugstore wash you already tolerate is better than a harsh foam “upgrade.”`,
          `Hydrating serum — The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([shop on Amazon](${TO_HA})). Hyaluronic acid is not magic; it is a water binder. Apply on damp skin, then cream within a minute so the moisture has somewhere to stay. Dry-climate tip: a humidifier plus cream beats three HA bottles on bone-dry cheeks. How-to depth: [how to use hyaluronic acid on dry skin](/guides/how-to-use-hyaluronic-acid-on-dry-skin).`,
          `Moisturizer — Drunk Elephant Protini Polypeptide Cream ([shop on Amazon](${PROTINI})) for a mid-range peptide cream finish, with CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})) as the high-value seal for heaters, overnight patches, and face-and-neck coverage from one tub. Many dry routines use Protini (or a dupe) by day and a richer smear of CeraVe at night. Optional fragrance-light cream: The Ordinary Natural Moisturizing Factors + HA ([shop on Amazon](${TO_NMF})). Moisturizer shopping map: [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin).`,
          `Treatment — Herbivore Bakuchiol Retinol Alternative Serum ([shop on Amazon](${BAKUCHIOL})). Bakuchiol is not identical to prescription retinoids; it is a gentler overnight option some dry, aging-curious faces prefer when classic retinol flakes them into quitting. Start a few nights a week over moisturizer if you are cautious. Compare paths in [retinol vs bakuchiol](/guides/retinol-vs-bakuchiol).`,
          `SPF — Supergoop! Unseen Sunscreen SPF 50 ([shop on Supergoop](${UNSEEN}); [also on Amazon](${UNSEEN_AMZ})). Dry skin still needs daily UV protection; the failure mode is skipping SPF because the texture pills over cream. Unseen’s clear finish is why it sits on this shortlist. Mineral backup: CeraVe Hydrating Mineral Sunscreen SPF 30 ([shop on Amazon](${CERAVE_MINERAL})) when you prefer mineral filters.`,
        ],
      },
      {
        heading: "Seasonal dry-skin traps (and what we did not shortlist)",
        paragraphs: [
          "Indoor heat, airplane cabins, and cold wind strip water faster than any serum can replace it. Winter shopping should bias richer cream and fewer new actives — see [winter skincare routine for dry skin](/guides/winter-skincare-routine-for-dry-skin). Hot showers and foaming “detox” cleansers undo a good cream in one rinse.",
          "We did not lead with heavy fragrance oils, multi-acid peels, or “glass skin” toner stacks. Those can look pretty in a flat lay and feel miserable on a compromised barrier. Exfoliation, if you want it later, belongs after comfort returns — not as the first purchase when cheeks are already flaking.",
          "If dry skin overlaps with true sensitivity (sting, heat, fragrance triggers), cross-check the [sensitive 2026 shortlist](/guides/best-skincare-products-2026-sensitive-skin) and keep the quieter cleanser and mineral SPF options. Aging-curious dry routines can also peek at [skincare routine in your 50s](/guides/skincare-routine-in-your-50s) once the barrier is steady.",
        ],
      },
      {
        heading: "A simple AM / PM shape with these bottles",
        paragraphs: [
          "Morning: gentle cleanse or water rinse if you cleansed well at night → HA on damp skin → cream → Unseen (or mineral SPF) → makeup. Night: cleanse → HA if the face still feels thirsty → cream; bakuchiol a few nights a week only after that baseline feels boring. Matched routine cards that use several of these textures: The Nourishing Glow and The Clinical Lift below.",
          "You do not need every product on the quick-picks table. A dry face that only owns a soft cleanser, a cream, and a sunscreen you finish is already ahead of a cart full of half-used serums. Add one bottle at a time so you can tell what helped.",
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
        question: "Is this a ranked #1 awards list for dry skin?",
        answer:
          "No. It is a GlowGuide editor's shortlist for dry-skin fit using products we already recommend. Stocking, price, and personal tolerance still decide what you buy.",
      },
      {
        question: "Do I need Protini and CeraVe cream?",
        answer:
          "No. Pick one seal that you will finish. Protini suits people who want a mid-range face cream feel; CeraVe Moisturizing Cream is the budget-rich workhorse for heaters and overnight patches.",
      },
      {
        question: "Should I put hyaluronic acid on dry skin in a dry climate?",
        answer:
          "Yes — but on damp skin, then cream right away. HA alone on a bone-dry face in arid air can feel tight. A humidifier helps more than a second HA bottle.",
      },
      {
        question: "Can bakuchiol replace prescription retinol?",
        answer:
          "Not as a medical equivalent. It is a gentler overnight option some dry faces prefer when classic retinol flakes them. Talk to a clinician about prescription retinoids if that is your goal.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Cracking, eczema flares, infection signs, or persistent rash need a clinician — not a longer shopping list.",
      },
    ],
  },
  {
    slug: "best-skincare-products-2026-oily-skin",
    title: "Best skincare products for oily skin (2026 editor's picks)",
    description:
      "Editor's 2026 oily-skin shortlist: ceramide foam cleansers, leave-on BHA, niacinamide, gel moisture, and lightweight facial SPF — practical drugstore-to-mid picks, not fake awards.",
    eyebrow: "Best of 2026",
    intro:
      "Oily skin is not a hygiene failure, and scrubbing harder rarely fixes midday shine. What usually helps is a rinse that respects the barrier, a leave-on treatment for congestion, gel-weight moisture so you do not skip cream, and an SPF texture you will actually finish under makeup. This 2026 GlowGuide shortlist pulls from products already in our oily routines and guides — an editor's practical map, not a trophy ceremony. Take the [quiz](/quiz) for a full match, or read the [oily skin routine](/guides/oily-skin-routine). Clear SPF context: [Supergoop Unseen dupe](/dupes/supergoop-unseen-sunscreen-dupe).",
    quickPicks: oilyPicks,
    sections: [
      {
        heading: "Oil control without the strip-and-shine loop",
        paragraphs: [
          "Harsh foaming washes and alcohol toners can leave the face “squeaky” at 8 a.m. and glossier by noon as the barrier overcompensates. Oily skin still needs moisture; skipping cream often makes makeup slide and pores look busier. The shortlist below favors oil-aware textures that clean, treat, hydrate lightly, and protect — without turning the bathroom into a sandpaper aisle.",
          "We also assume most people want drugstore-to-mid pricing they can refill. Prestige oil-control kits that smell like a candle store are not the focus. Before you add a heavy glow oil “for balance,” paste the INCI into the [pore-clogging checker](/tools/pore-clogging-checker).",
        ],
      },
      {
        heading: "Role map for oily faces",
        paragraphs: [
          "Compared with the dry-skin page, treatment and gel moisture carry more weight here. The cleanser should control film without punishing the barrier; BHA is the congestion tool; niacinamide supports the look of oil and pores for many people; SPF must feel like a face product, not beach lotion.",
        ],
        table: {
          caption:
            "Oily-skin roles on this shortlist. Fit notes are editorial shopping guidance, not lab awards or medical rankings.",
          headers: [
            "Role",
            "Editor pick",
            "Why oily skin cares",
            "How often to start",
            "Watch-outs",
          ],
          rows: [
            [
              "Cleanser",
              "CeraVe Foaming Facial Cleanser",
              "Foam plus ceramides — oil-aware without mandatory squeak",
              "Morning and night, or night-only if mornings feel tight",
              "If foam always stings, switch to a gel you tolerate",
            ],
            [
              "Treatment",
              "Paula's Choice 2% BHA Liquid",
              "Leave-on salicylic acid for clogged texture — not a scrub",
              "2–3 nights/week, then build if calm",
              "Do not stack with strong retinoids the same night at first",
            ],
            [
              "Serum",
              "The Ordinary Niacinamide 10% + Zinc 1%",
              "Oil-look and pore support at a refill price",
              "Most mornings once tolerated",
              "High-strength niacinamide can flush some faces — patch test",
            ],
            [
              "Moisturizer",
              "Neutrogena Hydro Boost Water Gel",
              "Gel moisture so oily faces stop skipping cream",
              "Morning and night under SPF / after treatment",
              "Fragrance-sensitive? Try Paula's Choice CLEAR moisturizer instead",
            ],
            [
              "SPF",
              "Supergoop! Unseen SPF 50",
              "Primer-feel SPF oily makeup days finish",
              "Every morning, last skincare step",
              "Prefer clinical facial SPF? EltaMD UV Clear is the backup",
            ],
            [
              "Budget BHA",
              "The Ordinary Salicylic Acid 2% Anhydrous",
              "Starter leave-on when you want to try BHA gently",
              "A few nights/week on T-zone first",
              "Anhydrous textures feel different — patch test jawline",
            ],
          ],
        },
      },
      {
        heading: "The oily shortlist, bottle by bottle",
        paragraphs: [
          `Cleanser — CeraVe Foaming Facial Cleanser ([shop on Amazon](${CERAVE_FOAMING})). Foam does not have to equal damage. This wash is on the list because it pairs oil control with ceramides, which matters when oily faces also use BHA. Rinse thoroughly; leftover surfactant feels like “tight oil,” which is confusing and unpleasant.`,
          `Treatment — Paula's Choice 2% BHA Liquid Exfoliant ([shop Paula's Choice](${PC_BHA}); [also on Amazon](${PC_BHA_AMZ})). Leave-on BHA is the congestion tool we reach for before physical scrubs. Soft cotton pad or clean fingers, thin layer, then moisturizer. Beginner pacing: [best BHA exfoliant for beginners](/guides/best-bha-exfoliant-for-beginners). Budget path: The Ordinary Salicylic Acid 2% Anhydrous Solution ([shop on Amazon](${TO_BHA})).`,
          `Serum — The Ordinary Niacinamide 10% + Zinc 1% ([shop on Amazon](${TO_NIACINAMIDE})). Many oily routines use niacinamide in the morning for the look of oil and pores without a prestige markup. It is not a substitute for SPF or for prescription acne care. More context: [niacinamide for oily skin and pores](/guides/niacinamide-for-oily-skin-and-pores).`,
          `Moisturizer — Neutrogena Hydro Boost Water Gel ([shop on Amazon](${HYDRO_BOOST})). Gel creams exist so oily faces stop treating moisturizer as optional. Worth-it nuance: [is Neutrogena Hydro Boost worth it](/guides/is-neutrogena-hydro-boost-worth-it). Oil-free alternate: Paula's Choice CLEAR Oil-Free Moisturizer ([shop Paula's Choice](${PC_CLEAR_MOIST}); [Amazon](${PC_CLEAR_MOIST_AMZ})). Lightweight moisturizer map: [best lightweight moisturizer for oily skin](/guides/best-lightweight-moisturizer-for-oily-skin).`,
          `SPF — Supergoop! Unseen ([shop on Supergoop](${UNSEEN}); [Amazon](${UNSEEN_AMZ})) when you want a clear, primer-adjacent finish, or EltaMD UV Clear Broad-Spectrum SPF 46 ([shop on Amazon](${ELTAMD}); [Dermstore](${ELTAMD_DERM})) when you prefer a clinical facial SPF with niacinamide already in the mix. Sunscreen shopping: [best sunscreen for oily skin](/guides/best-sunscreen-for-oily-skin).`,
        ],
      },
      {
        heading: "Myths that keep oily routines stuck",
        paragraphs: [
          "Myth: “If I moisturize, I will look oilier.” Reality: dehydrated oily skin often looks shinier and makeup fails faster. Use gel or oil-free lotion, not a heavy balm you hate.",
          "Myth: “Daily scrubbing clears pores.” Reality: physical scrubs can inflame and thicken the look of texture. Leave-on BHA is the calmer first experiment for many people.",
          "Myth: “I can skip SPF because I stay indoors.” Reality: window light and daily incidental UV still matter for uneven tone — especially if you treat breakouts and care about marks later. If oily skin also breaks out often, cross-read the [acne-prone 2026 shortlist](/guides/best-skincare-products-2026-acne-prone-skin).",
        ],
      },
      {
        heading: "Building frequency without frying the barrier",
        paragraphs: [
          "Week one: cleanser, gel moisturizer, SPF. Week two: add niacinamide mornings if the face feels calm. Week three: introduce BHA a few nights weekly. If sting or peel shows up, drop back to moisture and SPF for several days. Matched oily/acne-leaning routine cards below — The Breakout Fighter and The Gentle Clarifier — use several of these textures when breakouts ride along with shine.",
          "Midday blot papers are fine; a second harsh cleanse at lunch usually is not. If shine returns by afternoon, check whether you under-moisturized in the morning or used a sunscreen that pills and gets wiped off. Reapplying a light SPF or using a powder SPF touch-up beats stripping the face again at your desk.",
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
          "No. Skipping cream often increases daytime shine and makes SPF pill. Use a gel or oil-free lotion you do not dread.",
      },
      {
        question: "How often should I use BHA if I am oily?",
        answer:
          "Start a few nights a week. Daily use is not a beginner default. If the face peels or stings, pause and moisturize until calm.",
      },
      {
        question: "Can I use niacinamide and BHA in the same routine?",
        answer:
          "Many people do — often niacinamide in the morning and BHA at night. If you flush or sting, separate days and simplify.",
      },
      {
        question: "Is Unseen better than EltaMD UV Clear for oily skin?",
        answer:
          "Neither wins universally. Unseen leans clear and primer-like; UV Clear is a clinical facial SPF many oily and acne-adjacent routines already tolerate. Pick the texture you will reapply and finish.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Cystic, scarring, or sudden severe acne needs a clinician — over-the-counter shine control is not a prescription plan.",
      },
    ],
  },
  {
    slug: "best-skincare-products-2026-combination-skin",
    title: "Best skincare products for combination skin (2026 editor's picks)",
    description:
      "Editor's 2026 combination-skin shortlist: balancing cleansers, niacinamide dew, vitamin C, zoneable gel-creams, and one facial SPF — flexible drugstore-to-mid picks, not fake awards.",
    eyebrow: "Best of 2026",
    intro:
      "Combination skin is usually one face with two moods: a shinier T-zone and cheeks that still want cushion. The 2026 GlowGuide answer is not two unrelated shelves — it is one flexible routine with different amounts and occasional zoning. These editor's picks come from products already in our combo routines and guides: practical drugstore-to-mid textures, honest reasons, zero trophy language. Take the [quiz](/quiz), or read the [combination skin routine](/guides/combination-skin-routine). Water-cream context: [Tatcha Water Cream dupe](/dupes/tatcha-water-cream-dupe).",
    quickPicks: comboPicks,
    sections: [
      {
        heading: "Combination skin is a dosage problem",
        paragraphs: [
          "Most combo routines fail by shopping as if the forehead and the cheeks are different people. Buying a stripping gel for the nose and a rich balm for the cheeks sounds logical until you are late for work and using neither correctly. A better pattern: one cleanser that does not punish dry patches, one gel-cream you can swipe thinner on the T-zone, treatments you can zone, and one facial SPF that does not split the face into two finishes.",
          "Weather and hormones move the line between “oily today” and “cheek-tight today.” That is normal. Keep the core bottles stable and change amount before you change brands every payday.",
        ],
      },
      {
        heading: "Role map: balance, brighten, zone, protect",
        paragraphs: [
          "This table emphasizes flexible moisture and optional T-zone BHA more than the dry-skin cream seal or the acne page’s benzoyl peroxide lane. Vitamin C shows up when dullness — not breakouts — is the main combo complaint.",
        ],
        table: {
          caption:
            "Combination-skin roles for this shortlist. Zone means apply only where needed; amount means same bottle, different dose.",
          headers: [
            "Role",
            "Editor pick",
            "Combo strategy",
            "T-zone",
            "Cheeks",
          ],
          rows: [
            [
              "Cleanser",
              "Paula's Choice CLEAR Pore Normalizing Cleanser",
              "Oil-aware wash that should not strip dry patches",
              "Full cleanse",
              "Same wash — shorter contact if cheeks feel tight",
            ],
            [
              "Serum",
              "Glow Recipe Watermelon Glow Dew Drops",
              "Dewy niacinamide finish for mixed zones",
              "Thin layer",
              "Same or slightly more if dull",
            ],
            [
              "Brightening",
              "Paula's Choice C15 Super Booster",
              "Vitamin C when dullness leads the complaint list",
              "Optional",
              "Often where dullness shows first — patch test",
            ],
            [
              "Moisturizer",
              "Glow Recipe Pink Juice",
              "Oil-free gel cream that zones by amount",
              "Pea-size smear",
              "A bit more cushion",
            ],
            [
              "Alt moisturizer",
              "Peter Thomas Roth Water Drench",
              "Cloud-gel when cheeks need more than a film",
              "Thin",
              "Build until soft, not shiny",
            ],
            [
              "SPF",
              "EltaMD UV Clear SPF 46",
              "One facial SPF that does not split oily/dry zones badly",
              "Full coverage",
              "Full coverage",
            ],
            [
              "Optional treatment",
              "Paula's Choice 2% BHA",
              "Congestion tool for T-zone only",
              "A few nights/week",
              "Skip if dry or reactive",
            ],
          ],
        },
      },
      {
        heading: "Why these combo bottles made the shortlist",
        paragraphs: [
          `Cleanser — Paula's Choice CLEAR Pore Normalizing Cleanser ([shop on Amazon](${PC_CLEAR_CLEANSER})). Combo mornings need oil awareness without the cheek-tight aftermath of a harsh acne wash. If this cleanser still feels strong, shorten contact time on the cheeks rather than immediately buying a second wash.`,
          `Serum — Glow Recipe Watermelon Glow Niacinamide Dew Drops ([shop on Glow Recipe](${DEW})). Dew Drops earn a combo slot because the finish reads polished on mixed zones without forcing a heavy cream everywhere. Compare budgets in [Dew Drops vs Ordinary niacinamide](/guides/glow-recipe-dew-drops-vs-ordinary-niacinamide).`,
          `Brightening — Paula's Choice C15 Super Booster ([shop Paula's Choice](${PC_C15})). When the combo complaint is dullness more than breakouts, a vitamin C booster is a clearer add than stacking three exfoliating toners. Use SPF every morning you use vitamin C. Patch test — brighteners can sting compromised barriers.`,
          `Moisturizer — Glow Recipe Pink Juice Oil-Free Moisturizer ([shop on Glow Recipe](${PINK})) for an oil-free gel cream that zones by amount, or Peter Thomas Roth Water Drench Cloud Cream ([shop on Amazon](${PTR_WATER})) when cheeks need a cloudier cushion. Detail: [best moisturizer for combination skin](/guides/best-moisturizer-for-combination-skin). T-zone tactics: [how to control an oily T-zone](/guides/how-to-control-an-oily-t-zone).`,
          `SPF — EltaMD UV Clear ([shop on Amazon](${ELTAMD}); [Dermstore](${ELTAMD_DERM})). Combination faces abandon SPF when the formula chalks on cheeks and slides on the nose. UV Clear is here as a single facial SPF many mixed routines already wear. Optional BHA — Paula's Choice 2% BHA ([shop Paula's Choice](${PC_BHA}); [Amazon](${PC_BHA_AMZ})) a few nights a week on the T-zone only.`,
        ],
      },
      {
        heading: "One moisturizer vs two: our bias",
        paragraphs: [
          "Two moisturizers can work if you are disciplined. Most people are not — they use the rich jar everywhere “just in case” and wonder why the T-zone congests. Our bias for 2026 combo shopping: master one gel-cream with different doses first. Add a richer night dab on dry patches only if cheeks still feel tight after two weeks of consistent use.",
          "If your combination pattern tips strongly oily with frequent breakouts, borrow treatment ideas from the [oily 2026 shortlist](/guides/best-skincare-products-2026-oily-skin) and [acne-prone 2026 shortlist](/guides/best-skincare-products-2026-acne-prone-skin). If cheeks are the loud problem and the T-zone is mild, skim the [dry 2026 shortlist](/guides/best-skincare-products-2026-dry-skin) for richer seals — still zone them.",
        ],
      },
      {
        heading: "A flexible AM / PM outline",
        paragraphs: [
          "Morning: CLEAR cleanser → Dew Drops (and C15 if that is your brightening month) → Pink Juice or Water Drench by zone amount → EltaMD UV Clear. Night: cleanse → optional T-zone BHA a few nights weekly → moisturizer; skip BHA on nights cheeks feel reactive. The Radiance Booster routine card below mirrors this brightening-forward combo shape.",
          "Travel and seasons will nudge the mix. Humid weeks may want a thinner moisturizer pass everywhere; dry heated rooms may need a cheek-only richer dab at night. Change amount and zoning before you abandon a bottle that was working last month — combination skin is allowed to be inconsistent without demanding a full cart reset.",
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
        question: "Do I need separate moisturizers for my T-zone and cheeks?",
        answer:
          "Usually no. One gel-cream with a thinner pass on the T-zone and a bit more on the cheeks is easier to stick with than two open jars.",
      },
      {
        question: "Can I use BHA only on my nose and chin?",
        answer:
          "Yes. Zoning leave-ons is one of the best combo habits — especially when cheeks are dry or reactive.",
      },
      {
        question: "Should combination skin use Dew Drops and C15 together?",
        answer:
          "You can, but introduce one at a time. If both are new, start with Dew Drops for a week, then add C15 on alternate mornings with SPF.",
      },
      {
        question: "Why is EltaMD UV Clear on a combination page?",
        answer:
          "Because mixed zones often abandon SPF when textures split the face. UV Clear is a facial SPF many combo routines already tolerate as a single morning finish.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent pain, cysts, or rashes need a clinician. This page is shopping guidance for mixed oil-and-dry patterns.",
      },
    ],
  },
  {
    slug: "best-skincare-products-2026-sensitive-skin",
    title: "Best skincare products for sensitive skin (2026 editor's picks)",
    description:
      "Editor's 2026 sensitive-skin shortlist: fragrance-light cleansers, slow azelaic, ceramide lotions, and mineral-friendly SPF — calm drugstore-to-mid picks, not hype awards.",
    eyebrow: "Best of 2026",
    intro:
      "Sensitive skin usually improves when the shelf gets quieter, not louder. This 2026 GlowGuide shortlist sticks to fragrance-light basics already in our catalog: a low-drama wash, a ceramide lotion, mineral-leaning SPF, and azelaic only after the face feels boring again. These are editor's practical picks — not awards, not credential theater, not a diagnosis. Take the [quiz](/quiz), read the [sensitive skin routine](/guides/sensitive-skin-routine), or go fragrance-free with the [fragrance-free sensitive routine](/guides/fragrance-free-skincare-routine-for-sensitive-skin).",
    quickPicks: sensitivePicks,
    sections: [
      {
        heading: "Calm first, actives later",
        paragraphs: [
          "Reactive skin stings, heats, or flushes after products, fabric, hard water, or weather — even when nothing looks dramatically wrong. Barrier-stressed skin feels tight and rough after over-exfoliation or retinoid stacking. Both patterns share a rule: fewer variables until the face is uneventful. A long “soothing” haul with five new botanicals is still five new variables.",
          "This shortlist therefore leads with cleanser, moisturizer, and SPF. Azelaic acid is the only treatment callout, and it arrives with a slow start. Strong peels, fragrance kits, and essential-oil “natural” stacks stayed off the page on purpose.",
        ],
      },
      {
        heading: "Role map for reactive routines",
        paragraphs: [
          "Compared with oily and acne pages, foam cleansers and BHA are not the stars here. Mineral-friendly SPF and ceramide lotions carry more of the load. Read labels on the carton you buy — Toleriane, EltaMD, and CeraVe each have multiple formulas.",
        ],
        table: {
          caption:
            "Sensitive-skin roles on this shortlist. Patch-test anything new on the jawline for a few nights before a full-face debut.",
          headers: [
            "Role",
            "Editor pick",
            "Sensitive-skin job",
            "Fragrance note",
            "Start pace",
          ],
          rows: [
            [
              "Cleanser",
              "Vanicream Gentle Facial Cleanser",
              "Low-drama wash reactive faces already trust",
              "Fragrance-free lean",
              "Daily; night-only wash is fine while healing",
            ],
            [
              "Alt cleanser",
              "CeraVe Hydrating Facial Cleanser",
              "Milky cleanse when Vanicream is unavailable",
              "Fragrance-free lean",
              "Same as primary wash",
            ],
            [
              "Moisturizer",
              "La Roche-Posay Toleriane Double Repair",
              "Ceramide lotion morning and night",
              "Quiet clinical lotion — still patch test",
              "Daily on damp skin",
            ],
            [
              "Alt moisture",
              "CeraVe PM Facial Moisturizing Lotion",
              "Lighter ceramide lotion for sensitive combo days",
              "Fragrance-free lean",
              "Daily; layer richer cream on dry patches if needed",
            ],
            [
              "SPF",
              "EltaMD UV Physical SPF 41",
              "Mineral-forward option when chemical filters sting",
              "Check carton; patch test near eyes",
              "Every morning once tolerated",
            ],
            [
              "Budget SPF",
              "CeraVe Hydrating Mineral SPF 30",
              "Drugstore mineral with barrier ingredients",
              "Fragrance-free lean",
              "Every morning once tolerated",
            ],
            [
              "Treatment (slow)",
              "The Ordinary Azelaic Acid 10%",
              "Calm-leaning leave-on for the look of redness",
              "Fragrance-free lean",
              "2–3 nights/week after barrier feels boring",
            ],
          ],
        },
      },
      {
        heading: "Walking the sensitive shortlist",
        paragraphs: [
          `Cleanser — Vanicream Gentle Facial Cleanser ([shop on Amazon](${VANICREAM})) is the lead wash because minimal formulas give reactive faces fewer surprises. Alternate: CeraVe Hydrating Facial Cleanser ([shop on Amazon](${CERAVE_HYDRATING})) when you want a milky cleanse from a widely stocked drugstore brand. Lukewarm water, short contact, moisturizer while damp. Cleanser map: [best gentle cleanser for sensitive skin](/guides/best-gentle-cleanser-for-sensitive-skin).`,
          `Moisturizer — La Roche-Posay Toleriane Double Repair ([shop on Amazon](${LRP_TOLERIANE})) for a ceramide lotion many sensitive and combination faces wear under SPF. Alternate lighter lotion: CeraVe PM ([shop on Amazon](${CERAVE_PM})). Worth-it context for Toleriane: [is La Roche-Posay Toleriane worth it](/guides/is-la-roche-posay-toleriane-worth-it). If winter cheeks stay tight, dab a richer cream on patches at night rather than rotating cleansers weekly.`,
          `SPF — EltaMD UV Physical Broad-Spectrum SPF 41 ([shop on Amazon](${ELTAMD_PHYSICAL})) when mineral filters are the preference, or CeraVe Hydrating Mineral Sunscreen SPF 30 ([shop on Amazon](${CERAVE_MINERAL})) for a drugstore mineral path. Mineral SPF shopping: [best mineral sunscreen for sensitive skin](/guides/best-mineral-sunscreen-for-sensitive-skin). Patch test along the hairline — eyes are a common sting zone.`,
          `Treatment — The Ordinary Azelaic Acid Suspension 10% ([shop on Amazon](${TO_AZELAIC})). Azelaic is often better tolerated than aggressive glycolic peels for people chasing the look of redness or uneven texture — still not a free pass. Start slow, moisturize after, and stop if burning worsens. Beginner pacing: [best azelaic acid for beginners](/guides/best-azelaic-acid-for-beginners). Mid-flare, follow [how to calm irritated red skin](/guides/how-to-calm-irritated-red-skin) before adding it.`,
        ],
      },
      {
        heading: "Patch testing and what “sensitive” is not",
        paragraphs: [
          "Add one new SKU per week while the rest of the shelf stays fixed. Patch on the side of the jaw for a few nights. If three products launch the same evening, you will not know which one failed. The [ingredient checker](/tools/ingredient-checker) helps spot overlap before you stack.",
          "“Sensitive” on a marketing label is not the same as your trigger list. Fragrance-free is a safer default for gifts and reactive faces, but preservatives and surfactants can still bother some people — see gift ideas in [skincare gift ideas for sensitive skin](/guides/skincare-gift-ideas-for-sensitive-skin).",
          "Rosacea, eczema, and spreading rash are clinic territory. This page will not pretend a cleanser treats a medical diagnosis. If dry tightness is the main issue without sting, also skim the [dry 2026 shortlist](/guides/best-skincare-products-2026-dry-skin) for richer seals once you are calm.",
        ],
      },
      {
        heading: "Baseline schedule while skin settles",
        paragraphs: [
          "Morning and night: Vanicream or CeraVe Hydrating → Toleriane or CeraVe PM → morning mineral SPF. Keep makeup simple while healing. After one to two quiet weeks, consider azelaic a few nights weekly. The Calm Restore routine card below mirrors this reactive-friendly shape.",
          "Hot water, rough towels, and fragranced pillowcases undo a calm routine quietly. Treat fabric and water temperature as part of the plan, not extras. If a product stings on unbroken skin, rinse, moisturize, and stop experimenting for a few days rather than layering another “rescue” serum on top of a bad reaction.",
        ],
      },
      {
        heading: "Drugstore calm vs mid-range SPF",
        paragraphs: [
          "Vanicream, CeraVe, and Toleriane cover most of the daily wash-and-seal work at accessible prices. EltaMD UV Physical sits higher on many shelves; CeraVe mineral SPF is the budget alternate when mineral is non-negotiable. You do not need both SPFs open at once — finish one tube so you learn whether the finish and cast work for your skin tone and makeup.",
          "Gift shoppers: fewer products beat a basket of scented minis. A gentle cleanser, a ceramide lotion, and a mineral SPF you have already patch-tested yourself is a kinder gift than a mystery acid kit. Link that thinking to [skincare gift ideas for sensitive skin](/guides/skincare-gift-ideas-for-sensitive-skin) when you are buying for someone else’s face.",
          "If sensitivity overlaps with oily congestion later, do not jump straight to the full acne shortlist. Reintroduce one leave-on carefully after the barrier feels boring, and prefer azelaic or a very infrequent BHA zone over a benzoyl peroxide debut in the same week.",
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
        question: "Should sensitive skin use acids at all?",
        answer:
          "Only carefully, and usually after cleanser + moisturizer + SPF feel uneventful. Azelaic is often better tolerated than strong glycolic peels — still patch-test and go slow.",
      },
      {
        question: "Is fragrance-free required?",
        answer:
          "Not always, but it is the safer default for reactive faces and surprise gifts. Fragrance-free still needs a personal trial.",
      },
      {
        question: "Why mineral SPF on this page?",
        answer:
          "Many reactive shoppers prefer mineral filters while the barrier settles, especially if chemical filters have stung before. Tolerance is individual — patch test either path.",
      },
      {
        question: "Can I use Toleriane and CeraVe PM together?",
        answer:
          "Pick one daily lotion first. Using both at once makes it harder to tell what helped. A richer cream on dry patches is a clearer add than two similar lotions.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Rosacea, eczema, infection signs, or spreading rash need a clinician.",
      },
    ],
  },
  {
    slug: "best-skincare-products-2026-acne-prone-skin",
    title: "Best skincare products for acne-prone skin (2026 editor's picks)",
    description:
      "Editor's 2026 acne-prone shortlist: oil-aware cleansers, leave-on BHA, niacinamide, oil-free moisture, and facial SPF — practical bottles for consistency, not miracle claims.",
    eyebrow: "Best of 2026",
    intro:
      "Acne-prone skin rewards consistency more than a ten-step shelf: cleanse, one leave-on treatment, light moisture, SPF every morning. This 2026 GlowGuide shortlist is an editor's map of products already wired through our affiliate helpers and acne guides — drugstore-to-mid bottles with clear jobs, not miracle claims or fake awards. Take the [quiz](/quiz), follow the [acne skincare routine](/guides/acne-skincare-routine), or compare gifts in [skincare gifts for acne-prone skin](/guides/skincare-gifts-for-acne-prone-skin).",
    quickPicks: acnePicks,
    sections: [
      {
        heading: "Consistency beats a crowded bathroom",
        paragraphs: [
          "Mild congestion and blackheads often respond to a steady leave-on BHA, oil-aware cleansing, and moisture that does not feel like a pore blanket. Painful cysts, scarring acne, and sudden severe flares are different — those belong with a clinician, not a longer Amazon cart. This page stays honest about that line.",
          "We favor oil-aware cleansers, leave-on salicylic acid, niacinamide for the look of oil and pores, oil-free moisture, and facial SPF. Heavy balm kits and multi-acid “detox” stacks stayed off the shortlist. Benzoyl peroxide is optional and only if you already understand dryness and fabric bleaching. Check new creams in the [pore-clogging checker](/tools/pore-clogging-checker).",
        ],
      },
      {
        heading: "Role map: clear, treat, hydrate, protect",
        paragraphs: [
          "Acne-prone shopping differs from the dry-skin cream seal and the sensitive mineral-first path. Treatment frequency and oil-free moisture matter more. SPF still belongs every morning — untreated UV makes post-breakout marks linger in the look of the skin for many people.",
        ],
        table: {
          caption:
            "Acne-prone roles for this shortlist. OTC guidance only — not a prescription protocol or awards ranking.",
          headers: [
            "Role",
            "Editor pick",
            "Acne-prone job",
            "Pair with",
            "Do not…",
          ],
          rows: [
            [
              "Cleanser",
              "CeraVe Foaming Facial Cleanser",
              "Oil-aware cleanse with ceramides",
              "Moisturizer after every wash",
              "Scrub until squeaky — that backfires",
            ],
            [
              "Alt cleanser",
              "La Roche-Posay Effaclar Purifying Foaming Gel",
              "Gel cleanse for oily, blemish-prone mornings",
              "Same moisture + SPF rules",
              "Stack with a BP wash the same shower at first",
            ],
            [
              "Treatment",
              "Paula's Choice 2% BHA Liquid",
              "Leave-on for blackheads and clogged texture",
              "Moisturizer after; SPF next morning",
              "Add a strong retinoid the same night on day one",
            ],
            [
              "Serum",
              "The Ordinary Niacinamide 10% + Zinc 1%",
              "Oil-look support on non-irritating mornings",
              "SPF; optional BHA at night",
              "Expect it to clear cystic acne alone",
            ],
            [
              "Moisturizer",
              "Paula's Choice CLEAR Oil-Free Moisturizer",
              "Gel-cream moisture without a greasy finish",
              "Every AM/PM — even on “oily” days",
              "Skip cream to “dry out” breakouts",
            ],
            [
              "SPF",
              "EltaMD UV Clear SPF 46",
              "Facial SPF acne-adjacent daytime routines already use",
              "Last morning step over moisturizer",
              "Use a heavy beach lotion you will abandon",
            ],
            [
              "Optional BP wash",
              "PanOxyl Acne Foaming Wash",
              "Benzoyl peroxide for stubborn spots when already tolerated",
              "White fabrics carefully; moisturize after",
              "Combine with new BHA + retinoid the same week casually",
            ],
          ],
        },
      },
      {
        heading: "Bottle notes for the acne shortlist",
        paragraphs: [
          `Cleanser — CeraVe Foaming Facial Cleanser ([shop on Amazon](${CERAVE_FOAMING})) is the reliable oil-control cleanse with ceramides. Alternate gel: La Roche-Posay Effaclar Purifying Foaming Gel ([shop on Amazon](${LRP_EFFACLAR})). Pick one wash; rotating three cleansers weekly makes irritation hard to trace.`,
          `Treatment — Paula's Choice 2% BHA Liquid Exfoliant ([shop Paula's Choice](${PC_BHA}); [Amazon](${PC_BHA_AMZ})). Leave-on BHA is the congestion workhorse on this page. How-to: [how to use Paula's Choice 2% BHA](/guides/how-to-use-paulas-choice-2-percent-bha). Beginner framing: [best BHA exfoliant for beginners](/guides/best-bha-exfoliant-for-beginners). If breakouts worsen in a confusing way after a new active, read [purging vs breakout](/guides/purging-vs-breakout).`,
          `Serum — The Ordinary Niacinamide 10% + Zinc 1% ([shop on Amazon](${TO_NIACINAMIDE})). Useful beside BHA nights for the look of oil and pores; not a stand-alone cystic acne cure. If mornings sting, use it alone without other new actives that day.`,
          `Moisturizer — Paula's Choice CLEAR Oil-Free Moisturizer ([shop Paula's Choice](${PC_CLEAR_MOIST}); [Amazon](${PC_CLEAR_MOIST_AMZ})). Moisture is part of acne care, not a betrayal of it. Detail: [best moisturizer for acne-prone skin](/guides/best-moisturizer-for-acne-prone-skin).`,
          `SPF — EltaMD UV Clear ([shop on Amazon](${ELTAMD}); [Dermstore](${ELTAMD_DERM})). Facial SPF built for acne-adjacent daytime routines. Shopping map: [best sunscreen for acne-prone skin](/guides/best-sunscreen-for-acne-prone-skin).`,
          `Optional wash — PanOxyl Acne Foaming Wash ([shop on Amazon](${PANOXYL})). Benzoyl peroxide can help stubborn spots when you already tolerate BP, protect fabrics, and moisturize after. It is not a required fourth active for everyone on this list.`,
        ],
      },
      {
        heading: "What we leave to clinicians",
        paragraphs: [
          "Nodules, cysts, scarring, hormonal patterns that wreck confidence, and anything rapidly worsening deserve a medical visit. Over-the-counter BHA and niacinamide help many mild congestion stories; they are not isotretinoin, not spironolactone, and not a substitute for a tailored prescription plan.",
          "Pregnancy and nursing change the active ingredient rules. If that applies, start from [pregnancy-safe skincare routine](/guides/pregnancy-safe-skincare-routine) rather than copying an acne shortlist blindly.",
        ],
      },
      {
        heading: "A steady week with these picks",
        paragraphs: [
          "Days 1–7: CeraVe Foaming or Effaclar → CLEAR moisturizer → EltaMD every morning. Nights: same cleanse and moisture. Days 8+: add BHA a few nights weekly; keep niacinamide on calm mornings. Add PanOxyl only if BP is already part of your known toolkit. Matched routine cards — The Breakout Fighter and The Gentle Clarifier — use several of these textures when oily and acne-prone patterns overlap. Shine-first shopping without breakouts: [oily 2026 shortlist](/guides/best-skincare-products-2026-oily-skin).",
          "Photograph your face in similar light once a week if you are tempted to abandon a routine after five days. Congestion care is slow; panic-adding three new actives resets the clock and the barrier. Keep hands off picking — it is the fastest way to turn a short bump into a longer mark story.",
        ],
      },
      {
        heading: "Picking without stacking every active",
        paragraphs: [
          "A workable starter cart from this page is often just four things: one cleanser, CLEAR moisturizer, EltaMD UV Clear, and Paula's Choice 2% BHA. Niacinamide can wait until that quartet feels automatic. PanOxyl can wait until you know you want BP and can protect pillowcases and towels.",
          "If skin is acne-prone and also reactive, borrow the sensitive page’s slower pacing: establish moisture and SPF, then add BHA at a lower frequency, and skip BP until sting is gone. Reactive acne-prone faces fail when they copy a maximalist oily routine on day one.",
          "Makeup and hair products count. Heavy silicones at the hairline, dirty phone screens, and tight masks can mimic “product not working.” Simplify those variables while you judge a new leave-on for two to four weeks.",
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
          "Over-the-counter routines help mild congestion for many people. Painful cysts and scarring patterns need a clinician.",
      },
      {
        question: "Can I use BHA and niacinamide together?",
        answer:
          "Many people do — often BHA at night and niacinamide in the morning. If you sting, separate days and moisturize more.",
      },
      {
        question: "Do I have to use PanOxyl if it is on the shortlist?",
        answer:
          "No. It is optional for people who already tolerate benzoyl peroxide. Moisturize after, and watch white fabrics.",
      },
      {
        question: "Should I stop moisturizer when I break out?",
        answer:
          "No. Skipping cream often worsens barrier stress and can make actives sting. Use an oil-free gel-cream instead.",
      },
      {
        question: "Is EltaMD UV Clear only for acne?",
        answer:
          "No — it is a facial SPF many acne-adjacent and oily routines already wear. The point is a texture you will finish every morning.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. This is GlowGuide editor shopping guidance for mild, congestion-prone patterns — not a diagnosis or prescription plan.",
      },
    ],
  },
];
