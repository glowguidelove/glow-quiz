import type { Guide, GuideShopProduct } from "@/data/guides";
import {
  amazonUrl,
  cjPaulasChoiceUrl,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_NMF = amazonUrl("B07N74F8NP");
const TO_AZELAIC = amazonUrl("B06WD5J8KY");
const CERAVE_FOAMING = amazonUrl("B00NQ3463K");
const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_PM = amazonUrl("B00365DABC");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const CETAPHIL = amazonUrl("B0014CQ90I");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const HYDRO_BOOST = amazonUrl("B00NR1YQHM");
const ELTAMD = amazonUrl("B002MSN3QQ");
const ELTAMD_PHYSICAL = amazonUrl("B00C8FVZZY");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const ORDINARY_RETINOL = amazonUrl("B077DWJ4H5");
const CERAVE_VIT_C = amazonUrl("B07PNCCLD2");
const BAKUCHIOL = amazonUrl("B09XN69W4M");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);

const DISCLOSURE =
  "Affiliate disclosure: product links on this page may earn us a commission through Amazon Associates (tag glowguidelove-20), Paula's Choice (CJ), and Supergoop (Rakuten). The price you pay stays the same. This is general skincare information — not a diagnosis or treatment plan.";

function pick(
  category: string,
  brand: string,
  name: string,
  reason: string,
  affiliateUrl: string,
): GuideShopProduct {
  return { category, brand, name, reason, affiliateUrl };
}

