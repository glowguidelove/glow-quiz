import type { Guide } from "@/data/guides";
import {
  amazonUrl,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_FOAMING = amazonUrl("B00NQ3463K");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_PM = amazonUrl("B00365DABC");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_SQUALANE = amazonUrl("B0719WNNK4");
const ELTAMD = amazonUrl("B002MSN3QQ");
const ELTAMD_DERM = dermstoreSearchLink("EltaMD UV Clear SPF 46");
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const UNSEEN_AMZ = amazonUrl("B0DPNL864S");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const LRP_CICAPLAST = amazonUrl("B0060OUV5Y");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const CERAVE_SA = amazonUrl("B07WL7WV52");
const AMLACTIN = amazonUrl("B07BRQC5XZ");
const LANEIGE_LIP = dermstoreSearchLink("Laneige Lip Sleeping Mask");

const DISCLOSURE =
  "Affiliate disclosure: product links may earn us a commission through Amazon Associates (tag glowguidelove-20), Paula's Choice (CJ), and Supergoop or Dermstore (Rakuten). The price you pay stays the same.";

/** Environment / lifestyle situation guides. */
export const situationGuides: Guide[] = [
  {
    slug: "skincare-for-hard-water",
    title: "Skincare for hard water",
    description:
      "How hard water affects skin, what to change in your cleanser and moisturizer, and simple habits that reduce mineral film without a ten-step routine.",
    eyebrow: "By situation",
    intro:
      "Hard water leaves a mineral film that can make cleansers feel squeaky, moisturizers pill, and sensitive skin sting more than usual. You do not need a spa filter overnight — you need a gentler cleanse, thorough but short rinsing, and a moisturizer that reseals the barrier. Use the [routine builder](/tools/routine-builder) to keep order simple, and see [skin barrier repair](/guides/skin-barrier-repair-routine) if products already burn.",
    sections: [
      {
        heading: "What hard water does to skin",
        paragraphs: [
          "Calcium and magnesium in hard water bind with cleanser residue. That film can feel tight even when you did not over-exfoliate.",
          "Soapier cleansers often feel worse; cream or non-foaming washes usually rinse cleaner on mineral-heavy water.",
          "If your face feels coated after washing, the water — not only the brand — may be part of the story.",
        ],
      },
      {
        heading: "Routine adjustments",
        paragraphs: [
          `Switch to a gentle, low-foam cleanser: CeraVe Hydrating Facial Cleanser ([Amazon](${CERAVE_HYDRATING})) or Vanicream Gentle Facial Cleanser ([Amazon](${VANICREAM})).`,
          "Keep showers lukewarm and short on the face. Hot water plus hard water is a fast path to tightness.",
          `Moisturize on damp skin within a minute. CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})) or CeraVe PM ([Amazon](${CERAVE_PM})) are straightforward sealers.`,
          `A hydrating serum on damp skin can help before cream — The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([Amazon](${TO_HA})).`,
          "Pause strong acids and retinoids until the tight feeling settles, then reintroduce with the [ingredient checker](/tools/ingredient-checker).",
        ],
      },
      {
        heading: "Optional extras that actually help",
        paragraphs: [
          "A shower filter is optional. It can help some households; it is not a cure-all and quality varies.",
          "Micellar water or a wipe-off first cleanse can reduce how long foaming surfactants sit on hard-water skin — rinse afterward if your skin allows.",
          "Humidifiers help indoor air; they do not soften tap water. See [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Calm sensitive path",
        blurb: "When hard water and reactivity show up together.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "Dry-skin path",
        blurb: "Richer moisture when mineral film leaves you tight.",
      },
    ],
    relatedGuides: [
      {
        slug: "skincare-for-dry-heated-apartments",
        label: "Skincare for dry heated apartments",
      },
      {
        slug: "skin-barrier-repair-routine",
        label: "Skin barrier repair routine",
      },
      {
        slug: "best-gentle-cleanser-for-sensitive-skin",
        label: "Best gentle cleanser for sensitive skin",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare for dry skin",
      },
      { slug: "best-cerave-products-for-dry-skin", label: "Best CeraVe for dry skin" },
      { slug: "keratosis-pilaris-routine", label: "Keratosis pilaris routine" },
      { slug: "best-drugstore-skincare-in-canada", label: "Best drugstore skincare in Canada" },
    ],
    faqs: [
      {
        question: "Can hard water cause acne?",
        answer:
          "It more often causes tightness and irritation that disrupt the barrier. Congestion can follow if you compensate with heavy occlusives or harsh scrubs.",
      },
      {
        question: "Should I use a clarifying shampoo on my face?",
        answer:
          "No. Keep facial cleansers face-appropriate. Clarifying hair products are the wrong pH and surfactants for skin.",
      },
      {
        question: "Do I need a whole new routine?",
        answer:
          "Usually not. Swap cleanser texture, shorten rinse time with hot water, and moisturize on damp skin before you rebuild actives.",
      },
    ],
  },
  {
    slug: "skincare-routine-for-humid-weather",
    title: "Skincare routine for humid weather",
    description:
      "A lighter morning and night routine for humid climates — gel textures, smart SPF, and how to keep actives without feeling coated.",
    eyebrow: "By situation",
    intro:
      "Humidity can make rich creams feel like a mask and sunscreen pill on sweat. The fix is lighter textures and the same order — not skipping moisturizer entirely. Build the stack in the [routine builder](/tools/routine-builder), and keep SPF every morning even when the sky looks soft.",
    sections: [
      {
        heading: "Morning in humidity",
        paragraphs: [
          `Gel or foaming cleanser if you wake oily — CeraVe Foaming Facial Cleanser ([Amazon](${CERAVE_FOAMING})) — or rinse only if you are dry-dehydrated.`,
          `Thin serum if you use one (niacinamide is a common humid-climate pick): The Ordinary Niacinamide 10% + Zinc 1% ([Amazon](${TO_NIACINAMIDE})).`,
          `Light lotion moisturizer — CeraVe PM ([Amazon](${CERAVE_PM})) — then a non-greasy SPF such as Supergoop Unseen ([Supergoop](${UNSEEN}); [Amazon](${UNSEEN_AMZ})).`,
        ],
      },
      {
        heading: "Night in humidity",
        paragraphs: [
          "Double cleanse only if sunscreen or makeup remains. Otherwise one gentle cleanse is enough.",
          `Congestion-prone? A few nights of leave-on BHA can help — Paula's Choice 2% BHA ([Paula's Choice](${PC_BHA})) — not a daily scrub.`,
          "Keep moisturizer. Skipping it often increases oil rebound. Use a lighter lotion and save heavy balms for AC rooms.",
        ],
      },
      {
        heading: "What to pause",
        paragraphs: [
          "Thick face oils under humid daytime heat.",
          "Stacking AHA, BHA, and retinoid in the same week while you are also sweating in SPF — introduce one active lane at a time.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "Oily / acne budget path",
        blurb: "Lighter textures when humidity and congestion overlap.",
      },
      {
        id: "combo-dullness-clinical",
        title: "Combination path",
        blurb: "When cheeks and T-zone disagree in sticky weather.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-lightweight-moisturizer-for-oily-skin",
        label: "Best lightweight moisturizer for oily skin",
      },
      {
        slug: "best-sunscreen-for-oily-skin",
        label: "Best sunscreen for oily skin",
      },
      {
        slug: "how-to-control-an-oily-t-zone",
        label: "How to control an oily T-zone",
      },
      {
        slug: "skincare-routine-for-travel",
        label: "Skincare routine for travel",
      },
      { slug: "best-cerave-products-for-oily-acne-prone-skin", label: "Best CeraVe for oily acne-prone skin" },
      { slug: "skincare-routine-under-50", label: "Skincare routine under $50" },
      { slug: "best-the-ordinary-products-for-acne", label: "Best The Ordinary for acne" },
      { slug: "best-cerave-products-for-dry-skin", label: "Best CeraVe for dry skin" },
      { slug: "rough-elbows-and-knees", label: "Rough elbows and knees" },
      { slug: "boxing-day-skincare-sales-2026", label: "Boxing Day skincare sales 2026" },
    ],
    faqs: [
      {
        question: "Can I skip moisturizer in humidity?",
        answer:
          "Most people should not. Use a lighter lotion. Skipping often increases oil and barrier stress.",
      },
      {
        question: "Does humidity replace drinking water for skin?",
        answer:
          "No. Humidity changes how products feel; it does not replace barrier care or SPF.",
      },
      {
        question: "Why does my sunscreen pill when I sweat?",
        answer:
          "Heavy cream under SPF, or too many layered silicones, often pills. Simplify to serum → light lotion → SPF.",
      },
    ],
  },
  {
    slug: "skincare-for-dry-heated-apartments",
    title: "Skincare for dry heated apartments",
    description:
      "Indoor heating dries skin fast — humidifier tips, richer night cream, and a short routine that stops the tight-awake cycle.",
    eyebrow: "By situation",
    intro:
      "Radiators and forced air pull water from skin overnight — including the dry, itchy feel many people blame on “winter skin.” If you wake tight in a heated apartment, fix the room and the last step of your routine before you buy another acid. Pair with [winter skincare for dry skin](/guides/winter-skincare-routine-for-dry-skin) and [winter skin barrier repair](/guides/winter-skin-barrier-repair) when stinging has already started. Zone problems that show up in the same season: [chapped lips](/guides/how-to-heal-chapped-lips-in-winter), [cracked hands](/guides/cracked-dry-hands-in-winter), [flaky skin around the nose](/guides/flaky-skin-around-the-nose), and [windburn and red cheeks](/guides/windburn-and-red-cheeks).",
    sections: [
      {
        heading: "Fix the air, then the cream",
        paragraphs: [
          "A cool-mist humidifier in the bedroom (clean it often) raises overnight comfort more than a fifth serum.",
          "Aim the vent away from your pillow if you can. Direct heat on the face overnight is a tightness machine.",
          "Keep showers lukewarm. Hot water plus dry air strips the barrier twice.",
        ],
      },
      {
        heading: "Night routine for heated rooms",
        paragraphs: [
          `Gentle cleanse: CeraVe Hydrating ([Amazon](${CERAVE_HYDRATING})) or Vanicream ([Amazon](${VANICREAM})).`,
          `Hydrating serum on damp skin ([HA serum on Amazon](${TO_HA})), then a richer cream — CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})).`,
          `Optional occlusive finish on the driest patches: squalane ([Amazon](${TO_SQUALANE})) after cream, not under daytime SPF.`,
          "Pause retinoids and acids until tightness fades, then rebuild with the [routine builder](/tools/routine-builder).",
        ],
      },
      {
        heading: "Morning still needs SPF",
        paragraphs: [
          `Even at a desk by a window: lotion + SPF. EltaMD UV Clear ([Amazon](${ELTAMD}); [Dermstore](${ELTAMD_DERM})) or CeraVe mineral if you prefer that texture ([Amazon](${CERAVE_MINERAL})).`,
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "Dry-skin path",
        blurb: "Richer moisture when heaters run all night.",
      },
      {
        id: "sensitive-redness-clean",
        title: "Sensitive path",
        blurb: "When dry air shows up as sting and flush.",
      },
    ],
    relatedGuides: [
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare for dry skin",
      },
      {
        slug: "winter-skin-barrier-repair",
        label: "Winter skin barrier repair",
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
        slug: "best-moisturizer-for-dry-skin",
        label: "Best moisturizer for dry skin",
      },
      {
        slug: "skincare-for-hard-water",
        label: "Skincare for hard water",
      },
      { slug: "skincare-routine-under-25", label: "Skincare routine under $25" },
      { slug: "best-sunscreens-you-can-buy-in-canada", label: "Best sunscreens you can buy in Canada" },
      { slug: "after-christmas-skincare-sales-2026", label: "After-Christmas skincare sales 2026" },
      { slug: "is-supergoop-unseen-sunscreen-worth-it", label: "Is Supergoop Unseen worth it?" },
      { slug: "skincare-routine-in-your-40s", label: "Skincare routine in your 40s" },
    ],
    faqs: [
      {
        question: "What humidity level should I aim for?",
        answer:
          "Many people feel better around the mid-range indoor humidity your comfort and local guidelines allow — clean the unit so you are not trading dryness for musty air.",
      },
      {
        question: "Is petroleum jelly okay on dry patches?",
        answer:
          "As a short-term occlusive on intact skin at night, yes for many people. Keep it off active dermatitis you have not had checked, and off the daytime SPF sandwich.",
      },
      {
        question: "Why do I still flake with a humidifier?",
        answer:
          "You may still need a richer leave-on cream, a gentler cleanse, or a pause on actives. Humidifiers help air; they do not replace moisturizer. For face flakes around the nose, see [flaky skin around the nose](/guides/flaky-skin-around-the-nose).",
      },
    ],
  },
  {
    slug: "skincare-routine-for-travel",
    title: "Skincare routine for travel",
    description:
      "A mini travel skincare routine that survives TSA and hotel water — cleanser, moisturizer, SPF, and one active max.",
    eyebrow: "By situation",
    intro:
      "Travel routines fail when you pack your whole shelf. Take a cleanse, moisturize, SPF core, plus at most one active you already tolerate. Decant for cabin dryness with [skin after a flight](/guides/skin-after-a-flight), rebuild order anytime in the [routine builder](/tools/routine-builder), and log open minis in the [expiry checker](/tools/expiry-checker) — see [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last) for sealed travel backups.",
    sections: [
      {
        heading: "The carry-on core",
        paragraphs: [
          `Cleanser mini or solid: CeraVe Hydrating ([Amazon](${CERAVE_HYDRATING})) or Vanicream ([Amazon](${VANICREAM})).`,
          `Moisturizer you finish: CeraVe PM ([Amazon](${CERAVE_PM})) for lighter bags, cream if you run dry.`,
          `SPF every morning of the trip — Unseen ([Supergoop](${UNSEEN}); [Amazon](${UNSEEN_AMZ})) or EltaMD ([Amazon](${ELTAMD})).`,
          "One active max (retinoid or acid), not both. Hotel stress is a bad time to stack new peels.",
        ],
      },
      {
        heading: "TSA and hotel tips",
        paragraphs: [
          "Decant into clear bottles under 100 ml / 3.4 oz for carry-on liquids. Label them so security and you can tell SPF from lotion.",
          "Hard hotel water? Keep cleanse short and moisturize on damp skin — see [skincare for hard water](/guides/skincare-for-hard-water).",
          "Skip sharing jars. Travel pots pick up sink-edge bacteria fast.",
        ],
      },
      {
        heading: "What to leave at home",
        paragraphs: [
          "Multi-acid kits, sheet-mask hauls you will not finish, and brand-new retinoids you have never patch-tested.",
          "Devices that need perfect water quality or long charge times.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Three steps that travel well.",
      },
    ],
    relatedGuides: [
      { slug: "skin-after-a-flight", label: "Skin after a flight" },
      {
        slug: "minimalist-3-step-skincare-routine",
        label: "Minimalist 3-step routine",
      },
      {
        slug: "how-long-does-unopened-skincare-last",
        label: "How long does unopened skincare last?",
      },
      {
        slug: "how-long-does-sunscreen-last",
        label: "How long does sunscreen last?",
      },
      {
        slug: "skincare-routine-for-humid-weather",
        label: "Skincare for humid weather",
      },
      {
        slug: "scarf-and-mask-irritation",
        label: "Scarf and mask irritation",
      },
    ],
    faqs: [
      {
        question: "Can I bring retinoid on a plane?",
        answer:
          "Yes in your liquids bag if the bottle is under the carry-on limit, or in checked luggage. Keep the cap tight — cabin pressure can coax leaks.",
      },
      {
        question: "Should I use sheet masks on every flight?",
        answer:
          "Optional. A cream on damp skin usually travels better than a dripping mask in a middle seat.",
      },
      {
        question: "How many products do I really need?",
        answer:
          "Three to five: cleanse, moisturize, SPF, optional active, optional lip balm. Everything else is optional weight.",
      },
    ],
  },
  {
    slug: "skin-after-a-flight",
    title: "Skin after a flight",
    description:
      "What to do for dehydrated, dull skin after flying — rehydrate, skip new actives, and ease back into your routine.",
    eyebrow: "By situation",
    intro:
      "Cabin air is dry. After landing, your job is water and seal — not a peel. Soften the barrier first, then return to actives. Neighboring guides: [skincare routine for travel](/guides/skincare-routine-for-travel) and [winter barrier repair](/guides/winter-skin-barrier-repair).",
    sections: [
      {
        heading: "Right after you land",
        paragraphs: [
          "Lukewarm cleanse or rinse. Skip scrubs and strong acids the night you land if your face feels tight.",
          `Hydrating serum on damp skin ([HA on Amazon](${TO_HA})), then moisturizer ([CeraVe cream](${CERAVE_CREAM}) or [PM lotion](${CERAVE_PM})).`,
          "Lip balm counts. Mouth breathing on planes shows up as cracked lips the next morning.",
        ],
      },
      {
        heading: "Next morning",
        paragraphs: [
          `SPF even if you feel puffy indoors — EltaMD ([Amazon](${ELTAMD})) or your usual. Travel glare and layover windows still count.`,
          "Wait 24–48 hours before reintroducing retinoid or leave-on acids if your barrier feels raw.",
          "Puffy under-eyes are often fluid and sleep, not a reason to start five new eye creams in the airport shop.",
        ],
      },
      {
        heading: "If you break out after travel",
        paragraphs: [
          "Sweat + occlusive makeup + new pillowcases are common triggers. Return to your known cleanser and one treatment — not a full reset peel kit.",
          `A familiar BHA a few nights later can help if congestion is the only leftover issue ([Paula's Choice 2% BHA](${PC_BHA})).`,
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Back to basics after the cabin.",
      },
      {
        id: "sensitive-redness-clean",
        title: "Sensitive path",
        blurb: "When landing leaves you stingy and red.",
      },
    ],
    relatedGuides: [
      {
        slug: "skincare-routine-for-travel",
        label: "Skincare routine for travel",
      },
      {
        slug: "how-to-calm-irritated-red-skin",
        label: "How to calm irritated red skin",
      },
      {
        slug: "skin-barrier-repair-routine",
        label: "Skin barrier repair routine",
      },
      {
        slug: "skincare-for-dry-heated-apartments",
        label: "Skincare for dry heated apartments",
      },
      { slug: "best-inkey-list-products-for-beginners", label: "Best Inkey List for beginners" },
      { slug: "is-cosrx-snail-mucin-worth-it", label: "Is COSRX snail mucin worth it?" },
      { slug: "best-cerave-products-for-dry-skin", label: "Best CeraVe for dry skin" },
      { slug: "perioral-dermatitis-routine", label: "Perioral dermatitis routine" },
      { slug: "best-la-roche-posay-products-for-sensitive-skin", label: "Best La Roche-Posay for sensitive skin" },
      { slug: "best-drugstore-brands-for-sensitive-skin", label: "Best drugstore brands for sensitive skin" },
    ],
    faqs: [
      {
        question: "Should I wear a sheet mask on the plane?",
        answer:
          "Only if you are comfortable. A pea of cream on damp skin is quieter and usually enough for cabin dryness.",
      },
      {
        question: "Why is my makeup separating after a flight?",
        answer:
          "Dehydration and leftover SPF layers. Cleanse, moisturize, wait, then makeup — do not stack primers on a tight face.",
      },
      {
        question: "Can I use retinol the night I land?",
        answer:
          "If your skin feels calm and that is already your schedule, yes. If you feel tight or stingy, take a moisturizer-only night.",
      },
    ],
  },
  {
    slug: "scarf-and-mask-irritation",
    title: "Scarf and mask irritation",
    description:
      "How to calm winter scarf friction and mask rub — fabric tips, barrier-first skincare, and when to pause actives.",
    eyebrow: "By situation",
    intro:
      "Wool scarves and tight masks rub the same zones every day — chin, cheeks, nose bridge. Friction plus cold air looks like acne or allergy when it is often irritant dermatitis. Soften fabric contact, simplify leave-ons, and repair the barrier. See also [how to calm irritated red skin](/guides/how-to-calm-irritated-red-skin) and [winter barrier repair](/guides/winter-skin-barrier-repair).",
    sections: [
      {
        heading: "Fabric fixes that matter",
        paragraphs: [
          "Wear a soft cotton or silk layer against skin under wool scarves.",
          "Wash new masks and scarf liners before the first wear. Sizing dye and starch irritate as much as friction.",
          "Loosen ear loops or switch to head-tie styles if the nose bridge is raw.",
        ],
      },
      {
        heading: "Skincare while the zone heals",
        paragraphs: [
          `Fragrance-free cleanse: Vanicream ([Amazon](${VANICREAM})) or CeraVe Hydrating ([Amazon](${CERAVE_HYDRATING})).`,
          `Barrier cream on the rub zones — CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})) or Toleriane-style moisturizer ([Amazon](${LRP_TOLERIANE})).`,
          "Pause retinoids, acids, and benzoyl peroxide on the rubbed areas until sting fades.",
          "SPF on exposed skin when outdoors — mineral formulas are often more comfortable on compromised spots ([CeraVe mineral SPF](${CERAVE_MINERAL})).",
        ],
      },
      {
        heading: "When to get help",
        paragraphs: [
          "Spreading rash, honey-colored crust, fever, or pain that worsens needs clinical care — not another serum.",
          "If “maskne” is true comedones along the friction line, return to your known acne routine after the barrier calms — see [acne skincare routine](/guides/acne-skincare-routine).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Sensitive / redness path",
        blurb: "When friction shows up as sting and flush.",
      },
      {
        id: "oily-acne-clinical-budget",
        title: "Acne-prone path",
        blurb: "After the rub calms, if congestion remains.",
      },
    ],
    relatedGuides: [
      {
        slug: "how-to-calm-irritated-red-skin",
        label: "How to calm irritated red skin",
      },
      {
        slug: "winter-skin-barrier-repair",
        label: "Winter skin barrier repair",
      },
      {
        slug: "windburn-and-red-cheeks",
        label: "Windburn and red cheeks",
      },
      {
        slug: "flaky-skin-around-the-nose",
        label: "Flaky skin around the nose",
      },
      {
        slug: "skincare-routine-for-rosacea-prone-skin",
        label: "Skincare for rosacea-prone skin",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free sensitive routine",
      },
    ],
    faqs: [
      {
        question: "Is scarf rash the same as acne?",
        answer:
          "Not always. Friction and heat can look bumpy. If lesions are true comedones, treat acne after the barrier settles; if it is raw and stingy, prioritize repair first.",
      },
      {
        question: "Can I use acne patches under a mask?",
        answer:
          "Hydrocolloid patches can reduce friction on a single spot for some people. Skip if the whole zone is open and weeping.",
      },
      {
        question: "Should I exfoliate the rubbed area?",
        answer:
          "No while it stings. Exfoliation on friction dermatitis usually worsens it.",
      },
    ],
  },
  {
    slug: "how-to-heal-chapped-lips-in-winter",
    title: "How to heal chapped lips in winter",
    description:
      "How to heal chapped lips in winter: stop licking, use a plain occlusive seal, pick a gentler daytime balm, and know when cracked corners need a clinician.",
    eyebrow: "By situation",
    intro:
      "Chapped winter lips are usually water loss plus habit — cold air, indoor heat, and licking that strips the seal as soon as you make one. Heal with a boring occlusive routine, not a minty tingle stick. Pair with [winter skincare for dry skin](/guides/winter-skincare-routine-for-dry-skin), [winter skin barrier repair](/guides/winter-skin-barrier-repair), and [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments) when the rest of your face feels tight too. Take the [quiz](/quiz) if you want a matched face routine once lips calm down.",
    sections: [
      {
        heading: "Why lips crack in winter",
        paragraphs: [
          "Lips have a thinner barrier and almost no oil glands, so cold outdoor air and heated indoor air dry them faster than cheeks.",
          "Licking feels soothing for a second and then evaporates, leaving lips drier. Flavored or menthol balms can keep a sting-and-reapply loop going.",
          "Actives that drift onto the lip line (retinoids, strong acids) make peeling worse. Keep them off the vermilion border while you heal.",
        ],
      },
      {
        heading: "A simple heal-and-seal routine",
        paragraphs: [
          "Day: blot, do not scrub. Apply a plain seal after every wash and before you go outside. Reapply after coffee or meals.",
          `Night: a thicker occlusive layer. Laneige Lip Sleeping Mask is a jelly overnight option if you like a dedicated lip mask ([search Dermstore](${LANEIGE_LIP})). Prefer fragrance-free? Use The Ordinary 100% Plant-Derived Squalane as a thin oil seal ([Amazon](${TO_SQUALANE})) or dab La Roche-Posay Cicaplast Balm B5 on dry lip edges ([Amazon](${LRP_CICAPLAST})).`,
          `If the skin around the mouth is also flaky, seal that zone with CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})) — same idea as the [Laneige Lip Sleeping Mask dupe](/dupes/laneige-lip-sleeping-mask-dupe) page.`,
          "Skip peeling lip masks, toothbrushes, and sugar scrubs on cracked skin. Dead flakes fall off when the barrier is sealed — they do not need sanding.",
        ],
      },
      {
        heading: "Habits that keep lips cracked",
        paragraphs: [
          "Breathing through your mouth on walks, flights, or while sleeping — reapply balm before you head out and keep a tube by the bed.",
          "Matte long-wear lip color on already cracked lips. Wait until the surface is comfortable, or wear balm underneath and blot.",
          "Borrowing harsh hand soap near the mouth, then wondering why the lip line stings. Wash with lukewarm water and re-seal.",
        ],
      },
      {
        heading: "See a doctor if…",
        paragraphs: [
          "Lips bleed, crust with honey-colored scabs, or stay cracked for weeks despite a plain occlusive routine.",
          "Painful cracks at the corners of the mouth that will not heal — that pattern can need clinical care, not another balm.",
          "Swelling, spreading rash, or sores that look infected. This guide is general skincare information, not a diagnosis.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "Dry-skin path",
        blurb: "When winter dryness hits lips and face together.",
      },
      {
        id: "sensitive-redness-clean",
        title: "Sensitive path",
        blurb: "When the lip line stings and flushes easily.",
      },
    ],
    relatedGuides: [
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
        slug: "skincare-for-dry-heated-apartments",
        label: "Skincare for dry heated apartments",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare for dry skin",
      },
      {
        slug: "winter-skin-barrier-repair",
        label: "Winter skin barrier repair",
      },
      {
        slug: "is-laneige-lip-sleeping-mask-worth-it",
        label: "Is Laneige Lip Sleeping Mask worth it?",
      },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay for dry skin",
      },
    ],
    faqs: [
      {
        question: "Should I exfoliate chapped lips?",
        answer:
          "Not while they are cracked or bleeding. Seal first. Gentle flakes can be wiped with a damp cloth after a few days of occlusion — skip sugar scrubs.",
      },
      {
        question: "Is a tingling balm healing my lips?",
        answer:
          "Usually no. Menthol and strong flavor can feel “working” while they keep irritation going. Prefer bland seals until comfortable.",
      },
      {
        question: "Can I use face moisturizer on my lips?",
        answer:
          "A plain cream can help the lip edges. Very thin lip skin often still wants an oil or balm seal on top so the cream does not evaporate in dry air.",
      },
    ],
  },
  {
    slug: "cracked-dry-hands-in-winter",
    title: "Cracked, dry hands in winter",
    description:
      "How to heal cracked, dry hands in winter: lukewarm washing, cream-on-damp-skin, overnight occlusive gloves, and when bleeding cracks need a clinician.",
    eyebrow: "By situation",
    intro:
      "Winter hand cracks come from cold air, indoor heat, and repeated soap-and-water cycles that strip the barrier faster than a thin lotion can replace it. Fix wash habits and seal on damp skin before you buy a tenth “repair” cream. Neighboring guides: [winter skincare for dry skin](/guides/winter-skincare-routine-for-dry-skin), [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments), and [rough elbows and knees](/guides/rough-elbows-and-knees) for the same soak-and-seal logic on thicker skin. Take the [quiz](/quiz) for a face routine once hands are not stealing all your cream.",
    sections: [
      {
        heading: "What makes winter hands crack",
        paragraphs: [
          "Frequent hand washing and alcohol sanitizer remove lipids. Cold wind and heaters finish the job.",
          "Hot water feels nice and then leaves knuckles chalky. Lukewarm rinses plus cream within a minute work better.",
          "Skipping cream after every wash — not only at bedtime — is the usual reason overnight ointments never catch up.",
        ],
      },
      {
        heading: "Daytime hand repair",
        paragraphs: [
          "Wash with a gentle, fragrance-light cleanser when you can. Face-friendly options like Vanicream Gentle Facial Cleanser ([Amazon](${VANICREAM})) or CeraVe Hydrating Facial Cleanser ([Amazon](${CERAVE_HYDRATING})) work at the sink if bar soap leaves you tight.",
          `Pat damp, then apply CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})) or La Roche-Posay Cicaplast Balm B5 on the worst knuckles ([Amazon](${LRP_CICAPLAST})).`,
          `If texture on the backs of hands is sandpaper-rough (not open and bleeding), a leave-on lactic or SA body cream a few nights a week can help — AmLactin Daily Moisturizing Lotion ([Amazon](${AMLACTIN})) or CeraVe SA Smoothing Cream ([Amazon](${CERAVE_SA})) — then seal with plain cream. Stop if stinging lasts.`,
          "Keep a tube at every sink you use. One tube by the bed is not enough in January.",
        ],
      },
      {
        heading: "Overnight occlusion that actually works",
        paragraphs: [
          "Apply a thicker layer of cream or Cicaplast before sleep. Cotton gloves over cream lock moisture in better than cream alone.",
          `Optional thin squalane on top of cream for very dry cuticles ([Amazon](${TO_SQUALANE})).`,
          "Gloves outdoors matter as much as cream. Bare knuckles in wind undo an hour of repair.",
        ],
      },
      {
        heading: "See a doctor if…",
        paragraphs: [
          "Cracks bleed, weep, or show honey-colored crust — possible infection or deeper dermatitis, not just dry skin.",
          "Itchy, scaly patches that spread up the wrists or do not improve after two weeks of gentle sealing may be eczema that needs clinical care.",
          "Painful fissures that keep reopening despite overnight occlusion. This is general information, not a treatment plan.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "Dry-skin path",
        blurb: "When hands and face both need richer winter seals.",
      },
    ],
    relatedGuides: [
      {
        slug: "how-to-heal-chapped-lips-in-winter",
        label: "How to heal chapped lips in winter",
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
        slug: "skincare-for-dry-heated-apartments",
        label: "Skincare for dry heated apartments",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare for dry skin",
      },
      {
        slug: "winter-skin-barrier-repair",
        label: "Winter skin barrier repair",
      },
      {
        slug: "rough-elbows-and-knees",
        label: "Rough elbows and knees",
      },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay for dry skin",
      },
    ],
    faqs: [
      {
        question: "Is hand sanitizer always bad in winter?",
        answer:
          "It is useful when you need it. Follow with cream when you can, and prefer gentle washing plus moisturizer when soap and water are available.",
      },
      {
        question: "Can I use face cream on my hands?",
        answer:
          "Yes. A ceramide cream you already own is better than nothing. Keep a larger body-size tub by the sink so you do not ration a face jar.",
      },
      {
        question: "Do I need a special cracked-hand ointment?",
        answer:
          "A thick cream plus overnight occlusion helps most people. If fissures still bleed after consistent sealing, see a clinician instead of collecting more jars.",
      },
    ],
  },
  {
    slug: "flaky-skin-around-the-nose",
    title: "Flaky skin around the nose",
    description:
      "How to calm flaky skin around the nose in winter: gentler cleanse, richer cream on the creases, pause acids, and when persistent flakes need a clinician.",
    eyebrow: "By situation",
    intro:
      "Flakes beside the nostrils are a classic dry-air and over-exfoliation zone — the skin is thin, moves when you smile, and catches leftover cleanser. Fix the crease with seal and fewer actives before you assume you need a stronger peel. See also [winter skin barrier repair](/guides/winter-skin-barrier-repair), [scarf and mask irritation](/guides/scarf-and-mask-irritation), and [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments). Take the [quiz](/quiz) when you want a calm full-face match.",
    sections: [
      {
        heading: "Why the nose area flakes first",
        paragraphs: [
          "The sides of the nose trap cleanser residue and then dry in heated rooms. Rubbing with tissues when you have a cold makes it worse.",
          "Retinoids and leave-on acids often show peeling at the nasolabial folds first. That is usually overuse, not proof you need a stronger product.",
          "Mask and scarf friction across the nose bridge adds irritant dermatitis on top of dryness — soften fabric contact while you heal.",
        ],
      },
      {
        heading: "Calm the crease without a peel",
        paragraphs: [
          `Switch to a gentle cleanse: CeraVe Hydrating Facial Cleanser ([Amazon](${CERAVE_HYDRATING})) or Vanicream ([Amazon](${VANICREAM})). Rinse thoroughly around the nostrils.`,
          `On damp skin, press a richer cream into the flaky zone — CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})) or La Roche-Posay Toleriane Double Repair ([Amazon](${LRP_TOLERIANE})). Spot-seal angry patches with Cicaplast Balm B5 ([Amazon](${LRP_CICAPLAST})).`,
          `Optional hydrating serum on damp skin before cream once stinging eases: The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([Amazon](${TO_HA})).`,
          "Pause retinoids, BHA, and glycolic on the flaky zone until the skin feels smooth for several days. Congestion can wait; cracks cannot.",
        ],
      },
      {
        heading: "What not to do",
        paragraphs: [
          "Do not scrub flakes off with a brush or washcloth every morning. You are removing barrier you still need.",
          "Do not stack a new “soothing” acid toner because the flakes look dull. Moisture and a pause usually move the needle more.",
          "Do not assume every nose flake is fungal or seborrheic disease from a photo — but do get checked if grease-scale flakes keep returning with redness.",
        ],
      },
      {
        heading: "See a doctor if…",
        paragraphs: [
          "Flaking comes with stubborn greasy scale, yellow crust, or spreading redness that cream does not calm in a week or two.",
          "You suspect eczema, perioral dermatitis, or a rash that worsens with thick occlusives — those patterns need clinical care. See also [perioral dermatitis routine](/guides/perioral-dermatitis-routine) for a related zone guide.",
          "Bleeding cracks, swelling, or pain. This page is general dry-skin care, not a diagnosis.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Sensitive path",
        blurb: "When the nose crease stings and flakes together.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "Dry-skin path",
        blurb: "When winter dryness shows up as nasal folds first.",
      },
    ],
    relatedGuides: [
      {
        slug: "how-to-heal-chapped-lips-in-winter",
        label: "How to heal chapped lips in winter",
      },
      {
        slug: "cracked-dry-hands-in-winter",
        label: "Cracked dry hands in winter",
      },
      {
        slug: "windburn-and-red-cheeks",
        label: "Windburn and red cheeks",
      },
      {
        slug: "winter-skin-barrier-repair",
        label: "Winter skin barrier repair",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare for dry skin",
      },
      {
        slug: "scarf-and-mask-irritation",
        label: "Scarf and mask irritation",
      },
      {
        slug: "skincare-for-dry-heated-apartments",
        label: "Skincare for dry heated apartments",
      },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay for dry skin",
      },
      {
        slug: "perioral-dermatitis-routine",
        label: "Perioral dermatitis routine",
      },
    ],
    faqs: [
      {
        question: "Is flaky skin around the nose always dry skin?",
        answer:
          "Often in winter, yes — especially with heaters and strong actives. Persistent greasy scale with redness can be a different pattern that needs a clinician.",
      },
      {
        question: "Can I keep using retinol if only my nose peels?",
        answer:
          "Use less product and keep it off the crease, or drop frequency until the zone is comfortable. Peeling at the folds is a common overuse signal.",
      },
      {
        question: "Should I put oil only on the flakes?",
        answer:
          "A cream seal on damp skin is enough for many people. A thin oil or balm on top of cream at night can help stubborn patches — avoid heavy oils if that zone congests easily.",
      },
    ],
  },
  {
    slug: "windburn-and-red-cheeks",
    title: "Windburn and red cheeks from the cold",
    description:
      "How to calm windburn and red cheeks from cold weather: barrier cream, mineral SPF, fewer actives, fabric tips, and when lasting redness needs a clinician.",
    eyebrow: "By situation",
    intro:
      "Windburn is irritated, dehydrated skin after cold wind and low humidity — cheeks look flushed, tight, and sometimes hot to the touch. Treat it like a barrier flare, not a reason to peel. Pair with [winter skin barrier repair](/guides/winter-skin-barrier-repair), [how to calm irritated red skin](/guides/how-to-calm-irritated-red-skin), and [scarf and mask irritation](/guides/scarf-and-mask-irritation). For indoor heat that keeps cheeks tight overnight, see [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments). Take the [quiz](/quiz) for a gentle matched set when the flush settles.",
    sections: [
      {
        heading: "What windburn feels like",
        paragraphs: [
          "Cheeks feel tight, look blotchy red, and sting when you apply products that usually feel fine.",
          "It often shows up after outdoor cold plus indoor heat the same day. UV still counts on bright snow days even when the air is freezing.",
          "Rosacea-prone skin can look similar. If redness is a long-term pattern with triggers beyond weather, use the rosacea-prone guides and see a clinician for persistent facial redness.",
        ],
      },
      {
        heading: "Calm routine after cold wind",
        paragraphs: [
          `Gentle cleanse only — Vanicream ([Amazon](${VANICREAM})) or CeraVe Hydrating ([Amazon](${CERAVE_HYDRATING})). Skip foaming gels and scrubs until the sting fades.`,
          `Ceramide cream on damp skin: CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})) or Toleriane Double Repair ([Amazon](${LRP_TOLERIANE})). Spot-soothe with Cicaplast Balm B5 ([Amazon](${LRP_CICAPLAST})).`,
          `Daytime outdoors: mineral or comfortable SPF on exposed cheeks — CeraVe Hydrating Mineral Sunscreen SPF 30 ([Amazon](${CERAVE_MINERAL})) or EltaMD UV Clear if you already tolerate it ([Amazon](${ELTAMD}); [Dermstore](${ELTAMD_DERM})).`,
          "Pause retinoids, vitamin C, and leave-on acids on red zones for several days. Restart one familiar product when cream alone feels soothing.",
        ],
      },
      {
        heading: "Prevention for the next cold walk",
        paragraphs: [
          "Apply cream (and SPF if it is daytime) before you go out. Wind on bare, damp-washed cheeks is a flush machine.",
          "Wear a soft scarf layer that does not rub freshly moisturized cheeks raw — see [scarf and mask irritation](/guides/scarf-and-mask-irritation).",
          "Come inside, avoid a blasting hot shower on the face, and re-seal with cream. Heat plus windburn keeps the barrier stressed.",
        ],
      },
      {
        heading: "See a doctor if…",
        paragraphs: [
          "Redness, pain, or swelling worsens after 48 hours of gentle care, or skin blisters.",
          "You get recurrent facial flushing with bumps that may be rosacea — weather care helps comfort but does not replace medical evaluation.",
          "Open cracks bleed or look infected. This guide is supportive skincare, not emergency or dermatology care.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Sensitive / redness path",
        blurb: "When cold wind leaves cheeks stingy and flushed.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "Dry-skin path",
        blurb: "When windburn shows up with tight, flaky dryness.",
      },
    ],
    relatedGuides: [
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
        slug: "winter-skin-barrier-repair",
        label: "Winter skin barrier repair",
      },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare for dry skin",
      },
      {
        slug: "how-to-calm-irritated-red-skin",
        label: "How to calm irritated red skin",
      },
      {
        slug: "scarf-and-mask-irritation",
        label: "Scarf and mask irritation",
      },
      {
        slug: "skincare-for-dry-heated-apartments",
        label: "Skincare for dry heated apartments",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay for sensitive skin",
      },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe for dry skin",
      },
      {
        slug: "skincare-routine-for-rosacea-prone-skin",
        label: "Skincare for rosacea-prone skin",
      },
    ],
    faqs: [
      {
        question: "Is windburn the same as sunburn?",
        answer:
          "Not exactly. Windburn is mostly irritation and barrier stress from cold, dry air and wind. Bright snow days still add UV, so SPF on exposed skin still matters.",
      },
      {
        question: "Can I use niacinamide on windburned cheeks?",
        answer:
          "Only if it does not sting. When cheeks are hot and tight, stick to cleanser, cream, and SPF until comfortable again.",
      },
      {
        question: "Should I exfoliate the flaky redness away?",
        answer:
          "No. Exfoliation on wind-irritated skin usually prolongs redness. Seal and wait.",
      },
    ],
  },
];
