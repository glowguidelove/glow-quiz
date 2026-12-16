import type { Guide } from "@/data/guides";
import {
  amazonUrl,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
  misshaLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_NMF = amazonUrl("B07N74F8NP");
const TO_SQUALANE = amazonUrl("B0719WNNK4");
const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_PM = amazonUrl("B00365DABC");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const ELTAMD = amazonUrl("B002MSN3QQ");
const ELTAMD_DERM = dermstoreSearchLink("EltaMD UV Clear SPF 46");
const HYDRO_BOOST = amazonUrl("B00NR1YQHM");
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const UNSEEN_AMZ = amazonUrl("B0DPNL864S");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const MISSHA_ESSENCE = misshaLink(
  "https://www.misshaus.com/products/time-revolution-the-first-essence-5x",
);

const DISCLOSURE =
  "Affiliate disclosure: product links on this page may earn us a commission through Amazon Associates (tag glowguidelove-20), Paula's Choice (CJ), Glow Recipe or MISSHA (Awin), and Supergoop or Dermstore (Rakuten). The price you pay stays the same. Treat price notes as approximate bands.";

/** Seasonal reset guides appended into the main guides catalog. */
export const newYearGuides: Guide[] = [
  {
    slug: "new-year-skincare-reset",
    title: "New year skincare reset",
    description:
      "A simple January skincare reset: strip back to cleanser, moisturizer, and SPF, pause stacked actives, then rebuild one product at a time.",
    eyebrow: "Seasonal reset",
    intro:
      "A new year skincare reset is not a ten-step makeover. It is a short pause so you can see what your skin actually needs after months of product stacking. Keep mornings and nights boring for one to two weeks, then add back one bottle you already tolerate. Pair this with the free [7-Day Glow Reset](/free-guide) printable after the [quiz](/quiz) if you want a checklist week. It is general information, not a diagnosis — and it stays useful every January, not just one calendar year.",
    sections: [
      {
        heading: "Why reset instead of overhaul",
        paragraphs: [
          "Holiday travel, late nights, and “new year new shelf” shopping often arrive together. Your face cannot tell which bottle caused the sting if you changed five things in a week.",
          "A reset gives you a baseline: gentle cleanse, moisture, sunscreen. When skin feels calm again, you reintroduce actives on purpose.",
          "If products burn, flake, or flush, prioritize barrier calm first — see [skin barrier repair routine](/guides/skin-barrier-repair-routine) and [how to calm irritated red skin](/guides/how-to-calm-irritated-red-skin).",
        ],
      },
      {
        heading: "The reset routine",
        paragraphs: [
          "Morning: rinse or use a gentle cleanser if you feel oily, apply a simple moisturizer on damp skin, then broad-spectrum SPF 30+. That is the whole AM list for week one.",
          "Night: cleanse once to remove sunscreen and the day. Moisturize. Skip retinoids, acids, strong vitamin C, and scrubs until the sting settles.",
          `Example gentle wash: CeraVe Hydrating Facial Cleanser ([shop on Amazon](${CERAVE_HYDRATING})) or Vanicream Gentle Facial Cleanser ([shop on Amazon](${VANICREAM})).`,
          `Example moisture: CeraVe PM Facial Moisturizing Lotion for lighter skin ([shop on Amazon](${CERAVE_PM})) or CeraVe Moisturizing Cream for drier cheeks ([shop on Amazon](${CERAVE_CREAM})).`,
          `Example SPF: EltaMD UV Clear Broad-Spectrum SPF 46 ([shop on Amazon](${ELTAMD}); [search Dermstore](${ELTAMD_DERM})) or Supergoop Unseen Sunscreen SPF 50 if you like a clear finish ([shop on Supergoop](${UNSEEN}); [also on Amazon](${UNSEEN_AMZ})).`,
        ],
      },
      {
        heading: "How to add products back",
        paragraphs: [
          "Week two or three: add one product you already know, not a brand-new haul. Give it several days before judging.",
          "A modest niacinamide or hydrating serum is a common first add once the barrier feels quiet — for example The Ordinary Niacinamide 10% + Zinc 1% ([shop on Amazon](" +
            TO_NIACINAMIDE +
            ")) or The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) on damp skin ([shop on Amazon](" +
            TO_HA +
            ")).",
          "Leave-on acids and retinoids wait until moisturizer alone feels comfortable. If congestion is the only leftover issue, a leave-on BHA a few nights a week can return later — see [best BHA exfoliant for beginners](/guides/best-bha-exfoliant-for-beginners) and Paula's Choice 2% BHA Liquid Exfoliant ([shop Paula's Choice](" +
            PC_BHA +
            ")).",
          "Paste mystery formulas into the [pore-clogging checker](/tools/pore-clogging-checker) before you rebuy holiday samples. Check active pairs in the [ingredient checker](/tools/ingredient-checker) before stacking.",
        ],
      },
      {
        heading: "What to skip in January",
        paragraphs: [
          "Multi-acid peel kits, daily scrubs, and “detox” masks that leave skin raw.",
          "Starting retinol, strong vitamin C, and a new BHA in the same week.",
          "Throwing out a working moisturizer because a trend says gels only. Texture is seasonal — dry heaters often need cream.",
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
        blurb: "A short budget routine when the reset is only three steps.",
      },
      {
        id: "sensitive-redness-clean",
        title: "The Calm Reset",
        blurb: "A gentler path when reactivity showed up after the holidays.",
      },
    ],
    relatedGuides: [
      {
        slug: "post-holiday-skin-recovery",
        label: "Post-holiday skin recovery",
      },
      {
        slug: "winter-skin-barrier-repair",
        label: "Winter skin barrier repair",
      },
      {
        slug: "minimalist-3-step-skincare-routine",
        label: "Minimalist 3-step skincare routine",
      },
      {
        slug: "skin-barrier-repair-routine",
        label: "Skin barrier repair routine",
      },
      {
        slug: "skin-cycling-routine-for-beginners",
        label: "Skin cycling routine for beginners",
      },
    ],
    faqs: [
      {
        question: "How long should a new year reset last?",
        answer:
          "Most people need one to two calm weeks. Stay longer if products still sting. Full barrier rebuild can take several weeks — see the barrier repair guide.",
      },
      {
        question: "Do I stop sunscreen during a reset?",
        answer:
          "No. SPF stays every morning. A reset removes extras, not sun protection.",
      },
      {
        question: "Where is the 7-Day Glow Reset PDF?",
        answer:
          "Take the quiz, then use the email signup for the free printable, or visit the free guide page.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Spreading rash, pain, or sudden severe breakouts need a clinician.",
      },
    ],
  },
  {
    slug: "post-holiday-skin-recovery",
    title: "Post-holiday skin recovery",
    description:
      "How to calm skin after late nights, alcohol, rich food, and travel: sleep, water, gentle cleansing, barrier moisture, and a slow return to actives.",
    eyebrow: "Seasonal recovery",
    intro:
      "Post-holiday skin recovery is about undoing stress, not punishing your face with a peel. Late nights, alcohol, salty food, dry cabin air, and skipped SPF stack up. This guide covers a short recovery week you can reuse after any busy travel stretch — not only one December. Start with the [quiz](/quiz) if you want a matched routine, and keep the [7-Day Glow Reset](/free-guide) nearby for a printable calm week.",
    sections: [
      {
        heading: "What holidays do to skin",
        paragraphs: [
          "Sleep debt and alcohol can leave skin looking dull and dehydrated. That is often water and barrier stress, not a reason to buy three brightening serums at once.",
          "Rich meals and travel snacks do not “clog pores from the inside” in a simple way, but stress, touching your face, and inconsistent cleansing do show up as congestion for many people.",
          "Airplane air and hotel heat pull moisture out of the outer skin. Pack a cream, not only a mist.",
        ],
      },
      {
        heading: "A three-to-seven-day recovery plan",
        paragraphs: [
          "Days 1–3: gentle cleanser, hydrating serum or essence on damp skin, ceramide cream, daytime SPF. No new acids or retinoids.",
          `Cleanser options: CeraVe Hydrating Facial Cleanser ([shop on Amazon](${CERAVE_HYDRATING})) or Vanicream ([shop on Amazon](${VANICREAM})).`,
          `Hydration options: The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([shop on Amazon](${TO_HA})), The Ordinary Natural Moisturizing Factors + HA ([shop on Amazon](${TO_NMF})), or MISSHA Time Revolution The First Essence 5X if you like a watery essence step ([shop on MISSHA](${MISSHA_ESSENCE})).`,
          `Seal with La Roche-Posay Toleriane Double Repair ([shop on Amazon](${LRP_TOLERIANE})) or CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})). Very dry patches can take a thin ointment layer at night.`,
          "Days 4–7: if skin feels calmer, return one familiar active only. Congestion can wait for a leave-on BHA a few nights later — not a scrub. Dullness often improves with sleep and SPF before vitamin C.",
        ],
      },
      {
        heading: "Travel and lifestyle basics that help more than a serum",
        paragraphs: [
          "Drink water because you feel better, not because it melts blackheads. Sleep still beats a glow oil.",
          "Wash pillowcases and clean phone screens if you are breakout-prone after trips.",
          "Check hotel samples and mystery minis in the [pore-clogging checker](/tools/pore-clogging-checker) before you keep using them.",
          "If redness is the main leftover, follow [how to calm irritated red skin](/guides/how-to-calm-irritated-red-skin) before brightening.",
        ],
      },
      {
        heading: "When to see a clinician",
        paragraphs: [
          "Painful cystic breakouts, spreading rash, eye-area swelling, or symptoms that worsen after a week of basics are not a DIY peel problem.",
          "This page is shopping and routine guidance, not treatment for infection or allergic contact dermatitis.",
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
        title: "The Calm Reset",
        blurb: "Gentle products when post-holiday skin feels reactive.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Richer moisture when travel left cheeks tight and dull.",
      },
    ],
    relatedGuides: [
      {
        slug: "new-year-skincare-reset",
        label: "New year skincare reset",
      },
      {
        slug: "winter-skin-barrier-repair",
        label: "Winter skin barrier repair",
      },
      {
        slug: "how-to-calm-irritated-red-skin",
        label: "How to calm irritated red skin",
      },
      {
        slug: "how-to-fix-dull-skin",
        label: "How to fix dull skin",
      },
      {
        slug: "skin-barrier-repair-routine",
        label: "Skin barrier repair routine",
      },
    ],
    faqs: [
      {
        question: "Will a peel fix post-holiday dullness faster?",
        answer:
          "Usually not if the barrier is stressed. Moisture, sleep, and SPF fix more January dullness than an aggressive peel week.",
      },
      {
        question: "Can I keep retinol after a long trip?",
        answer:
          "If skin stings or flakes, pause until moisturizer feels comfortable, then restart slowly. See the barrier repair guide.",
      },
      {
        question: "Is alcohol the reason for my breakout?",
        answer:
          "It can contribute to looking dehydrated and inflamed. Inconsistent cleansing and picking often matter more. Keep the routine short either way.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Take the quiz for a matched routine, and see a clinician for medical concerns.",
      },
    ],
  },
  {
    slug: "winter-skin-barrier-repair",
    title: "Winter skin barrier repair",
    description:
      "How to repair a damaged skin barrier in cold, dry weather: ceramides, gentler cleansers, slugging for cracks, and what to pause until spring.",
    eyebrow: "Winter barrier",
    intro:
      "Winter skin barrier repair is for stinging, tightness, and sudden reactivity when heaters and cold air are already stressing the outer layer — not a general “buy richer cream” shopping list. For everyday dry-skin textures and cold-weather habits without a full barrier emergency, use [winter skincare routine for dry skin](/guides/winter-skincare-routine-for-dry-skin). For the year-round rebuild template, see [skin barrier repair routine](/guides/skin-barrier-repair-routine). This page focuses on damaged-barrier triage in winter. Pair with the [7-Day Glow Reset](/free-guide) and the [quiz](/quiz) when you want a matched calm set.",
    sections: [
      {
        heading: "How this differs from a winter dry-skin routine",
        paragraphs: [
          "The winter dry-skin guide helps you thicken textures and keep hyaluronic acid from backfiring in dry air when skin is simply thirsty.",
          "This page assumes products already sting, redness sticks around, or you overdid acids and retinoids into cold weather. The job is stop the damage, then rebuild lipids.",
          "If you only feel a little tight after a hot shower, start with the winter dry-skin routine. If moisturizer burns, stay here.",
        ],
      },
      {
        heading: "Winter barrier triage",
        paragraphs: [
          "Pause retinoids, leave-on acids, strong vitamin C, and scrubs until moisturizer feels comfortable again.",
          "Morning: rinse or the gentlest cleanser, ceramide cream on damp skin, mineral or comfortable facial SPF. Night: one cleanse, same cream, optional thin ointment on cracks.",
          `Gentle cleanse: Vanicream Gentle Facial Cleanser ([shop on Amazon](${VANICREAM})) or CeraVe Hydrating Facial Cleanser ([shop on Amazon](${CERAVE_HYDRATING})).`,
          `Barrier creams: CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})) or La Roche-Posay Toleriane Double Repair ([shop on Amazon](${LRP_TOLERIANE})).`,
          `Optional damp-skin hydration once stinging eases: The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([shop on Amazon](${TO_HA})), then cream. Squalane can seal dry patches ([shop on Amazon](${TO_SQUALANE})).`,
          `SPF that is less likely to burn for many reactive faces: CeraVe Hydrating Mineral Sunscreen SPF 30 ([shop on Amazon](${CERAVE_MINERAL})) or EltaMD UV Clear if you already tolerate it ([shop on Amazon](${ELTAMD}); [search Dermstore](${ELTAMD_DERM})).`,
        ],
      },
      {
        heading: "Cold-weather habits that slow repair",
        paragraphs: [
          "Hot showers, foaming cleansers that squeak, and stacking three new “soothing” serums.",
          "Skipping cream under SPF because sunscreen feels rich — heaters still pull water overnight.",
          "Wool scarves rubbing freshly moisturized cheeks. Friction looks like flaking even when the cream is fine.",
          "Use the [ingredient checker](/tools/ingredient-checker) before you restart retinol-plus-acid pairs, and the [pore-clogging checker](/tools/pore-clogging-checker) before rich balms if you are congestion-prone.",
        ],
      },
      {
        heading: "When to return actives",
        paragraphs: [
          "Wait until cream alone feels soothing for at least several days. Then add one familiar product, not a new haul.",
          "Keep frequency low in deep winter. Buffer retinoids with moisturizer. Acids can wait if flaking is still spreading.",
          "If nothing improves after about a month of basics, or cracking bleeds / rash spreads, see a clinician — home routines are not eczema or infection care.",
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
        title: "The Calm Reset",
        blurb: "A short gentle routine while the barrier rebuilds in cold weather.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Richer clean-leaning moisture for dry, stressed winter skin.",
      },
    ],
    relatedGuides: [
      {
        slug: "skincare-for-dry-heated-apartments",
        label: "Skincare for dry heated apartments",
      },
      {
        slug: "scarf-and-mask-irritation",
        label: "Scarf and mask irritation",
      },
      {
        slug: "how-to-heal-chapped-lips-in-winter",
        label: "How to heal chapped lips in winter",
      },
      {
        slug: "cracked-dry-hands-in-winter",
        label: "Cracked dry hands in winter",
      },
      {
        slug: "flaky-skin-around-the-nose",
        label: "Flaky skin around the nose",
      },
      {
        slug: "windburn-and-red-cheeks",
        label: "Windburn and red cheeks",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare routine for dry skin",
      },
      {
        slug: "skin-barrier-repair-routine",
        label: "Skin barrier repair routine",
      },
      {
        slug: "new-year-skincare-reset",
        label: "New year skincare reset",
      },
      {
        slug: "post-holiday-skin-recovery",
        label: "Post-holiday skin recovery",
      },
      {
        slug: "best-ceramide-moisturizer-for-sensitive-skin",
        label: "Best ceramide moisturizer for sensitive skin",
      },
      {
        slug: "how-to-use-hyaluronic-acid-on-dry-skin",
        label: "How to use hyaluronic acid on dry skin",
      },
    ],
    faqs: [
      {
        question: "Is this the same as the winter dry-skin guide?",
        answer:
          "No. That guide covers colder textures for thirsty dry skin. This one is for a damaged, stinging barrier in winter weather.",
      },
      {
        question: "Should I slug every night?",
        answer:
          "Only on the driest cracked patches if cream alone is not enough. Heavy occlusion can bother acne-prone zones — keep it targeted.",
      },
      {
        question: "Can I use Hydro Boost during barrier repair?",
        answer:
          "A light gel can help some people, but many winter barriers want a ceramide cream seal. Hydro Boost Water Gel ([shop on Amazon](" +
          HYDRO_BOOST +
          ")) is a texture option once stinging eases — not a cure.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent rash, pain, or bleeding cracks need a clinician.",
      },
    ],
  },
];