/** Audience-focused routine guides (men, teens, 40s, 50s, pregnancy, men beginners). */
export const audienceGuides: Guide[] = [
  {
    slug: "skincare-routine-for-men",
    title: "Skincare routine for men",
    description:
      "A short AM/PM skincare routine for men: cleanser, optional serum, moisturizer, and facial SPF — with drugstore picks and no ten-step lecture.",
    eyebrow: "Audience",
    intro:
      "Most men do better with four steps max: cleanse, one optional treatment, moisturize, and sunscreen. Skip fragrance kits and long “glass skin” lists. Take the [quiz](/quiz) if you want a matched product list. Gift overlap: [skincare gifts for him](/guides/skincare-gifts-for-him).",
    quickPicks: [
      pick("Cleanser", "CeraVe", "Foaming Facial Cleanser", "No-story wash for oily or combo faces.", CERAVE_FOAMING),
      pick("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Optional oil and pore look step.", TO_NIACINAMIDE),
      pick("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Light cream so moisture is not skipped.", CERAVE_PM),
      pick("SPF", "EltaMD", "UV Clear SPF 46", "Facial SPF that does not feel like beach lotion.", ELTAMD),
    ],
    sections: [
      {
        heading: "Morning (AM)",
        paragraphs: [
          `Cleanse if you are shiny or wore product overnight — CeraVe Foaming Facial Cleanser ([shop on Amazon](${CERAVE_FOAMING})) or rinse with water if you are dry.`,
          `Optional: The Ordinary Niacinamide 10% + Zinc 1% for oil and the look of pores ([shop on Amazon](${TO_NIACINAMIDE})).`,
          `Moisturize with CeraVe PM ([shop on Amazon](${CERAVE_PM})) or CeraVe Moisturizing Cream if cheeks feel tight ([shop on Amazon](${CERAVE_CREAM})).`,
          `Finish with facial SPF every morning you go outside — EltaMD UV Clear ([shop on Amazon](${ELTAMD})) or Supergoop Unseen if you want a clear finish ([shop on Supergoop](${UNSEEN})).`,
        ],
      },
      {
        heading: "Night (PM)",
        paragraphs: [
          "Cleanse once to remove sunscreen, sweat, and the day.",
          "Optional treatment nights only: a leave-on BHA a few times a week if clogged pores are the issue — see [best BHA for beginners](/guides/best-bha-exfoliant-for-beginners). Do not stack BHA with a new retinoid on night one.",
          "Moisturize again. Boring cream beats skipping.",
        ],
      },
      {
        heading: "What to skip",
        paragraphs: [
          "Apricot scrubs, ten serums, and “beard oil” mystery blends until you check ingredients in the [pore-clogging checker](/tools/pore-clogging-checker).",
          "If shaving irritates you, keep the routine short and fragrance-light — see [sensitive skin routine](/guides/sensitive-skin-routine).",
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
        blurb: "Fewest bottles when he wants a starter set.",
      },
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "When oil and breakouts are the real request.",
      },
    ],
    relatedGuides: [
      {
        slug: "simple-skincare-routine-for-men-beginners",
        label: "Simple skincare routine for men beginners",
      },
      { slug: "skincare-gifts-for-him", label: "Skincare gifts for him" },
      { slug: "oily-skin-routine", label: "Oily skin routine" },
      { slug: "minimalist-3-step-skincare-routine", label: "Minimalist 3-step routine" },
      { slug: "best-the-ordinary-products-for-beginners", label: "Best The Ordinary for beginners" },
      { slug: "skincare-routine-under-50", label: "Skincare routine under $50" },
      { slug: "ingrown-hairs-and-razor-bumps", label: "Ingrown hairs and razor bumps" },
      { slug: "best-drugstore-brands-for-sensitive-skin", label: "Best drugstore brands for sensitive skin" },
      { slug: "is-neutrogena-hydro-boost-worth-it", label: "Is Hydro Boost worth it?" },
    ],
    faqs: [
      {
        question: "Do men need a different moisturizer?",
        answer:
          "Not usually. Pick texture for oily vs dry skin. Marketing “for men” is optional.",
      },
      {
        question: "Is sunscreen really required?",
        answer:
          "If you go outside, yes. Facial SPF is one of the highest-impact steps for long-term skin appearance.",
      },
      {
        question: "Can I stop at three steps?",
        answer:
          "Yes: cleanse, moisturize, SPF. Add a serum only for a named problem.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent rashes, cystic acne, or shaving wounds that will not heal need a clinician.",
      },
    ],
  },
  {
    slug: "simple-skincare-routine-for-men-beginners",
    title: "Simple skincare routine for men beginners",
    description:
      "Absolute beginner skincare for men: three drugstore steps, how to add one serum later, and what not to buy first.",
    eyebrow: "Audience",
    intro:
      "If you have never kept a routine, start with three products only. This beginner page is shorter than the full [skincare routine for men](/guides/skincare-routine-for-men) guide. Take the [quiz](/quiz) when you want a matched list.",
    quickPicks: [
      pick("Cleanser", "Cetaphil", "Gentle Skin Cleanser", "Classic non-foaming beginner wash.", CETAPHIL),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "No-drama daily cream.", TO_NMF),
      pick("SPF", "CeraVe", "Hydrating Mineral SPF 30", "Accessible facial mineral SPF start.", CERAVE_MINERAL),
      pick("Later serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Add only after the basics stick.", TO_NIACINAMIDE),
    ],
    sections: [
      {
        heading: "Morning (AM)",
        paragraphs: [
          `Rinse or use Cetaphil Gentle Skin Cleanser ([shop on Amazon](${CETAPHIL})).`,
          `Moisturize with The Ordinary NMF ([shop on Amazon](${TO_NMF})) or CeraVe PM if you want a lotion ([shop on Amazon](${CERAVE_PM})).`,
          `SPF last — CeraVe Hydrating Mineral SPF 30 ([shop on Amazon](${CERAVE_MINERAL})) is a simple start.`,
        ],
      },
      {
        heading: "Night (PM)",
        paragraphs: [
          "Cleanse once. Moisturize. Stop.",
          "Week four or later: add niacinamide if shine or pores bother you — not on day one.",
          "Do not start retinol and a strong acid in your first month.",
        ],
      },
      {
        heading: "First-month rules",
        paragraphs: [
          "Buy refills of what you finish before you buy a fourth bottle.",
          "Patch-test new leave-ons — see [how to patch test](/guides/how-to-patch-test-skincare).",
          "Order matters less than consistency — still follow [skincare routine order](/guides/skincare-routine-order) when you add a serum.",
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
        blurb: "Budget starter set for true beginners.",
      },
      {
        id: "normal-maintenance-any",
        title: "The Everyday Glow",
        blurb: "Simple daily routine when skin is mostly calm.",
      },
    ],
    relatedGuides: [
      { slug: "skincare-routine-for-men", label: "Skincare routine for men" },
      { slug: "drugstore-skincare-routine", label: "Skincare routine under $50" },
      { slug: "how-to-patch-test-skincare", label: "How to patch test skincare" },
      { slug: "skincare-routine-order", label: "What order to apply skincare" },
      { slug: "skincare-routine-under-25", label: "Skincare routine under $25" },
      { slug: "best-the-ordinary-products-for-beginners", label: "Best The Ordinary for beginners" },
      { slug: "best-inkey-list-products-for-beginners", label: "Best Inkey List for beginners" },
    ],
    faqs: [
      {
        question: "How long until I add a serum?",
        answer:
          "After two to four weeks of cleanse + moisturize + SPF without irritation. One serum at a time.",
      },
      {
        question: "Foaming or cream cleanser?",
        answer:
          "Cream or gentle non-foam if your face feels tight. Foam is fine for oily skin that likes it.",
      },
      {
        question: "Do I need toner?",
        answer:
          "No. See [do you need toner](/guides/do-you-need-toner) — beginners can skip.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Painful breakouts or rashes need a clinician.",
      },
    ],
  },
  {
    slug: "teen-skincare-routine",
    title: "Teen skincare routine",
    description:
      "Gentle, budget-friendly teen skincare: short AM/PM steps, mild acne-aware options, and what to avoid buying first.",
    eyebrow: "Audience",
    intro:
      "Teen skin usually needs a short, gentle routine — not a ten-step shelf. Focus on cleanse, moisturize, SPF, and one mild treatment if breakouts show up. Take the [quiz](/quiz) for a matched list. This is not a medical acne protocol.",
    quickPicks: [
      pick("Cleanser", "CeraVe", "Foaming Facial Cleanser", "Gentle foam for oily teen mornings.", CERAVE_FOAMING),
      pick("Treatment", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Budget oil-look support — start slow.", TO_NIACINAMIDE),
      pick("Moisturizer", "Neutrogena", "Hydro Boost Water Gel", "Light gel moisture teens keep using.", HYDRO_BOOST),
      pick("SPF", "EltaMD", "UV Clear SPF 46", "Wearable facial SPF for school days.", ELTAMD),
    ],
    sections: [
      {
        heading: "Morning (AM)",
        paragraphs: [
          `Cleanse with CeraVe Foaming ([shop on Amazon](${CERAVE_FOAMING})) or Hydrating cleanser if skin feels tight ([shop on Amazon](${CERAVE_HYDRATING})).`,
          `Optional: niacinamide for oil look ([shop on Amazon](${TO_NIACINAMIDE})).`,
          `Moisturize — Hydro Boost gel ([shop on Amazon](${HYDRO_BOOST})) or CeraVe PM ([shop on Amazon](${CERAVE_PM})).`,
          `SPF every school day outdoors — EltaMD UV Clear ([shop on Amazon](${ELTAMD})).`,
        ],
      },
      {
        heading: "Night (PM)",
        paragraphs: [
          "Cleanse once. Moisturize.",
          `If clogged pores are the main issue, a leave-on BHA a few nights a week can help — Paula's Choice 2% BHA ([shop Paula's Choice](${PC_BHA})) — only with slow starts and moisturizer. See [acne skincare routine](/guides/acne-skincare-routine).`,
          "Do not scrub daily. Do not stack benzoyl peroxide, BHA, and retinol in the same week as a beginner.",
        ],
      },
      {
        heading: "Teen-specific guardrails",
        paragraphs: [
          "Keep it budget-friendly: finish bottles before buying viral kits.",
          "Parents: patch-test and read labels together. Painful cysts or scarring acne need a clinician, not another serum.",
          "Pore strips and harsh scrubs are entertainment, not a plan — see [purging vs breakout](/guides/purging-vs-breakout) if a new acid brings bumps.",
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
        blurb: "Oil- and breakout-aware teen-adjacent path.",
      },
      {
        id: "oily-acne-clean-budget",
        title: "The Gentle Clarifier",
        blurb: "Gentler breakout path if strong formulas sting.",
      },
    ],
    relatedGuides: [
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      { slug: "best-cleanser-for-oily-acne-prone-skin", label: "Best cleanser for oily acne-prone skin" },
      { slug: "drugstore-skincare-routine", label: "Drugstore routine under $50" },
      { slug: "how-to-patch-test-skincare", label: "How to patch test" },
      { slug: "best-the-ordinary-products-for-acne", label: "Best The Ordinary for acne" },
      { slug: "skincare-routine-under-25", label: "Skincare routine under $25" },
      { slug: "body-and-back-acne-routine", label: "Body and back acne routine" },
      { slug: "best-cosrx-products-for-acne", label: "Best COSRX for acne" },
    ],
    faqs: [
      {
        question: "How many products does a teen need?",
        answer:
          "Three to four: cleanser, moisturizer, SPF, and optionally one treatment. More bottles rarely help faster.",
      },
      {
        question: "Is retinol OK for teens?",
        answer:
          "Many teens do fine without it. If acne is significant, ask a clinician before strong retinoids — this guide stays OTC and gentle.",
      },
      {
        question: "What about drugstore only?",
        answer:
          "Yes. CeraVe, Neutrogena, and The Ordinary cover most beginner needs.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Scarring, painful cysts, or sudden severe acne need a dermatologist.",
      },
    ],
  },
  {
    slug: "skincare-routine-in-your-40s",
    title: "Skincare routine in your 40s",
    description:
      "A realistic 40s skincare routine: sunscreen, moisturizer, optional vitamin C, and a slow retinoid — without a ten-serum shelf.",
    eyebrow: "Audience",
    intro:
      "In your 40s the highest-impact habits are still sunscreen every morning and a moisturizer you tolerate — then a retinoid at a pace your barrier can keep. Take the [quiz](/quiz). Beginner retinoid shortlist: [best retinol for beginners over 40](/guides/best-retinol-for-beginners-over-40).",
    quickPicks: [
      pick("Cleanser", "CeraVe", "Hydrating Facial Cleanser", "Non-stripping cleanse before actives.", CERAVE_HYDRATING),
      pick("Serum", "CeraVe", "Skin Brightening Vitamin C Serum", "Optional morning antioxidant step.", CERAVE_VIT_C),
      pick("Treatment", "The Ordinary", "Retinol 0.2% in Squalane", "Low-strength night start.", ORDINARY_RETINOL),
      pick("Moisturizer", "CeraVe", "Moisturizing Cream", "Seal on retinoid nights.", CERAVE_CREAM),
      pick("SPF", "EltaMD", "UV Clear SPF 46", "Daily facial SPF — non-negotiable.", ELTAMD),
    ],
    sections: [
      {
        heading: "Morning (AM)",
        paragraphs: [
          `Cleanse or rinse — CeraVe Hydrating Cleanser ([shop on Amazon](${CERAVE_HYDRATING})).`,
          `Optional: vitamin C serum such as CeraVe Skin Brightening Vitamin C ([shop on Amazon](${CERAVE_VIT_C})).`,
          `Moisturize — CeraVe cream or lotion based on dryness ([shop cream](${CERAVE_CREAM}); [shop PM](${CERAVE_PM})).`,
          `SPF last every day — EltaMD UV Clear ([shop on Amazon](${ELTAMD})).`,
        ],
      },
      {
        heading: "Night (PM)",
        paragraphs: [
          "Cleanse once.",
          `Retinoid nights (start twice a week): The Ordinary Retinol 0.2% in Squalane ([shop on Amazon](${ORDINARY_RETINOL})), then moisturizer. See [how to start a retinol routine](/guides/retinol-routine-for-beginners).`,
          `If retinol is too sharp, bakuchiol is a slower alternative ([shop on Amazon](${BAKUCHIOL})) — compare [retinol vs bakuchiol](/guides/retinol-vs-bakuchiol).`,
          "Recovery nights: cleanse + moisturize only.",
        ],
      },
      {
        heading: "40s priorities",
        paragraphs: [
          "SPF beats another eye cream you will not finish.",
          "Barrier first: if you peel, pause acids and read [skin barrier repair](/guides/skin-barrier-repair-routine).",
          "For a broader anti-aging map, see [anti-aging skincare routine](/guides/anti-aging-skincare-routine).",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
    ],
    routines: [
      {
        id: "dry-aging-clinical-premium",
        title: "The Age-Defying Ritual",
        blurb: "Clinical-leaning path when dryness and lines are both goals.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Gentler dry aging path with a retinol alternative option.",
      },
    ],
    relatedGuides: [
      { slug: "best-retinol-for-beginners-over-40", label: "Best retinol for beginners over 40" },
      { slug: "anti-aging-skincare-routine", label: "Anti-aging skincare routine" },
      { slug: "retinol-routine-for-beginners", label: "How to start a retinol routine" },
      { slug: "skincare-routine-in-your-50s", label: "Skincare routine in your 50s" },
      { slug: "best-cerave-products-for-dry-skin", label: "Best CeraVe for dry skin" },
      { slug: "best-the-ordinary-products-for-hyperpigmentation", label: "Best The Ordinary for hyperpigmentation" },
      { slug: "how-to-get-rid-of-milia", label: "How to get rid of milia" },
      { slug: "skincare-for-dry-heated-apartments", label: "Skincare for dry heated apartments" },
      { slug: "is-supergoop-unseen-sunscreen-worth-it", label: "Is Supergoop Unseen worth it?" },
    ],
    faqs: [
      {
        question: "Do I need peels in my 40s?",
        answer:
          "Not to start. Daily SPF and a slow retinoid matter more than aggressive peels at home.",
      },
      {
        question: "Can I use retinol every night immediately?",
        answer:
          "Usually no. Twice a week with moisturizer is a safer first month.",
      },
      {
        question: "Eye cream required?",
        answer:
          "Optional. A little face cream around the orbital bone is enough for many people if it does not migrate into the eye.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Prescription retinoids and medical concerns belong with a clinician.",
      },
    ],
  },
  {
    slug: "skincare-routine-in-your-50s",
    title: "Skincare routine in your 50s",
    description:
      "A practical 50s skincare routine: richer moisture, daily SPF, gentle cleanse, and cautious retinoid or bakuchiol pacing.",
    eyebrow: "Audience",
    intro:
      "In your 50s, comfort and SPF usually beat a crowded shelf. Lean richer moisturizers, a gentle cleanse, and a retinoid only as fast as your barrier allows. Take the [quiz](/quiz). Related: [skincare routine in your 40s](/guides/skincare-routine-in-your-40s) and [winter dry skin](/guides/winter-skincare-routine-for-dry-skin).",
    quickPicks: [
      pick("Cleanser", "CeraVe", "Hydrating Facial Cleanser", "Milky wash — no squeaky strip.", CERAVE_HYDRATING),
      pick("Hydration", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Damp-skin layer under cream.", TO_HA),
      pick("Treatment", "Herbivore", "Bakuchiol Retinol Alternative Serum", "Gentler overnight option when retinol stings.", BAKUCHIOL),
      pick("Moisturizer", "CeraVe", "Moisturizing Cream", "Ceramide seal for mature dryness.", CERAVE_CREAM),
      pick("SPF", "CeraVe", "Hydrating Mineral SPF 30", "Mineral-friendly facial SPF start.", CERAVE_MINERAL),
    ],
    sections: [
      {
        heading: "Morning (AM)",
        paragraphs: [
          `Gentle cleanse or water rinse — CeraVe Hydrating ([shop on Amazon](${CERAVE_HYDRATING})).`,
          `Optional HA on damp skin ([shop on Amazon](${TO_HA})), then CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})).`,
          `SPF every morning — mineral options such as CeraVe Hydrating Mineral SPF 30 ([shop on Amazon](${CERAVE_MINERAL})) or EltaMD if you prefer a fluid ([shop on Amazon](${ELTAMD})).`,
        ],
      },
      {
        heading: "Night (PM)",
        paragraphs: [
          "Cleanse once. Moisturize generously.",
          `Retinoid or bakuchiol only on scheduled nights — bakuchiol ([shop on Amazon](${BAKUCHIOL})) if classic retinol peels you. Buffer with cream. See [retinol vs bakuchiol](/guides/retinol-vs-bakuchiol).`,
          "If skin feels depleted, pause actives and follow [skin barrier repair](/guides/skin-barrier-repair-routine).",
        ],
      },
      {
        heading: "50s priorities",
        paragraphs: [
          "Richer cream is not “giving up” — dry mature skin often needs it.",
          "SPF still matters on cloudy days and short errands.",
          "Hormone-related changes vary; this guide stays cosmetic and general.",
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
        blurb: "Gentler dry aging path with richer cream.",
      },
      {
        id: "dry-aging-clinical-premium",
        title: "The Age-Defying Ritual",
        blurb: "When you want stronger clinical actives with moisture support.",
      },
    ],
    relatedGuides: [
      { slug: "skincare-routine-in-your-40s", label: "Skincare routine in your 40s" },
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
      { slug: "winter-skincare-routine-for-dry-skin", label: "Winter skincare for dry skin" },
      { slug: "best-retinol-for-beginners-over-40", label: "Best retinol for beginners over 40" },
      { slug: "best-cerave-products-for-dry-skin", label: "Best CeraVe for dry skin" },
      { slug: "best-la-roche-posay-products-for-sensitive-skin", label: "Best La Roche-Posay for sensitive skin" },
      { slug: "rough-elbows-and-knees", label: "Rough elbows and knees" },
      { slug: "is-cerave-moisturizing-cream-worth-it", label: "Is CeraVe cream worth it?" },
    ],
    faqs: [
      {
        question: "Should I stop retinol in my 50s?",
        answer:
          "Not automatically. Many people continue at a gentle pace. If you peel or sting, slow down or discuss options with a clinician.",
      },
      {
        question: "Is mineral SPF better now?",
        answer:
          "It is a reasonable default if chemical filters sting. Wearability matters more than brand hype — pick one you will use.",
      },
      {
        question: "Do I need ten serums?",
        answer:
          "No. Hydration, moisturizer, SPF, and one overnight active cover most cosmetic goals.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Hormone therapy, prescription retinoids, and medical skin disease need a clinician.",
      },
    ],
  },
  {
    slug: "pregnancy-safe-skincare-routine",
    title: "Pregnancy-safe skincare routine",
    description:
      "A cautious pregnancy skincare outline: gentle cleanse, moisturizer, mineral-leaning SPF, and ingredients commonly avoided — always check with your doctor or midwife.",
    eyebrow: "Audience",
    intro:
      "Pregnancy changes what many clinicians suggest avoiding in leave-on products. This page stays general: short routine, fragrance-light basics, and a list of ingredients commonly avoided — not a prescription and not clearance to use any product. Check with your doctor or midwife before actives. Take the [quiz](/quiz) for non-pregnancy matched ideas after you have clinical guidance.",
    quickPicks: [
      pick("Cleanser", "Vanicream", "Gentle Facial Cleanser", "Fragrance-free gentle wash.", VANICREAM),
      pick("Moisturizer", "CeraVe", "Moisturizing Cream", "Plain ceramide cream many people keep.", CERAVE_CREAM),
      pick("Alt lotion", "La Roche-Posay", "Toleriane Double Repair", "Barrier lotion option.", LRP_TOLERIANE),
      pick("SPF", "EltaMD", "UV Physical SPF 41", "Mineral-forward facial SPF direction.", ELTAMD_PHYSICAL),
      pick("Optional", "The Ordinary", "Azelaic Acid 10%", "Only if your clinician is OK with it — start slow.", TO_AZELAIC),
    ],
    sections: [
      {
        heading: "Morning (AM)",
        paragraphs: [
          `Gentle cleanse — Vanicream ([shop on Amazon](${VANICREAM})) or CeraVe Hydrating ([shop on Amazon](${CERAVE_HYDRATING})).`,
          `Moisturize — CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})) or Toleriane Double Repair ([shop on Amazon](${LRP_TOLERIANE})).`,
          `SPF — many people prefer mineral-leaning facial SPF in pregnancy; EltaMD UV Physical is one direction ([shop on Amazon](${ELTAMD_PHYSICAL})). Confirm any SPF with your clinician if you have questions.`,
        ],
      },
      {
        heading: "Night (PM)",
        paragraphs: [
          "Cleanse once. Moisturize. Keep the routine boring while hormones shift.",
          "Do not start a new retinoid while pregnant unless your clinician explicitly directs prescription care — over-the-counter retinol is commonly avoided.",
          "Optional leave-ons such as azelaic acid are sometimes discussed in pregnancy care — only with your doctor or midwife’s OK ([shop on Amazon](${TO_AZELAIC}) only after that conversation).",
        ],
      },
      {
        heading: "Ingredients commonly avoided (ask your clinician)",
        paragraphs: [
          "Lists vary by country and clinician. Ingredients commonly flagged for leave-on avoidance discussions include retinoids (retinol, tretinoin, adapalene), high-dose salicylic peels, and certain strong essential-oil blends. This is not an exhaustive medical list.",
          "When in doubt, stick to fragrance-light cleanser, moisturizer, and SPF until you get personalized advice.",
          "Related calm routines: [sensitive skin routine](/guides/sensitive-skin-routine) and [fragrance-free sensitive routine](/guides/fragrance-free-skincare-routine-for-sensitive-skin).",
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
        blurb: "Short gentle routine shape while you keep actives minimal.",
      },
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Simple budget basics focused on cleanse, moisturize, SPF.",
      },
    ],
    relatedGuides: [
      { slug: "sensitive-skin-routine", label: "Sensitive skin routine" },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free sensitive routine",
      },
      { slug: "mineral-vs-chemical-sunscreen-for-sensitive-skin", label: "Mineral vs chemical sunscreen" },
      { slug: "skin-barrier-repair-routine", label: "Skin barrier repair routine" },
      { slug: "best-drugstore-brands-for-sensitive-skin", label: "Best drugstore brands for sensitive skin" },
      { slug: "best-la-roche-posay-products-for-sensitive-skin", label: "Best La Roche-Posay for sensitive skin" },
      { slug: "perioral-dermatitis-routine", label: "Perioral dermatitis routine" },
      { slug: "skincare-routine-under-50", label: "Skincare routine under $50" },
    ],
    faqs: [
      {
        question: "Can I use retinol while pregnant?",
        answer:
          "Over-the-counter retinoids are commonly avoided in pregnancy discussions. Ask your doctor or midwife before using any retinoid — we do not clear products medically.",
      },
      {
        question: "Is niacinamide OK?",
        answer:
          "Many people continue gentle niacinamide, but confirm with your clinician if you are unsure — especially with new products.",
      },
      {
        question: "What is the safest routine shape?",
        answer:
          "Fragrance-light cleanser, moisturizer, and SPF, then add nothing without clinical guidance.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Pregnancy skincare decisions belong with your doctor or midwife. This page is general information only.",
      },
    ],
  },
];
