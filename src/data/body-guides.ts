import type { Guide } from "@/data/guides";
import {
  amazonCaUrl,
  amazonUrl,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
} from "@/lib/affiliate";

const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_CREAM_CA = amazonCaUrl("B087GNBPXT");
const CERAVE_SA = amazonUrl("B07WL7WV52");
const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_PM = amazonUrl("B00365DABC");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const PANOXYL = amazonUrl("B081KL2QYJ");
const AMLACTIN = amazonUrl("B07BRQC5XZ");
const LRP_CICAPLAST = amazonUrl("B0060OUV5Y");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const TO_AZE = amazonUrl("B06WD5J8KY");
const TO_GLYCOLIC = amazonUrl("B071914GGL");
const TO_HA = amazonUrl("B01MYEZPC8");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const PC_BHA_AMZ = amazonUrl("B00949CTQQ");
const ELTAMD = amazonUrl("B002MSN3QQ");
const DIFFERIN = dermstoreSearchLink("Differin Adapalene Gel 0.1%");

const DISCLOSURE =
  "Affiliate disclosure: product links may earn us a commission through Amazon Associates (US tag glowguidelove-20; CA tag glowguidelo0a-20 where linked), Paula's Choice (CJ), and Dermstore (Rakuten). The price you pay stays the same. This is general skincare information, not a diagnosis or treatment plan.";

const TOOLS_BLURB =
  "Build product order with the [routine builder](/tools/routine-builder), check ingredient mixes in the [ingredient checker](/tools/ingredient-checker), and take the [skin quiz](/quiz) if you also need a face routine.";

