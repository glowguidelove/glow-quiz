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

/** Audience-focused routine guides (men, teens, 40s, 50s, pregnancy). */
export const audienceGuides: Guide[] = [
  {
    slug: "skincare-routine-for-men",
    title: "Simple Skincare Routine for Men",
    description:
      "A simple skincare routine for men: cleanser, moisturizer, and facial SPF first — plus an easy AM/PM schedule, shaving tips, and optional actives later.",
    eyebrow: "Audience",
    intro:
      "A simple skincare routine for men is three bottles most of the time: cleanser, moisturizer, and facial sunscreen. Add one optional treatment only for a named problem such as oil, clogged pores, or leftover marks. You do not need a gendered “for him” kit, a fragrance cloud, or a glass-skin checklist. Stay on the trio for two to four weeks before any serum. Take the [quiz](/quiz) for a matched list by skin type. Gift overlap: [skincare gifts for him](/guides/skincare-gifts-for-him). Breakouts as the real request? See the full [acne skincare routine](/guides/acne-skincare-routine).",
    quickPicks: [
      pick("Cleanser", "CeraVe", "Foaming Facial Cleanser", "No-story wash for oily or combo faces.", CERAVE_FOAMING),
      pick("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Optional oil and pore-look step.", TO_NIACINAMIDE),
      pick("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Light cream so moisture is not skipped.", CERAVE_PM),
      pick("SPF", "EltaMD", "UV Clear SPF 46", "Facial SPF that does not feel like beach lotion.", ELTAMD),
    ],
    sections: [
      {
        heading: "Beginner path: three products first",
        paragraphs: [
          "If you have never kept a routine, ignore serums for the first two to four weeks. Buy a cleanser that matches how oily you feel, a moisturizer you will actually use, and a facial sunscreen for mornings you leave the house. That trio covers sweat, dryness after shaving, and the UV that ages skin whether or not you care about “anti-aging” marketing. Consistency beats owning a fourth bottle you abandon.",
          `Dry or tight after washing? Prefer a gentle non-foaming option such as CeraVe Hydrating Facial Cleanser ([shop on Amazon](${CERAVE_HYDRATING})) or Cetaphil Gentle Skin Cleanser ([shop on Amazon](${CETAPHIL})). Oily through the T-zone? CeraVe Foaming Facial Cleanser is a straightforward default ([shop on Amazon](${CERAVE_FOAMING})). Moisturizer is not optional “girly cream” — skip it and shaving irritation plus flaky patches usually get worse. CeraVe PM stays light ([shop on Amazon](${CERAVE_PM})); CeraVe Moisturizing Cream is thicker for winter or dry cheeks ([shop on Amazon](${CERAVE_CREAM})).`,
          "Patch-test any new leave-on before full-face use — see [how to patch test](/guides/how-to-patch-test-skincare). Toner is optional; most beginners can skip it ([do you need toner](/guides/do-you-need-toner)). A minimalist frame that matches this advice: [minimalist 3-step skincare routine](/guides/minimalist-3-step-skincare-routine).",
        ],
      },
      {
        heading: "AM / PM at a glance",
        paragraphs: [
          "Use the table as a weekday template. Morning sunscreen is the step with the highest long-term payoff. At night, one cleanse removes the day’s sunscreen, sweat, and city grit. Treatments are optional and should wait until the basic trio feels boring and easy.",
        ],
        table: {
          caption:
            "Sample men’s schedule. Beginners stay on cleanser + moisturizer + SPF until week three or four before adding a serum or BHA.",
          headers: ["Step", "Morning", "Night", "Beginner notes"],
          rows: [
            [
              "Cleanse",
              "Foam if oily; water rinse OK if dry and you cleansed well last night",
              "Full cleanse once",
              "Do not scrub until the face squeaks",
            ],
            [
              "Optional treatment",
              "Niacinamide if oil/pores bother you",
              "BHA a few nights a week only after basics stick",
              "Skip entirely for the first weeks",
            ],
            [
              "Moisturizer",
              "Light lotion or cream",
              "Same product or a richer cream",
              "Never skip after shaving days",
            ],
            [
              "SPF",
              "Facial SPF 30+ every outdoor morning",
              "—",
              "Non-negotiable if you commute or train outside",
            ],
          ],
        },
      },
      {
        heading: "Morning details",
        paragraphs: [
          `Cleanse if you are shiny, wore product overnight, or sweat in your sleep — CeraVe Foaming Facial Cleanser ([shop on Amazon](${CERAVE_FOAMING})) — or rinse with water when skin runs dry. Optional after that: The Ordinary Niacinamide 10% + Zinc 1% for oil and the appearance of pores ([shop on Amazon](${TO_NIACINAMIDE})). Moisturize with CeraVe PM ([shop on Amazon](${CERAVE_PM})) or the thicker cream if cheeks feel tight ([shop on Amazon](${CERAVE_CREAM})).`,
          `Finish with facial SPF every morning you go outside. EltaMD UV Clear is a fluid many people wear under the day ([shop on Amazon](${ELTAMD})). Prefer a clear, grippy finish? Supergoop Unseen SPF 50 is another direction ([shop on Supergoop](${UNSEEN})). Body beach lotion often pills under shirts and feels heavy on the face — facial formulas exist for a reason.`,
        ],
      },
      {
        heading: "Night details and optional actives",
        paragraphs: [
          `Cleanse once. Moisturize again. Boring cream beats skipping. If clogged pores or blackheads are the named problem — not a vague wish for “better skin” — a leave-on BHA a few nights a week can help after the beginner window. Paula's Choice 2% BHA Liquid is a classic paced option ([shop Paula's Choice](${PC_BHA})); start slow and keep moisturizer in the routine. See [best BHA for beginners](/guides/best-bha-exfoliant-for-beginners). Do not stack BHA with a brand-new retinoid on night one.`,
          "Shaving lives next to skincare, not outside it. Shave on clean skin, use a lubricant you tolerate, and moisturize after. Persistent razor bumps and ingrowns deserve a focused plan: [ingrown hairs and razor bumps](/guides/ingrown-hairs-and-razor-bumps). If fragrance or aftershaves sting, keep the face routine short and fragrance-light — [sensitive skin routine](/guides/sensitive-skin-routine).",
        ],
      },
      {
        heading: "What to skip (and why routines fail)",
        paragraphs: [
          "Apricot scrubs, charcoal peel-off masks as a daily habit, and mystery “beard oil” blends you have not checked for pore-clogging ingredients waste money and often irritate. Run questionable leave-ons through the [pore-clogging checker](/tools/pore-clogging-checker). Ten-serum kits fail because irritation looks like “purging” and people quit — or because nobody remembers seven steps before coffee.",
          "Marketing that says “for men” rarely changes the chemistry you need. Pick texture for oily versus dry skin. If breakouts are the real request, lean on an oily/acne-aware path rather than a cologne-scented gift set — see [oily skin routine](/guides/oily-skin-routine) and the full [acne skincare routine](/guides/acne-skincare-routine). Budget shortlists without the lecture: [skincare routine under $50](/guides/skincare-routine-under-50) and [best The Ordinary for beginners](/guides/best-the-ordinary-products-for-beginners).",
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
      { slug: "skincare-gifts-for-him", label: "Skincare gifts for him" },
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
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
        question: "What is a simple skincare routine for men?",
        answer:
          "Cleanser, moisturizer, and facial SPF. Use that trio every day for two to four weeks before adding niacinamide, BHA, or anything else. Optional treatments only for a named problem such as oil or clogged pores.",
      },
      {
        question: "I am a complete beginner — what do I buy first?",
        answer:
          "Cleanser, moisturizer, and facial SPF only. Use that trio for two to four weeks before adding niacinamide, BHA, or anything else. GlowGuide’s beginner path on this page is the merge destination for simple men’s starter routines.",
      },
      {
        question: "Do men need a different moisturizer?",
        answer:
          "Not usually. Choose lotion versus cream by how dry or oily you feel. Labels that say “for men” are optional marketing, not a separate biology.",
      },
      {
        question: "Is sunscreen really required?",
        answer:
          "If you go outside, yes. Facial SPF is one of the highest-impact habits for long-term texture and uneven tone — including for people who never wear makeup.",
      },
      {
        question: "Can I stop at three steps forever?",
        answer:
          "Yes. Cleanse, moisturize, SPF is a complete cosmetic routine. Add a serum only for a named problem such as clogged pores or leftover marks.",
      },
      {
        question: "How do I handle shaving irritation?",
        answer:
          "Keep fragrance light, moisturize after every shave, and avoid stacking acids the same night you try a new blade or aftershave. Persistent bumps need a clinician if they scar or stay infected.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. GlowGuide publishes general shopping and routine education. Persistent rashes, cystic acne, or shaving wounds that will not heal need a clinician.",
      },
    ],
  },
  {
    slug: "teen-skincare-routine",
    title: "Teen skincare routine",
    description:
      "A teen-friendly skincare plan: short school-day steps, budget picks, mild acne-aware options, ingredient allow/avoid guidance, and what not to buy first.",
    eyebrow: "Audience",
    intro:
      "Teen skin usually needs a short, gentle routine — not a ten-step shelf copied from a viral haul. GlowGuide’s teen outline focuses on cleanse, moisturize, SPF, and one mild treatment if breakouts show up. Keep receipts low, finish bottles, and treat painful cysts as a clinician problem rather than a shopping problem. Take the [quiz](/quiz) for a matched list. This is not a medical acne protocol.",
    quickPicks: [
      pick("Cleanser", "CeraVe", "Foaming Facial Cleanser", "Gentle foam for oily teen mornings.", CERAVE_FOAMING),
      pick("Treatment", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Budget oil-look support — start slow.", TO_NIACINAMIDE),
      pick("Moisturizer", "Neutrogena", "Hydro Boost Water Gel", "Light gel moisture teens keep using.", HYDRO_BOOST),
      pick("SPF", "EltaMD", "UV Clear SPF 46", "Wearable facial SPF for school days.", ELTAMD),
    ],
    sections: [
      {
        heading: "School-day priorities before products",
        paragraphs: [
          "Wash the face once at night for sure; mornings can be a second cleanse or a water rinse if skin feels tight. Moisturizer still matters on oily skin — skipping it often leads to a shiny-and-flaky mix that invites more harsh products. SPF belongs on outdoor sports days, walking routes, and weekend sun, not only beach trips. A wearable facial formula beats a greasy bottle that stays in the locker unused.",
          "Parents and teens: shop together when possible. Read the front label for fragrance and alcohol-heavy “acne washes,” and agree that one new leave-on at a time is the rule. Patch-test new treatments ([how to patch test](/guides/how-to-patch-test-skincare)). Budget frames that fit this age: [skincare routine under $25](/guides/skincare-routine-under-25) and [skincare routine under $50](/guides/skincare-routine-under-50).",
        ],
      },
      {
        heading: "Ingredient allow / go-slow / avoid-first",
        paragraphs: [
          "Use this table as shopping guidance, not a diagnosis. “Allow” means commonly used in gentle beginner routines. “Go slow” means introduce after the basic routine feels calm. “Avoid first” means wait — or skip unless a clinician directs care.",
        ],
        table: {
          caption:
            "Teen ingredient pacing for over-the-counter face care. Individual allergies and prescriptions override this table — ask a clinician when breakouts scar or hurt.",
          headers: ["Category", "Examples", "Teen pacing", "Notes"],
          rows: [
            [
              "Allow early",
              "Gentle cleanser, plain moisturizer, facial SPF, light niacinamide",
              "Daily basics first",
              "Build the habit before actives",
            ],
            [
              "Go slow",
              "Leave-on BHA (salicylic acid), benzoyl peroxide spot care",
              "A few nights or spots per week after basics",
              "Do not stack every acne bottle at once",
            ],
            [
              "Avoid first",
              "Strong retinoids, daily scrubs, peel-off pore strips as a plan",
              "Skip until a clinician or calm barrier says otherwise",
              "Irritation can look like more acne",
            ],
            [
              "Ask a clinician",
              "Painful cysts, rapid scarring, sudden severe acne",
              "Medical visit over another serum",
              "OTC pages cannot replace that visit",
            ],
          ],
        },
      },
      {
        heading: "Morning (AM)",
        paragraphs: [
          `Cleanse with CeraVe Foaming ([shop on Amazon](${CERAVE_FOAMING})) when the face feels oily, or CeraVe Hydrating cleanser if washing leaves skin tight ([shop on Amazon](${CERAVE_HYDRATING})). Optional: The Ordinary Niacinamide 10% + Zinc 1% for oil look ([shop on Amazon](${TO_NIACINAMIDE})) — a pea-sized amount, not half the dropper. Moisturize with a gel many teens finish, such as Neutrogena Hydro Boost Water Gel ([shop on Amazon](${HYDRO_BOOST})), or CeraVe PM if you prefer a lotion ([shop on Amazon](${CERAVE_PM})).`,
          `SPF every outdoor school day — EltaMD UV Clear is one wearable facial option ([shop on Amazon](${ELTAMD})). Reapply on long outdoor sports blocks when practical. Makeup days still need sunscreen underneath; skipping SPF to “let skin breathe” is a myth that mostly means more UV.`,
        ],
      },
      {
        heading: "Night (PM) and breakout pacing",
        paragraphs: [
          `Cleanse once. Moisturize. That alone is a valid teen routine on calm weeks. If clogged pores are the main issue, a leave-on BHA a few nights a week can help — Paula's Choice 2% BHA ([shop Paula's Choice](${PC_BHA})) — only with slow starts and moisturizer afterward. Broader acne context: [acne skincare routine](/guides/acne-skincare-routine) and [best cleanser for oily acne-prone skin](/guides/best-cleanser-for-oily-acne-prone-skin).`,
          "Do not scrub daily. Do not run benzoyl peroxide, BHA, and retinol in the same week as a first experiment. If a new acid brings a wave of bumps, sort irritation from true purge with [purging vs breakout](/guides/purging-vs-breakout). Body and back breakouts need their own wash rhythm — see [body and back acne routine](/guides/body-and-back-acne-routine) — not more face scrubbing.",
        ],
      },
      {
        heading: "Teen-specific guardrails",
        paragraphs: [
          "Viral kits fail when half the bottles sting and the other half expire unused. Finish what you buy. Pore strips and harsh scrubs are entertainment, not a plan. Fragrance-heavy “acne systems” often trade short-term squeaky-clean feel for a damaged barrier that breaks out more.",
          "Retinol is optional for most teens; many never need it while hormones are still shifting. Significant acne belongs in a dermatology conversation before strong retinoids. Drugstore and The Ordinary shortlists that stay budget-aware: [best The Ordinary products for acne](/guides/best-the-ordinary-products-for-acne) and [best COSRX products for acne](/guides/best-cosrx-products-for-acne). GlowGuide is shopping education — not a clinic.",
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
      { slug: "skincare-routine-under-50", label: "Skincare routine under $50" },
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
          "Three to four: cleanser, moisturizer, SPF, and optionally one treatment. More bottles rarely clear skin faster and often cause irritation that looks like new acne.",
      },
      {
        question: "Is retinol OK for teens?",
        answer:
          "Many teens do fine without it. If acne is significant, ask a clinician before strong retinoids — this GlowGuide page stays over-the-counter and gentle on purpose.",
      },
      {
        question: "What about drugstore only?",
        answer:
          "Yes. CeraVe, Neutrogena, and The Ordinary cover most beginner teen needs without a prestige budget.",
      },
      {
        question: "Should I moisturize if my face is oily?",
        answer:
          "Yes. Use a light gel or lotion. Skipping moisturizer after harsh washes often leaves skin both oily and flaky, which encourages more stripping products.",
      },
      {
        question: "When do we see a dermatologist?",
        answer:
          "Painful cysts, scarring, sudden severe acne, or breakouts that wreck sleep and confidence after a patient OTC try all deserve a medical visit — not another viral kit.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. GlowGuide offers general routine and shopping information. Scarring, cysts, or sudden severe acne need a dermatologist.",
      },
    ],
  },
  {
    slug: "skincare-routine-in-your-40s",
    title: "Skincare Routine for Your 40s",
    description:
      "Skincare routine for your 40s: daily SPF, barrier-first moisturizer, optional vitamin C, and a slow retinoid — clear AM/PM plan and realistic pacing.",
    eyebrow: "Audience",
    intro:
      "A skincare routine for your 40s still starts with sunscreen every morning and a moisturizer your barrier can keep — then a retinoid at a pace that does not shred your face. Optional morning vitamin C can support uneven tone once basics feel boring. GlowGuide skips the ten-serum shelf and the weekend-transformation promise. Take the [quiz](/quiz). Beginner retinoid shortlist: [best retinol for beginners over 40](/guides/best-retinol-for-beginners-over-40). Sun marks and blotchiness: [best The Ordinary for hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation).",
    quickPicks: [
      pick("Cleanser", "CeraVe", "Hydrating Facial Cleanser", "Non-stripping cleanse before actives.", CERAVE_HYDRATING),
      pick("Serum", "CeraVe", "Skin Brightening Vitamin C Serum", "Optional morning antioxidant step.", CERAVE_VIT_C),
      pick("Treatment", "The Ordinary", "Retinol 0.2% in Squalane", "Low-strength night start.", ORDINARY_RETINOL),
      pick("Moisturizer", "CeraVe", "Moisturizing Cream", "Seal on retinoid nights.", CERAVE_CREAM),
      pick("SPF", "EltaMD", "UV Clear SPF 46", "Daily facial SPF — non-negotiable.", ELTAMD),
    ],
    sections: [
      {
        heading: "What often changes in the 40s",
        paragraphs: [
          "Collagen and elasticity shift gradually; UV damage from earlier decades shows up as uneven tone, texture, and lines that deepen in dry weather. Hormonal fluctuations can bring new oiliness, new dryness, or both on different weeks. The fix is rarely a crowded vanity — it is boring SPF, enough cream, and one overnight active you can sustain for months.",
          "Eye-area dryness, slower bounce-back after travel, and sensitivity to acids you tolerated at thirty are common. If you peel, sting, or look shiny-and-raw, pause actives and rebuild with [skin barrier repair](/guides/skin-barrier-repair-routine). Broader map: [anti-aging skincare routine](/guides/anti-aging-skincare-routine). Next decade overlap: [skincare routine in your 50s](/guides/skincare-routine-in-your-50s).",
        ],
      },
      {
        heading: "Age-specific concerns vs. what actually helps",
        paragraphs: [
          "Match the complaint to a habit before you add a fifth serum. Procedures and prescriptions sit outside this shopping guide — GlowGuide stays cosmetic and general.",
        ],
        table: {
          caption:
            "Common 40s concerns and first-line at-home responses. Timelines are typical ranges, not guarantees.",
          headers: ["Concern", "First habit", "Optional add", "Usually overkill at first"],
          rows: [
            [
              "New lines / crepey dryness",
              "Daily SPF + richer cream",
              "Slow retinoid 2× weekly",
              "Nightly peels and five eye creams",
            ],
            [
              "Uneven tone / sun marks",
              "SPF every morning",
              "Vitamin C mornings when tolerated",
              "Stacking acids every night",
            ],
            [
              "Barrier flare / sting",
              "Pause actives; gentle cleanse + cream",
              "Return to retinoid later, buffered",
              "New exfoliant “to reset”",
            ],
            [
              "Milia or stubborn bumps",
              "Stop heavy eye greases that migrate",
              "Clinician extraction if needed",
              "Picking and harsh scrubs",
            ],
            [
              "Dry indoor heat",
              "Cream moisturizer; humidifier if useful",
              "HA on damp skin under cream",
              "Foaming cleansers twice a day",
            ],
          ],
        },
      },
      {
        heading: "AM / PM skincare routine for 40s",
        paragraphs: [
          "Keep mornings short so SPF actually happens. Nights do the paced retinoid work. Order still follows thin to thick — see [skincare routine order](/guides/skincare-routine-order).",
        ],
        table: {
          caption:
            "Sample skincare routine for your 40s. On irritation, delete the retinoid column for several nights and keep cream plus SPF.",
          headers: ["Step", "Morning", "Night (retinoid)", "Night (recovery)", "How often"],
          rows: [
            [
              "1. Cleanse",
              "Hydrating cleanser or water rinse",
              "Hydrating cleanser once",
              "Hydrating cleanser once",
              "Daily",
            ],
            [
              "2. Treat",
              "Optional vitamin C when tolerated",
              "Low-strength retinol, then wait a minute",
              "—",
              "Retinol 2× weekly at first",
            ],
            [
              "3. Moisturize",
              "Cream or lotion by dryness",
              "Cream — buffer under/over if reactive",
              "Cream only",
              "Daily",
            ],
            [
              "4. SPF",
              "Facial SPF 30+ every outdoor morning",
              "—",
              "—",
              "Every morning",
            ],
          ],
        },
      },
      {
        heading: "Morning (AM)",
        paragraphs: [
          `Cleanse or rinse — CeraVe Hydrating Facial Cleanser ([shop on Amazon](${CERAVE_HYDRATING})). Optional: vitamin C such as CeraVe Skin Brightening Vitamin C Serum ([shop on Amazon](${CERAVE_VIT_C})) once your barrier feels steady. Moisturize with CeraVe cream or lotion based on dryness ([shop cream](${CERAVE_CREAM}); [shop PM](${CERAVE_PM})). SPF last every day — EltaMD UV Clear ([shop on Amazon](${ELTAMD})). Cloudy errands still count.`,
          `If you want a sheer, makeup-friendly finish some mornings, Supergoop Unseen is another facial SPF direction ([shop on Supergoop](${UNSEEN})) — wearability matters more than chasing the highest number you will not reapply. Worth reading: [is Supergoop Unseen sunscreen worth it](/guides/is-supergoop-unseen-sunscreen-worth-it).`,
        ],
      },
      {
        heading: "Night (PM) and retinoid pacing",
        paragraphs: [
          `Cleanse once. Retinoid nights (start twice a week): The Ordinary Retinol 0.2% in Squalane ([shop on Amazon](${ORDINARY_RETINOL})), then moisturizer. Buffer with cream if you are reactive. Full beginner pacing: [how to start a retinol routine](/guides/retinol-routine-for-beginners) and [best retinol for beginners over 40](/guides/best-retinol-for-beginners-over-40).`,
          `If classic retinol is too sharp, bakuchiol is a slower cosmetic alternative ([shop on Amazon](${BAKUCHIOL})) — compare [retinol vs bakuchiol](/guides/retinol-vs-bakuchiol). Recovery nights: cleanse and moisturize only. Do not add a glycolic toner the same night you increase retinoid frequency. Pigment side-quests: [best The Ordinary for hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation).`,
        ],
      },
      {
        heading: "40s priorities that beat another eye cream",
        paragraphs: [
          "SPF beats another eye cream you will not finish. A dab of face cream around the orbital bone is enough for many people if it does not migrate into the eye. Dry heated apartments deserve a creamier jar and fewer foaming washes — [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments) and [best CeraVe for dry skin](/guides/best-cerave-products-for-dry-skin).",
          "Milia and stubborn bumps are easy to worsen by picking; see [how to get rid of milia](/guides/how-to-get-rid-of-milia). GlowGuide will not claim a retinoid erases decades of sun in a month — steady habits outperform novelty hauls.",
          "Travel, late nights, and seasonal heaters can make a stable routine wobble. When that happens, shrink back to cleanser, cream, and SPF for a week before you reintroduce vitamin C or retinoid nights. Photos once a month under the same bathroom light beat daily mirror spirals. If a spot changes shape, bleeds, or looks unlike your usual freckles, get it checked — shopping guides are not lesion exams.",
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
        question: "What should a skincare routine for 40s include?",
        answer:
          "Daily facial SPF, a moisturizer your barrier tolerates, a gentle cleanser, and — when skin is calm — a slow retinoid a few nights a week. Optional morning vitamin C can wait until that base feels boring.",
      },
      {
        question: "Do I need peels in my 40s?",
        answer:
          "Not to start. Daily SPF and a slow retinoid matter more than aggressive at-home peels. If you already peel and sting, you need less acid, not more.",
      },
      {
        question: "Can I use retinol every night immediately?",
        answer:
          "Usually no. Twice a week with moisturizer is a safer first month. Increase only when skin stays calm for a few weeks.",
      },
      {
        question: "Is eye cream required?",
        answer:
          "Optional. A little face cream around the orbital bone works for many people if it does not migrate into the eye.",
      },
      {
        question: "Vitamin C or retinoid first if I can only add one?",
        answer:
          "If sun damage and lines are the priority, many people introduce a paced retinoid at night and keep mornings for moisturizer plus SPF. Add vitamin C later if you want a morning antioxidant.",
      },
      {
        question: "What if my skin got more sensitive after 40?",
        answer:
          "Normal for many people. Switch to a gentler cleanser, richer cream, and slower active pacing. Barrier repair nights are progress, not failure.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. GlowGuide is general education. Prescription retinoids, hormone care, and medical skin disease belong with a clinician.",
      },
    ],
  },
  {
    slug: "skincare-routine-in-your-50s",
    title: "Skincare routine in your 50s",
    description:
      "A practical 50s skincare routine: richer moisture, daily SPF, gentle cleansing, and cautious retinoid or bakuchiol pacing — with comfort-first tables.",
    eyebrow: "Audience",
    intro:
      "In your 50s, comfort and SPF usually beat a crowded shelf. GlowGuide leans richer moisturizers, a gentle cleanse, and a retinoid only as fast as your barrier allows. Hormone-related changes vary widely; this page stays cosmetic and general. Take the [quiz](/quiz). Related: [skincare routine in your 40s](/guides/skincare-routine-in-your-40s) and [winter dry skin](/guides/winter-skincare-routine-for-dry-skin).",
    quickPicks: [
      pick("Cleanser", "CeraVe", "Hydrating Facial Cleanser", "Milky wash — no squeaky strip.", CERAVE_HYDRATING),
      pick("Hydration", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Damp-skin layer under cream.", TO_HA),
      pick("Treatment", "Herbivore", "Bakuchiol Retinol Alternative Serum", "Gentler overnight option when retinol stings.", BAKUCHIOL),
      pick("Moisturizer", "CeraVe", "Moisturizing Cream", "Ceramide seal for mature dryness.", CERAVE_CREAM),
      pick("SPF", "CeraVe", "Hydrating Mineral SPF 30", "Mineral-friendly facial SPF start.", CERAVE_MINERAL),
    ],
    sections: [
      {
        heading: "Comfort-first philosophy",
        paragraphs: [
          "Richer cream is not “giving up.” Mature skin often makes less oil, recovers slower from foaming cleansers, and shows dehydration lines that look deeper by evening. A milky wash, a damp-skin hydrator, a ceramide cream, and facial SPF form a complete routine before any anti-aging active enters the chat.",
          "SPF still matters on cloudy days, short errands, and winter walks. UV does not retire at fifty. If chemical filters sting, mineral-leaning facial SPF is a reasonable default — wearability still wins over a bottle you resent. Compare textures until mornings feel automatic.",
        ],
      },
      {
        heading: "AM comfort stack vs. PM active nights",
        paragraphs: [
          "Keep mornings soothing and nights paced. The table separates daily comfort from optional overnight actives so you do not accidentally exfoliate every evening “to keep up.”",
        ],
        table: {
          caption:
            "Sample 50s week. On irritation, delete the active column for several nights and keep cream plus SPF.",
          headers: ["Block", "What to use", "Goal", "Frequency"],
          rows: [
            [
              "AM cleanse",
              "Hydrating cleanser or water rinse",
              "Remove overnight cream without stripping",
              "Daily",
            ],
            [
              "AM hydrate + seal",
              "HA on damp skin, then rich cream",
              "Plump and reduce tight feel",
              "Daily",
            ],
            [
              "AM SPF",
              "Mineral or fluid facial SPF you tolerate",
              "Daily UV habit",
              "Every outdoor morning",
            ],
            [
              "PM cleanse + cream",
              "Same gentle wash, generous moisturizer",
              "Barrier support",
              "Nightly",
            ],
            [
              "PM active nights",
              "Low-and-slow retinol or bakuchiol, then cream",
              "Texture and tone over months",
              "2× weekly to start, then reassess",
            ],
          ],
        },
      },
      {
        heading: "Morning (AM)",
        paragraphs: [
          `Gentle cleanse or water rinse — CeraVe Hydrating ([shop on Amazon](${CERAVE_HYDRATING})). Optional hyaluronic acid on damp skin ([shop on Amazon](${TO_HA})), then CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})). If you want a lighter cream-gel texture some days, The Ordinary Natural Moisturizing Factors + HA is a simple alternative ([shop on Amazon](${TO_NMF})).`,
          `SPF every morning — mineral options such as CeraVe Hydrating Mineral SPF 30 ([shop on Amazon](${CERAVE_MINERAL})) or a fluid like EltaMD UV Clear if you prefer less white cast ([shop on Amazon](${ELTAMD})). Sensitive-skin brand maps: [best La Roche-Posay for sensitive skin](/guides/best-la-roche-posay-products-for-sensitive-skin) and [best CeraVe for dry skin](/guides/best-cerave-products-for-dry-skin).`,
        ],
      },
      {
        heading: "Night (PM) and active choices",
        paragraphs: [
          `Cleanse once. Moisturize generously. Retinoid or bakuchiol only on scheduled nights — bakuchiol ([shop on Amazon](${BAKUCHIOL})) if classic retinol peels you. Buffer with cream. See [retinol vs bakuchiol](/guides/retinol-vs-bakuchiol) and [best retinol for beginners over 40](/guides/best-retinol-for-beginners-over-40) for pacing that still applies in the 50s.`,
          "If skin feels depleted — tightness, flaking, burning from products that used to be fine — pause actives and follow [skin barrier repair](/guides/skin-barrier-repair-routine). Winter and indoor heat amplify dryness; [winter skincare for dry skin](/guides/winter-skincare-routine-for-dry-skin) and [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin) help you pick textures worth finishing.",
        ],
      },
      {
        heading: "50s priorities beyond the face bottle count",
        paragraphs: [
          "Neck and chest see the same UV as the face; extend moisturizer and SPF downward when you can. Hands show sun and dryness early — cream after washing helps more than another facial essence. Rough elbows and knees are body-care, not a reason to scrub the face harder ([rough elbows and knees](/guides/rough-elbows-and-knees)).",
          "Hormone therapy, prescription retinoids, and medical dermatology sit with your clinician. GlowGuide will not diagnose menopause-related skin changes or promise that bakuchiol equals a prescription. Cream worth finishing: [is CeraVe moisturizing cream worth it](/guides/is-cerave-moisturizing-cream-worth-it).",
          "If foundation starts clinging to dry patches, fix moisture and cleansing before buying a blur primer as a skincare substitute. Overnight, a slightly thicker cream layer often helps more than a second serum. On mornings after retinoid or bakuchiol nights, keep the routine bland — hydrate, seal, SPF — so you can tell whether discomfort comes from the active or from stacking too much at once.",
          "Judge progress over months, not mornings. Texture and tone shift slowly when the barrier is protected; chasing faster results with daily peels usually backfires into redness and flake. Keep one overnight active category at a time, finish the bottle you started, and let SPF do the quiet long work that serums cannot replace.",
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
          "Not automatically. Many people continue at a gentle pace. If you peel or sting, slow down, buffer with cream, switch to bakuchiol temporarily, or discuss options with a clinician.",
      },
      {
        question: "Is mineral SPF better now?",
        answer:
          "It is a reasonable default if chemical filters sting. Wearability matters more than brand hype — pick a facial SPF you will use on ordinary Tuesdays.",
      },
      {
        question: "Do I need ten serums?",
        answer:
          "No. Hydration, moisturizer, SPF, and one overnight active cover most cosmetic goals in the 50s.",
      },
      {
        question: "Why does my skin feel drier than it did in my 40s?",
        answer:
          "Oil production and barrier recovery often shift with age and hormones. Richer cream, gentler cleansing, and fewer foaming washes usually help more than adding acids.",
      },
      {
        question: "Can I use hyaluronic acid if my home is dry?",
        answer:
          "Yes — apply on damp skin and seal with cream so it does not sit alone in very dry air. Skip it if any formula stings and keep the cream step.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. GlowGuide publishes general information. Hormone therapy, prescription retinoids, and medical skin disease need a clinician.",
      },
    ],
  },
  {
    slug: "pregnancy-safe-skincare-routine",
    title: "Pregnancy-safe skincare routine",
    description:
      "A cautious pregnancy skincare outline: gentle cleanse, moisturizer, mineral-leaning SPF, ingredient categories commonly discussed for avoidance —.",
    eyebrow: "Audience",
    intro:
      "Pregnancy changes what many clinicians suggest avoiding in leave-on products. GlowGuide stays deliberately cautious: short routine, fragrance-light basics, and categories commonly discussed for avoidance — not a prescription, not medical clearance, and not a claim that any linked product is universally pregnancy-safe. Confirm actives and SPF choices with your doctor or midwife before you use them. Take the [quiz](/quiz) for non-pregnancy matched ideas after you have clinical guidance.",
    quickPicks: [
      pick("Cleanser", "Vanicream", "Gentle Facial Cleanser", "Fragrance-free gentle wash.", VANICREAM),
      pick("Moisturizer", "CeraVe", "Moisturizing Cream", "Plain ceramide cream many people keep.", CERAVE_CREAM),
      pick("Alt lotion", "La Roche-Posay", "Toleriane Double Repair", "Barrier lotion option.", LRP_TOLERIANE),
      pick("SPF", "EltaMD", "UV Physical SPF 41", "Mineral-forward facial SPF direction.", ELTAMD_PHYSICAL),
      pick("Optional", "The Ordinary", "Azelaic Acid 10%", "Only if your clinician is OK with it — start slow.", TO_AZELAIC),
    ],
    sections: [
      {
        heading: "Clinician confirmation comes first",
        paragraphs: [
          "No blog, affiliate page, or product label replaces personalized obstetric or midwifery advice. Ingredient “pregnancy-safe” marketing is inconsistent across brands and countries. What one clinician clears, another may want paused — especially for leave-on acids, whitening agents, and essential-oil blends. If you are unsure, default to fragrance-light cleanser, moisturizer, and SPF until your care team weighs in.",
          "Bring bottles or INCI lists to appointments when you can. Hormonal shifts can also change oiliness, sensitivity, and pigmentation (including melasma patterns). A calmer routine with fewer variables makes it easier to tell pregnancy skin changes from product irritation. Related calm routines after clinical guidance: [sensitive skin routine](/guides/sensitive-skin-routine) and [fragrance-free sensitive routine](/guides/fragrance-free-skincare-routine-for-sensitive-skin).",
        ],
      },
      {
        heading: "Categories commonly discussed for avoidance",
        paragraphs: [
          "Lists vary by country, trimester discussions, and clinician preference. GlowGuide does not declare products universally safe or unsafe. The table summarizes categories that frequently appear in pregnancy skincare conversations so you know what to ask about — not what to self-clear.",
        ],
        table: {
          caption:
            "Ask your doctor or midwife before using these leave-on categories. This is general information, not an exhaustive medical list and not product approval.",
          headers: ["Category", "Common examples", "Why it comes up", "Practical note"],
          rows: [
            [
              "Retinoids",
              "Retinol, retinal, tretinoin, adapalene",
              "Widely discussed for avoidance in pregnancy care",
              "Pause OTC retinoids unless your clinician directs otherwise",
            ],
            [
              "High-dose salicylic leave-ons / peels",
              "Strong BHA peels, high-percentage leave-ons",
              "Dose and leave-on time matter in clinical discussions",
              "Do not start peels; ask before any salicylic leave-on",
            ],
            [
              "Hydroquinone / strong bleaching",
              "Hydroquinone creams, aggressive brightening kits",
              "Often flagged in pregnancy pigment conversations",
              "Skip self-directed bleaching routines",
            ],
            [
              "High-dose essential oils / fragrance blends",
              "Undiluted oils, heavily fragranced “natural” serums",
              "Irritation and ingredient uncertainty",
              "Prefer fragrance-light basics while hormones shift",
            ],
            [
              "Oral acne medications (not topical skincare)",
              "Isotretinoin and related systemic drugs",
              "Strict medical contraindications in pregnancy",
              "Medication decisions belong only with your clinician",
            ],
          ],
        },
      },
      {
        heading: "A short AM / PM shape while you wait on guidance",
        paragraphs: [
          `Morning: gentle cleanse — Vanicream ([shop on Amazon](${VANICREAM})) or CeraVe Hydrating ([shop on Amazon](${CERAVE_HYDRATING})). Moisturize — CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})) or La Roche-Posay Toleriane Double Repair ([shop on Amazon](${LRP_TOLERIANE})). Many people prefer mineral-leaning facial SPF during pregnancy discussions; EltaMD UV Physical is one direction ([shop on Amazon](${ELTAMD_PHYSICAL})). Confirm any SPF with your clinician if you have questions. Context: [mineral vs chemical sunscreen for sensitive skin](/guides/mineral-vs-chemical-sunscreen-for-sensitive-skin).`,
          "Night: cleanse once, moisturize, stop. Do not start a new retinoid while pregnant unless your clinician explicitly directs prescription care — over-the-counter retinol is commonly avoided in pregnancy conversations. Keep the shelf boring while nausea, sleep, and skin reactivity fluctuate.",
        ],
      },
      {
        heading: "Optional leave-ons only after a clinical OK",
        paragraphs: [
          `Azelaic acid is sometimes discussed in pregnancy care plans for breakouts or pigment — that is a clinician decision, not a GlowGuide clearance. If your doctor or midwife is comfortable with it, The Ordinary Azelaic Acid 10% is one over-the-counter texture some people use slowly ([shop on Amazon](${TO_AZELAIC}) only after that conversation). Start low frequency and moisturize; stop if burning or rash appears and call your care team with concerns.`,
          "Niacinamide, plain ceramides, and petrolatum-style ointments on dry patches are often continued, but “often” is not the same as approved for you. Confirm new products — especially anything labeled clarifying, peeling, whitening, or essential-oil heavy. Barrier-focused reading: [skin barrier repair](/guides/skin-barrier-repair-routine) and [best drugstore brands for sensitive skin](/guides/best-drugstore-brands-for-sensitive-skin).",
        ],
      },
      {
        heading: "Pigment, breakouts, and when to call your care team",
        paragraphs: [
          "Melasma and new blotchiness can appear or worsen with pregnancy hormones and sun. SPF and shade matter; aggressive brightening stacks do not belong in a self-directed pregnancy plan. New cystic breakouts, rashes around the mouth, or sudden extreme sensitivity also deserve clinical eyes rather than another serum — see [perioral dermatitis routine](/guides/perioral-dermatitis-routine) only as adjacent education, not a pregnancy protocol.",
          "Budget basics without expanding into actives: [skincare routine under $50](/guides/skincare-routine-under-50). GlowGuide earns affiliate commissions on qualifying links (see disclosure) and does not provide obstetric care, midwifery advice, or product medical clearance.",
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
          "Over-the-counter retinoids are commonly avoided in pregnancy discussions. Ask your doctor or midwife before using any retinoid — GlowGuide does not clear products medically.",
      },
      {
        question: "Is niacinamide OK?",
        answer:
          "Many people continue gentle niacinamide, but confirm with your clinician if you are unsure — especially with new products or higher strengths.",
      },
      {
        question: "Are the products linked here pregnancy-safe?",
        answer:
          "No page can claim universal pregnancy safety for linked products. Treat picks as fragrance-light or mineral-leaning starting points to discuss with your clinician, not as approved medical recommendations.",
      },
      {
        question: "What about salicylic acid cleansers or spot treatments?",
        answer:
          "Dose, leave-on time, and your clinician’s preference matter. Do not start peels or high-strength leave-ons on your own; ask before any salicylic product you plan to use regularly.",
      },
      {
        question: "What is the safest routine shape while I wait for advice?",
        answer:
          "Fragrance-light cleanser, moisturizer, and SPF, then add nothing without clinical guidance.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Pregnancy skincare decisions belong with your doctor or midwife. This GlowGuide page is general information only.",
      },
    ],
  },
];