/** Body-focused skincare guides. */
export const bodyGuides: Guide[] = [
  {
    slug: "keratosis-pilaris-routine",
    title: "Keratosis pilaris routine (strawberry skin)",
    description:
      "A simple KP routine for rough, bumpy “strawberry skin” on arms and thighs: gentle cleanse, leave-on lactic or SA moisturizer, and when to see a dermatologist.",
    eyebrow: "Body care",
    intro: `Keratosis pilaris (KP) looks like small rough bumps — often on upper arms and thighs. It is common and not an infection. Focus on consistent moisturizing exfoliation, not scrubs that tear the bumps. ${TOOLS_BLURB}`,
    sections: [
      {
        heading: "What KP is (in plain words)",
        paragraphs: [
          "KP happens when keratin builds up around hair follicles, making tiny bumps that can feel sandpaper-rough.",
          "It often runs in families and flares in dry weather. It is not caused by poor hygiene.",
          "Redness around bumps is common; picking makes marks linger.",
        ],
      },
      {
        heading: "Daily routine",
        paragraphs: [
          "Wash with a gentle cleanser in the shower — avoid harsh scrubs on active bumps. Face-friendly options like CeraVe Hydrating Cleanser ([Amazon](" +
            CERAVE_HYDRATING +
            ")) work on body if you prefer fragrance-free.",
          `Apply a leave-on KP moisturizer on damp skin: AmLactin Daily Moisturizing Lotion with lactic acid ([Amazon](${AMLACTIN})) or CeraVe SA Smoothing Cream ([Amazon](${CERAVE_SA})).`,
          `Seal very dry patches with CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM}); [Amazon.ca](${CERAVE_CREAM_CA})) if the lactic lotion alone is not enough.`,
          "Use daily for weeks before judging. Skip physical scrubs that scrape inflamed bumps.",
          "Morning SPF on exposed arms if you will be outdoors — treatment lotions can increase sun sensitivity.",
        ],
      },
      {
        heading: "See a dermatologist when",
        paragraphs: [
          "Bumps spread quickly with pain, pus, or crusting — that may not be simple KP.",
          "Over-the-counter lactic or SA lotions sting for days or cause open sores.",
          "You want prescription options (stronger keratolytics, or checks for eczema overlap).",
          "Dark marks after picking are not fading after months of gentle care — ask about pigment-safe plans.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "Dry-skin path",
        blurb: "When body dryness and face dryness travel together.",
      },
    ],
    relatedGuides: [
      {
        slug: "rough-elbows-and-knees",
        label: "Rough elbows and knees",
      },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare for dry skin",
      },
      {
        slug: "skin-barrier-repair-routine",
        label: "Skin barrier repair routine",
      },
    ],
    faqs: [
      {
        question: "Can KP be cured forever?",
        answer:
          "Many people manage it rather than erase it. Consistent moisturizing exfoliation usually softens the look; cold dry air can bring bumps back.",
      },
      {
        question: "Are body scrubs good for strawberry skin?",
        answer:
          "Harsh scrubs often irritate follicles. Prefer leave-on lactic or salicylic moisturizers over grinding the bumps.",
      },
      {
        question: "Does KP mean I have a vitamin deficiency?",
        answer:
          "KP is usually a keratinization pattern, not a simple vitamin diagnosis. See a clinician if you have other health concerns.",
      },
    ],
  },
  {
    slug: "body-and-back-acne-routine",
    title: "Body and back acne routine",
    description:
      "A practical bacne and body-breakout routine: short-contact benzoyl peroxide wash, leave-on options, fabric habits, and when to see a dermatologist.",
    eyebrow: "Body care",
    intro: `Back and chest breakouts need leave-on contact time and cleaner fabrics — not only a harder scrub. Keep the plan simple and consistent. ${TOOLS_BLURB}`,
    sections: [
      {
        heading: "Why body acne sticks around",
        paragraphs: [
          "Sweat, occlusive fabrics, and skipped leave-on treatments keep follicles clogged.",
          "Hair products that run onto the back can add oil and fragrance irritation.",
          "Face acne routines help, but body skin often needs washes and lotions made for larger areas.",
        ],
      },
      {
        heading: "Routine that actually reaches the back",
        paragraphs: [
          `Short-contact benzoyl peroxide wash: PanOxyl Acne Foaming Wash ([Amazon](${PANOXYL})). Apply, leave briefly as directed on the label, rinse — and watch for fabric bleaching.`,
          `Optional leave-on for reachable areas: Paula's Choice 2% BHA Liquid ([Paula's Choice](${PC_BHA}); [Amazon](${PC_BHA_AMZ})) on chest or shoulders a few nights a week.`,
          `Moisturize after BP nights with a light lotion such as CeraVe PM ([Amazon](${CERAVE_PM})) so skin does not rebound oily and tight.`,
          "Shower after workouts when you can. Wear breathable shirts; wash pillowcases and workout tops regularly.",
          "Move hair conditioner off the back — rinse hair hanging forward when possible.",
        ],
      },
      {
        heading: "See a dermatologist when",
        paragraphs: [
          "Cysts are painful, scarring, or spreading despite consistent OTC care for a couple of months.",
          "You need help applying treatment to the mid-back, or you want prescription topicals or oral options.",
          "Breakouts come with fever, severe pain, or sudden widespread pustules.",
          "BP and BHA leave you raw, blistered, or with a rash that looks like allergy.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Face path that pairs with body BP habits.",
      },
    ],
    relatedGuides: [
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      {
        slug: "best-cosrx-products-for-acne",
        label: "Best COSRX products for acne",
      },
      {
        slug: "best-cerave-products-for-oily-acne-prone-skin",
        label: "Best CeraVe products for oily acne-prone skin",
      },
      {
        slug: "ingrown-hairs-and-razor-bumps",
        label: "Ingrown hairs and razor bumps",
      },
    ],
    faqs: [
      {
        question: "Can I use face BHA on my whole back?",
        answer:
          "Small bottles get expensive for large areas. Many people use a BP body wash for coverage and save leave-on BHA for spots they can reach.",
      },
      {
        question: "Why did my towels turn white?",
        answer:
          "Benzoyl peroxide bleaches fabric. Use white towels and rinse BP off hands and shoulders carefully.",
      },
    ],
  },
  {
    slug: "how-to-get-rid-of-milia",
    title: "How to get rid of milia",
    description:
      "What milia are, why you should not dig them out at home, gentle routine changes that may help the look of tiny cysts, and when to see a dermatologist.",
    eyebrow: "Body care",
    intro: `Milia are tiny white keratin cysts — common around eyes and cheeks. They are not whiteheads you can squeeze. Home digging risks scars. ${TOOLS_BLURB}`,
    sections: [
      {
        heading: "What milia are",
        paragraphs: [
          "Milia are small cysts filled with keratin under a thin layer of skin. They look like white grains.",
          "They can appear after irritation, heavy occlusives, or for no clear reason — including in people with careful routines.",
          "Primary milia differ from milia that show up after burns or procedures; a clinician sorts stubborn cases.",
        ],
      },
      {
        heading: "What you can try at home",
        paragraphs: [
          `Keep the area clean with a gentle cleanser ([Vanicream](${VANICREAM}) or [CeraVe Hydrating](${CERAVE_HYDRATING})).`,
          `If your clinician agrees for non-eye skin, a cautious leave-on such as The Ordinary Azelaic Acid Suspension 10% ([Amazon](${TO_AZE})) or a BHA on surrounding areas may support smoother texture over time — never into the eye.`,
          `Avoid heavy eye ointments and rich oils right on milia-prone lids unless prescribed.`,
          "Do not needle, extract, or tape milia at home. Scarring and infection risk are real.",
          "Daily SPF on the face still matters for overall tone while you wait on professional extraction.",
        ],
      },
      {
        heading: "See a dermatologist when",
        paragraphs: [
          "Milia sit on the eyelid margin or too close to the eye for safe home products.",
          "You want professional extraction or other in-office options.",
          "Bumps are painful, red, growing fast, or look different from classic tiny white cysts.",
          "You have dozens of new lesions after a procedure, burn, or blistering rash.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Calm sensitive path",
        blurb: "When you need a gentle face base around milia-prone areas.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-eye-cream-for-dark-circles",
        label: "Best eye cream for dark circles",
      },
      {
        slug: "how-to-calm-irritated-red-skin",
        label: "How to calm irritated red skin",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "minimalist-3-step-skincare-routine",
        label: "Minimalist 3-step skincare routine",
      },
    ],
    faqs: [
      {
        question: "Will retinol erase milia overnight?",
        answer:
          "No. Some people see fewer new bumps with slow retinoid use on surrounding skin, but existing milia often need professional removal.",
      },
      {
        question: "Are milia contagious?",
        answer: "No. They are keratin cysts, not an infection you spread by touch.",
      },
    ],
  },
  {
    slug: "perioral-dermatitis-routine",
    title: "Perioral dermatitis routine",
    description:
      "A cautious routine outline for perioral dermatitis–prone skin: simplify products, pause heavy actives, barrier support, and clear triggers for seeing a dermatologist.",
    eyebrow: "Body care",
    intro: `Perioral dermatitis often shows as bumps and redness around the mouth (sometimes nose or eyes). Steroid creams and heavy stacks can worsen it. This page is supportive skincare only — diagnosis belongs with a clinician. ${TOOLS_BLURB}`,
    sections: [
      {
        heading: "Simplify first",
        paragraphs: [
          "Pause scrubs, strong acids, retinoids, and multiple new serums while the area is flared.",
          `Cleanse with something bland: Vanicream Gentle Facial Cleanser ([Amazon](${VANICREAM})) or CeraVe Hydrating ([Amazon](${CERAVE_HYDRATING})).`,
          `Moisturize lightly with Toleriane Double Repair ([Amazon](${LRP_TOLERIANE})) or CeraVe PM ([Amazon](${CERAVE_PM})) if your clinician has not prescribed a specific cream.`,
          `Cicaplast Balm B5 ([Amazon](${LRP_CICAPLAST})) can help dry patches away from active oozing areas — patch test.`,
          "Avoid occlusive face oils and rich night masks on the rim of the lips during flares unless advised.",
        ],
      },
      {
        heading: "Habits that often help",
        paragraphs: [
          "Skip fluorinated toothpaste experiments only if your clinician suggests it — do not self-diagnose from social media alone.",
          "Keep hair products off the lower face.",
          "Wear a gentle mineral SPF if the area is exposed ([CeraVe mineral](" +
            amazonUrl("B07KL5K96X") +
            ") or [EltaMD UV Clear](" +
            ELTAMD +
            ")).",
        ],
      },
      {
        heading: "See a dermatologist when",
        paragraphs: [
          "You suspect perioral dermatitis — especially after topical steroid use on the face.",
          "Bumps spread toward the eyes, crust heavily, or hurt.",
          "Over-the-counter “antifungal” or steroid creams from a cabinet made things worse.",
          "You need prescription therapy; many cases need more than moisturizer alone.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Calm sensitive path",
        blurb: "Short barrier-first face path.",
      },
    ],
    relatedGuides: [
      {
        slug: "how-to-calm-irritated-red-skin",
        label: "How to calm irritated red skin",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay for sensitive skin",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free sensitive routine",
      },
      {
        slug: "skin-barrier-repair-routine",
        label: "Skin barrier repair routine",
      },
      { slug: "pregnancy-safe-skincare-routine", label: "Pregnancy-safe skincare routine" },
      { slug: "is-la-roche-posay-toleriane-worth-it", label: "Is Toleriane worth it?" },
    ],
    faqs: [
      {
        question: "Can I treat perioral dermatitis with leftover hydrocortisone?",
        answer:
          "Do not start facial steroids on your own for this pattern — they can worsen perioral dermatitis. Ask a clinician.",
      },
      {
        question: "Is it the same as acne?",
        answer:
          "It can look bump-like, but the triggers and treatments differ. A dermatologist confirms the diagnosis.",
      },
    ],
  },
  {
    slug: "rough-elbows-and-knees",
    title: "Rough elbows and knees",
    description:
      "How to soften rough elbows and knees: soak-and-seal habits, urea or lactic moisturizers, gentle exfoliation, and when thickened skin needs a dermatologist.",
    eyebrow: "Body care",
    intro: `Elbows and knees thicken from friction and dryness. Daily seal beats weekly scrubs. ${TOOLS_BLURB}`,
    sections: [
      {
        heading: "Daily soften routine",
        paragraphs: [
          "After bathing, pat damp and apply a leave-on moisturizer while skin is still moist.",
          `CeraVe SA Smoothing Cream ([Amazon](${CERAVE_SA})) or AmLactin Daily Lotion ([Amazon](${AMLACTIN})) help the look of rough texture with leave-on exfoliating moisturizers.`,
          `Layer CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM}); [Amazon.ca](${CERAVE_CREAM_CA})) on top at night if elbows still feel chalky.`,
          `Optional occasional wipe of The Ordinary Glycolic Acid 7% Toning Solution ([Amazon](${TO_GLYCOLIC})) on thick elbow skin only — not on broken skin — then moisturize.`,
          "Avoid loofahs that leave elbows raw; micro-tears slow progress.",
        ],
      },
      {
        heading: "See a dermatologist when",
        paragraphs: [
          "Thick plaques crack, bleed, or get infected.",
          "Rough patches spread with silvery scale that could be psoriasis — needs evaluation.",
          "Darkened elbows worry you and do not improve with months of moisturizing care.",
          "OTC urea or lactic products sting severely or cause blisters.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "Dry-skin path",
        blurb: "When body dryness matches a dry face routine.",
      },
    ],
    relatedGuides: [
      {
        slug: "keratosis-pilaris-routine",
        label: "Keratosis pilaris routine",
      },
      {
        slug: "cracked-dry-hands-in-winter",
        label: "Cracked dry hands in winter",
      },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare for dry skin",
      },
      {
        slug: "skincare-for-dry-heated-apartments",
        label: "Skincare for dry heated apartments",
      },
    ],
    faqs: [
      {
        question: "Why are my elbows darker than the rest of my arms?",
        answer:
          "Friction and buildup often deepen the look of tone there. Moisturizing care helps texture; stubborn pigment changes deserve a clinician’s eye.",
      },
      {
        question: "Can I scrub elbows daily?",
        answer:
          "Daily harsh scrubbing usually backfires. Prefer leave-on moisturizers with urea, lactic acid, or SA.",
      },
    ],
  },
  {
    slug: "ingrown-hairs-and-razor-bumps",
    title: "Ingrown hairs and razor bumps",
    description:
      "How to calm razor bumps and ingrown hairs: shave technique, soothing aftercare, careful exfoliation, and when bumps need a dermatologist.",
    eyebrow: "Body care",
    intro: `Razor bumps (pseudofolliculitis) and ingrowns are often mechanical — hair curling back into skin — plus irritation from shaving. Technique and aftercare beat random scrubs. ${TOOLS_BLURB}`,
    sections: [
      {
        heading: "Shave and aftercare basics",
        paragraphs: [
          "Shave with the grain when possible, use a clean sharp blade, and avoid stretching skin tight in a way that cuts hair below the surface.",
          `Rinse with lukewarm water and apply a bland moisturizer: CeraVe PM ([Amazon](${CERAVE_PM})) or CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})).`,
          `Soothing balm for angry bumps: La Roche-Posay Cicaplast Balm B5 ([Amazon](${LRP_CICAPLAST})).`,
          `Between shaves, a few nights of gentle chemical exfoliation on the area — such as Paula's Choice 2% BHA ([Paula's Choice](${PC_BHA}); [Amazon](${PC_BHA_AMZ})) on body skin you can see — may reduce trapped hairs for some people. Skip if skin is open or oozing.`,
          "Do not dig hairs out with dirty needles. Warm compresses are safer while you wait for the hair tip to surface.",
        ],
      },
      {
        heading: "Product extras some people use",
        paragraphs: [
          `Hydrating layer: The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([Amazon](${TO_HA})) under cream if the area feels tight.`,
          `Prescription-strength leave-ons such as adapalene ([Dermstore search for Differin](${DIFFERIN})) belong in a plan your clinician approves — not as a random daily neck scrub.`,
        ],
      },
      {
        heading: "See a dermatologist when",
        paragraphs: [
          "Bumps are cystic, scarring, or repeatedly infected.",
          "You want laser hair reduction counseling for chronic pseudofolliculitis.",
          "Over-the-counter care fails after consistent technique changes.",
          "The area shows spreading redness, fever, or honey-colored crusts that suggest infection.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Calm sensitive path",
        blurb: "When shave irritation overlaps a reactive face.",
      },
    ],
    relatedGuides: [
      {
        slug: "body-and-back-acne-routine",
        label: "Body and back acne routine",
      },
      {
        slug: "how-to-calm-irritated-red-skin",
        label: "How to calm irritated red skin",
      },
      {
        slug: "best-gentle-cleanser-for-sensitive-skin",
        label: "Best gentle cleanser for sensitive skin",
      },
      {
        slug: "scarf-and-mask-irritation",
        label: "Scarf and mask irritation",
      },
    ],
    faqs: [
      {
        question: "Should I keep shaving over infected bumps?",
        answer:
          "Pause shaving on open or pus-filled spots. Resume gently when skin is intact, or ask a clinician about alternatives.",
      },
      {
        question: "Do oil cleansers prevent ingrowns?",
        answer:
          "Cleansing helps comfort, but technique and reduced irritation matter more than any single cleanser claim.",
      },
    ],
  },
];
