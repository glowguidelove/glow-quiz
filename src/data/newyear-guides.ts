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
    title: "New year skincare reset 2027",
    description:
      "January 2027 new year skincare routine: strip to cleanser, cream, and SPF, pause stacked actives for 1–2 weeks, then rebuild one product at a time.",
    eyebrow: "Seasonal reset",
    intro:
      "A new year skincare reset for January 2027 is not a ten-step makeover. It is a short pause so you can see what your skin actually needs after months of product stacking, holiday travel, and “new shelf” shopping. Keep mornings and nights boring for one to two weeks, then add back one bottle you already tolerate. Start with the free [quiz](/quiz) for a matched calm set, sort what you already own in the [routine builder](/tools/routine-builder), and browse other free helpers on [tools](/tools). Pair this page with the printable [7-Day Glow Reset](/free-guide) if you want a checklist week. It is general information from GlowGuide, not a diagnosis.",
    sections: [
      {
        heading: "Why reset instead of overhaul in January 2027",
        paragraphs: [
          "Holiday travel, late nights, dry cabin air, and “new year new shelf” shopping often arrive together. Your face cannot tell which bottle caused the sting if you changed five things in a week. January search interest for a new year skincare routine spikes for a reason: people want a clean baseline, not another haul.",
          "A reset gives you that baseline: gentle cleanse, moisture, sunscreen. When skin feels calm again, you reintroduce actives on purpose. If products burn, flake, or flush, prioritize barrier calm first — see [skin barrier repair routine](/guides/skin-barrier-repair-routine), [winter skin barrier repair](/guides/winter-skin-barrier-repair), and [how to calm irritated red skin](/guides/how-to-calm-irritated-red-skin).",
          "If the main leftover issue is dullness after late nights rather than sting, read [post-holiday skin recovery](/guides/post-holiday-skin-recovery) and [how to fix dull skin](/guides/how-to-fix-dull-skin) after your quiet week. A reset is the pause; those pages are the rebuild and the dullness plan.",
        ],
      },
      {
        heading: "Week-by-week reset plan",
        paragraphs: [
          "Use this four-week outline as a calendar, not a contest. Stay longer in week one if products still sting. Move faster only if moisturizer alone already feels comfortable.",
        ],
        table: {
          caption:
            "January 2027 new year skincare reset calendar. AM and PM stay short until the barrier feels quiet.",
          headers: ["Week", "Morning", "Night", "Goal"],
          rows: [
            [
              "1 — Strip back",
              "Rinse or gentle cleanse → cream → SPF 30+",
              "Gentle cleanse → cream only",
              "Stop sting; find a baseline",
            ],
            [
              "2 — Hold calm",
              "Same three steps",
              "Same; optional damp-skin hydrator under cream",
              "Confirm cream feels soothing",
            ],
            [
              "3 — One add-back",
              "Optional familiar serum AM",
              "Or one familiar night active 2×/week",
              "Judge one bottle only",
            ],
            [
              "4 — Decide",
              "Keep what worked",
              "Add a second active only if week 3 was quiet",
              "Build a sustainable shelf",
            ],
          ],
        },
      },
      {
        heading: "AM / PM reset routine",
        paragraphs: [
          "Morning: rinse or use a gentle cleanser if you feel oily, apply a simple moisturizer on damp skin, then broad-spectrum SPF 30+. That is the whole AM list for week one.",
          "Night: cleanse once to remove sunscreen and the day. Moisturize. Skip retinoids, acids, strong vitamin C, and scrubs until the sting settles.",
        ],
        table: {
          caption:
            "Boring on purpose. Empty treatment slots mean skip — do not fill them with new “soothing” serums in week one.",
          headers: ["Step", "Morning", "Night", "Notes"],
          rows: [
            [
              "1. Cleanse",
              "Water rinse or gentle wash",
              "Gentle cleanser once",
              "Skip squeaky foams while reactive",
            ],
            [
              "2. Treat",
              "None in week 1–2",
              "None in week 1–2",
              "One familiar add from week 3",
            ],
            [
              "3. Moisturize",
              "Simple cream on damp skin",
              "Same cream; slightly more if tight",
              "Cream before new serums",
            ],
            [
              "4. SPF",
              "Broad-spectrum SPF 30+",
              "—",
              "Reset removes extras, not sun protection",
            ],
          ],
        },
      },
      {
        heading: "Product direction for the quiet weeks",
        paragraphs: [
          `Example gentle wash: CeraVe Hydrating Facial Cleanser ([shop on Amazon](${CERAVE_HYDRATING})) or Vanicream Gentle Facial Cleanser ([shop on Amazon](${VANICREAM})).`,
          `Example moisture: CeraVe PM Facial Moisturizing Lotion for lighter skin ([shop on Amazon](${CERAVE_PM})) or CeraVe Moisturizing Cream for drier cheeks ([shop on Amazon](${CERAVE_CREAM})). La Roche-Posay Toleriane Double Repair is another calm cream option ([shop on Amazon](${LRP_TOLERIANE})).`,
          `Example SPF: EltaMD UV Clear Broad-Spectrum SPF 46 ([shop on Amazon](${ELTAMD}); [search Dermstore](${ELTAMD_DERM})) or Supergoop Unseen Sunscreen SPF 50 if you like a clear finish ([shop on Supergoop](${UNSEEN}); [also on Amazon](${UNSEEN_AMZ})).`,
          "Sort the bottles you keep in the [routine builder](/tools/routine-builder). Paste mystery holiday samples into the [pore-clogging checker](/tools/pore-clogging-checker) before you rebuy them. Check active pairs in the [ingredient checker](/tools/ingredient-checker) before you restack.",
        ],
      },
      {
        heading: "What to stop or pause",
        paragraphs: [
          "Multi-acid peel kits, daily scrubs, and “detox” masks that leave skin raw.",
          "Starting retinol, strong vitamin C, and a new BHA in the same week. If you already use a retinoid and the barrier is quiet, you can keep a familiar pace — but January is a poor time to debut a stronger percentage. See [how to start a retinol routine](/guides/retinol-routine-for-beginners) before you climb.",
          "Throwing out a working moisturizer because a trend says gels only. Texture is seasonal — dry heaters often need cream. For cold-weather dryness without a full barrier emergency, use [winter skincare routine for dry skin](/guides/winter-skincare-routine-for-dry-skin).",
          "Fragrance-heavy “calming” oils stacked on top of three new serums. Fewer bottles make troubleshooting possible.",
        ],
      },
      {
        heading: "Short ingredient explainer for the reset shelf",
        paragraphs: [
          "Ceramides are lipids that help the outer skin hold water and keep irritants out. A ceramide cream is the usual winter and reset moisturizer, not a trendy optional serum. See [best ceramide moisturizer for sensitive skin](/guides/best-ceramide-moisturizer-for-sensitive-skin) when cream shopping is the whole question.",
          "Glycerin is a simple humectant that pulls water into the outer skin. It shows up in many drugstore creams and cleansers. It is useful during a reset because it hydrates without asking the barrier to tolerate a strong active.",
          "Panthenol (provitamin B5) is a soothing humectant common in recovery formulas. It supports comfort while you keep the routine short; it is not a reason to buy five new “repair” bottles at once.",
          "Petrolatum is an occlusive. A thin layer over cream on the driest patches at night can slow water loss. Keep it targeted if you are congestion-prone. It does not replace a ceramide cream for barrier rebuild.",
          "Niacinamide at a modest strength is a common first add-back once cream alone feels comfortable — for example The Ordinary Niacinamide 10% + Zinc 1% ([shop on Amazon](" +
            TO_NIACINAMIDE +
            ")). On a stinging barrier, even 10% can burn; buffer with moisturizer or wait another week.",
          "Pause retinoids and leave-on acids (AHA, BHA, strong vitamin C) while moisturizer stings or flakes spread. Restart one familiar product after several quiet days — not a new haul. A damp-skin hydrator such as The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([shop on Amazon](" +
            TO_HA +
            ")) can return under cream once sting eases; seal it, especially in dry heated rooms — see [how to use hyaluronic acid on dry skin](/guides/how-to-use-hyaluronic-acid-on-dry-skin).",
        ],
      },
      {
        heading: "Canada and US winter notes",
        paragraphs: [
          "Forced-air heat in US apartments and dry Canadian winters both pull water from the outer skin overnight. A cream that felt fine in October can feel thin by mid-January. Thicken the night cream before you buy a new active.",
          "Cold outdoor air plus indoor heat is a classic barrier stress pattern from Toronto to Minneapolis. Soft scarves matter as much as serum choice — friction on freshly moisturized cheeks looks like flaking. See [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments) when radiators are the main villain.",
          "If you cross the border for shopping trips, keep the same cleanser and cream you already tolerate. New fragrance minis from a mall are a poor week-one reset experiment.",
        ],
      },
      {
        heading: "Signs the barrier is damaged — and when to see a doctor",
        paragraphs: [
          "Tightness that returns minutes after cream, stinging from products that used to feel fine, lingering redness, and sudden reactivity are common barrier-stress signs. Flaking that spreads when you add acids is another.",
          "Stay on the quiet routine longer if those signs are present. Full barrier rebuild can take several weeks — see [skin barrier repair routine](/guides/skin-barrier-repair-routine).",
          "See a clinician for painful cracking that bleeds, spreading rash, eye-area swelling, fever, or symptoms that worsen after a week of basics. GlowGuide cannot diagnose eczema, infection, or allergic contact dermatitis.",
        ],
      },
      {
        heading: "How to add products back",
        paragraphs: [
          "Week three: add one product you already know, not a brand-new haul. Give it several days before judging.",
          "A modest niacinamide or hydrating serum is a common first add once the barrier feels quiet. Leave-on acids and retinoids wait until moisturizer alone feels comfortable. If congestion is the only leftover issue, a leave-on BHA a few nights a week can return later — see [best BHA exfoliant for beginners](/guides/best-bha-exfoliant-for-beginners) and Paula's Choice 2% BHA Liquid Exfoliant ([shop Paula's Choice](" +
            PC_BHA +
            ")).",
          "Prefer a [minimalist 3-step skincare routine](/guides/minimalist-3-step-skincare-routine) as your default shelf after the reset. Use [skin cycling for beginners](/guides/skin-cycling-routine-for-beginners) only after the quiet weeks, if you want a structured active calendar.",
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
      {
        slug: "skincare-for-dry-heated-apartments",
        label: "Skincare for dry heated apartments",
      },
    ],
    faqs: [
      {
        question: "How long should a new year skincare reset last in 2027?",
        answer:
          "Most people need one to two calm weeks. Stay longer if products still sting. Full barrier rebuild can take several weeks — see the barrier repair guide.",
      },
      {
        question: "Do I stop sunscreen during a reset?",
        answer:
          "No. SPF stays every morning. A reset removes extras, not sun protection.",
      },
      {
        question: "What is a simple new year skincare routine after the reset?",
        answer:
          "Cleanser, moisturizer, and SPF are enough for many people. Add one familiar serum or active only after the quiet weeks feel comfortable.",
      },
      {
        question: "Where is the 7-Day Glow Reset PDF?",
        answer:
          "Take the quiz, then use the email signup for the free printable, or visit the free guide page.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Spreading rash, pain, or sudden severe breakouts need a clinician. GlowGuide offers routine and shopping guidance only.",
      },
    ],
  },
  {
    slug: "post-holiday-skin-recovery",
    title: "Post-holiday skin recovery",
    description:
      "Skin reset after holidays and travel: a 3–7 day post holiday skin plan, what to pause, barrier signs, and when dullness needs sleep—not a peel.",
    eyebrow: "Seasonal recovery",
    intro:
      "Post-holiday skin recovery is about undoing stress, not punishing your face with a peel. Late nights, alcohol, salty food, dry cabin air, and skipped SPF stack up after December travel and parties. This January 2027 guide covers a short recovery week you can reuse after any busy stretch. Start with the [quiz](/quiz) if you want a matched routine, map your kit in the [routine builder](/tools/routine-builder), and keep the [7-Day Glow Reset](/free-guide) nearby for a printable calm week. Browse other free helpers on [tools](/tools). GlowGuide content is general information, not a diagnosis.",
    sections: [
      {
        heading: "What holidays do to skin",
        paragraphs: [
          "Sleep debt and alcohol can leave skin looking dull and dehydrated. That is often water and barrier stress, not a reason to buy three brightening serums at once. A skin reset after holidays usually starts with sleep, water, and a short routine — not a multi-acid kit.",
          "Rich meals and travel snacks do not “clog pores from the inside” in a simple way, but stress, touching your face, and inconsistent cleansing do show up as congestion for many people.",
          "Airplane air and hotel heat pull moisture out of the outer skin. Pack a cream, not only a mist. For packing and cabin tips, see [skincare routine for travel](/guides/skincare-routine-for-travel).",
        ],
      },
      {
        heading: "Three-to-seven-day recovery plan",
        paragraphs: [
          "Use days 1–3 to stop the damage and days 4–7 to decide whether one familiar active can return. If sting is the main leftover, stay on basics longer and read [winter skin barrier repair](/guides/winter-skin-barrier-repair).",
        ],
        table: {
          caption:
            "Post holiday skin recovery calendar. Keep mornings and nights short until comfort returns.",
          headers: ["Day", "Morning", "Night", "Focus"],
          rows: [
            [
              "1–3",
              "Gentle cleanse or rinse → hydrator on damp skin → cream → SPF",
              "Gentle cleanse → cream; optional thin ointment on cracks",
              "No new acids or retinoids",
            ],
            [
              "4–5",
              "Same core",
              "Same; judge comfort",
              "Sleep and SPF before brightening",
            ],
            [
              "6–7",
              "Optional one familiar serum if calm",
              "Optional one familiar night active 1–2× only",
              "Congestion can wait for later BHA nights",
            ],
          ],
        },
      },
      {
        heading: "AM / PM recovery routine",
        paragraphs: [
          "Keep the recovery week boring on purpose. Dullness often improves with sleep and SPF before vitamin C. Congestion can wait for a leave-on BHA a few nights later — not a scrub.",
        ],
        table: {
          caption:
            "Sample AM/PM recovery stack. Empty treatment cells mean skip.",
          headers: ["Step", "Morning", "Night", "Notes"],
          rows: [
            [
              "1. Cleanse",
              "Gentle wash or rinse",
              "Gentle cleanser once",
              "Hard hotel water: keep contact short",
            ],
            [
              "2. Hydrate",
              "HA / essence on damp skin",
              "Same if still tight",
              "Seal with cream within a minute",
            ],
            [
              "3. Treat",
              "None early week",
              "None early week",
              "One familiar add after day 4–5 if calm",
            ],
            [
              "4. Moisturize",
              "Ceramide cream",
              "Richer cream; optional ointment on cracks",
              "Cream beats a new brightening haul",
            ],
            [
              "5. SPF",
              "SPF 30+ every morning",
              "—",
              "Skipped holiday SPF is not fixed by a peel",
            ],
          ],
        },
      },
      {
        heading: "Product direction for recovery week",
        paragraphs: [
          `Cleanser options: CeraVe Hydrating Facial Cleanser ([shop on Amazon](${CERAVE_HYDRATING})) or Vanicream ([shop on Amazon](${VANICREAM})).`,
          `Hydration options: The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([shop on Amazon](${TO_HA})), The Ordinary Natural Moisturizing Factors + HA ([shop on Amazon](${TO_NMF})), or MISSHA Time Revolution The First Essence 5X if you like a watery essence step ([shop on MISSHA](${MISSHA_ESSENCE})).`,
          `Seal with La Roche-Posay Toleriane Double Repair ([shop on Amazon](${LRP_TOLERIANE})) or CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})). Very dry patches can take a thin ointment layer at night.`,
          "Check hotel samples and mystery minis in the [pore-clogging checker](/tools/pore-clogging-checker) before you keep using them. Check pairs in the [ingredient checker](/tools/ingredient-checker) before you restack brightening actives.",
        ],
      },
      {
        heading: "What to stop or pause after the holidays",
        paragraphs: [
          "New peel kits, daily scrubs, and stacking vitamin C, retinol, and a BHA in the same week “to undo December.”",
          "Fragrance-heavy hotel minis you have never used at home.",
          "Skipping moisturizer because skin looks shiny from dehydration. Shine plus tightness is often water loss — see notes in [how to fix dull skin](/guides/how-to-fix-dull-skin).",
          "If redness is the main leftover, follow [how to calm irritated red skin](/guides/how-to-calm-irritated-red-skin) before brightening. If you want a structured January pause for the whole shelf, use the [new year skincare reset 2027](/guides/new-year-skincare-reset).",
        ],
      },
      {
        heading: "Short ingredient explainer",
        paragraphs: [
          "Ceramides support the lipid matrix that keeps water in. A ceramide cream is recovery infrastructure, not a luxury upgrade.",
          "Glycerin and panthenol are common comfort humectants in recovery cleansers and creams. They help the quiet week feel wearable.",
          "Petrolatum seals cracks overnight when cream alone is not enough. Use a thin layer on the driest patches.",
          "Niacinamide can return as a first familiar serum once sting settles. Pause it if it burns on day one of recovery.",
          "Pause retinoids and leave-on acids until moisturizer feels comfortable. Restart slowly — see [how to start a retinol routine](/guides/retinol-routine-for-beginners) and [skin barrier repair routine](/guides/skin-barrier-repair-routine).",
        ],
      },
      {
        heading: "Travel, heaters, and Canada–US winter context",
        paragraphs: [
          "Cabin dryness and hotel AC mimic a dry heated apartment even when the destination is humid. Cream at night after landing beats a sheet-mask show in the airport.",
          "In Canada and the northern US, the jump from outdoor cold to indoor heat after holiday travel is hard on the barrier. Soften water contact, moisturize on damp skin, and keep SPF for window light and walks. For radiator-heavy bedrooms, see [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments).",
          "Wash pillowcases and clean phone screens if you are breakout-prone after trips. Drink water because you feel better, not because it melts blackheads. Sleep still beats a glow oil.",
          "If you land into deep winter with a stinging cream, treat that as barrier triage with [winter skin barrier repair](/guides/winter-skin-barrier-repair) rather than adding a brightening serum the same night.",
        ],
      },
      {
        heading: "Dullness vs damage after the holidays",
        paragraphs: [
          "Flat, tired-looking skin after late nights is often dehydration and skipped SPF, not a permanent pigment problem. Give the quiet recovery week a chance before you debut a strong vitamin C or acid toner.",
          "If the face looks dull but moisturizer feels comfortable, you can follow [how to fix dull skin](/guides/how-to-fix-dull-skin) after days 4–7. If moisturizer stings, stay on this recovery page and the barrier guides instead.",
          "Makeup during recovery: keep it light. Long-wear formulas that need harsh removers can undo a gentle cleanse. A simple cream and SPF under sheer coverage is enough while you catch up on sleep.",
        ],
      },
      {
        heading: "Common post-holiday mistakes",
        paragraphs: [
          "Booking a peel the day you land because your face looks tired in airport lighting. Cabin dryness plus a peel is a classic sting week.",
          "Using every hotel bathroom amenity “since it is free.” Fragrance lotions and sample serums are still new products on your face.",
          "Judging results in one morning after a short sleep. Take a photo in the same window light on day one and day seven before you rewrite the shelf.",
          "Returning from travel and immediately starting a [new year skincare reset 2027](/guides/new-year-skincare-reset) and a brightening haul on the same night. Do recovery first, then decide whether a longer January reset is still needed.",
        ],
      },
      {
        heading: "Signs of barrier stress — and when to see a clinician",
        paragraphs: [
          "Stinging moisturizer, spreading flakes, and redness that does not settle after a few quiet days point to barrier stress. Stay on basics; do not peel through it.",
          "Painful cystic breakouts, spreading rash, eye-area swelling, or symptoms that worsen after a week of basics are not a DIY peel problem.",
          "This page is shopping and routine guidance, not treatment for infection or allergic contact dermatitis. Take the [quiz](/quiz) when you want a matched calm set after the recovery week.",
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
        label: "New year skincare reset 2027",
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
        slug: "skincare-routine-for-travel",
        label: "Skincare routine for travel",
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
        question: "How is this different from a new year skincare reset?",
        answer:
          "Recovery focuses on the week after travel and late nights. The new year reset is the longer January strip-back when your whole shelf feels chaotic.",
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
      "Repair a damaged skin barrier in winter: ceramides, gentler cleansing, what to pause, Canada–US heater tips, and when cold-weather sting needs a doctor.",
    eyebrow: "Winter barrier",
    intro:
      "Winter skin barrier repair is for stinging, tightness, and sudden reactivity when heaters and cold air are already stressing the outer layer — not a general “buy richer cream” shopping list. For everyday dry-skin textures without a full barrier emergency, use [winter skincare routine for dry skin](/guides/winter-skincare-routine-for-dry-skin). For the year-round rebuild template, see [skin barrier repair routine](/guides/skin-barrier-repair-routine). This January 2027 page focuses on damaged-barrier triage in cold weather. Pair with the [quiz](/quiz), the [routine builder](/tools/routine-builder), the [7-Day Glow Reset](/free-guide), and other free helpers on [tools](/tools).",
    sections: [
      {
        heading: "How this differs from a winter dry-skin routine",
        paragraphs: [
          "The winter dry-skin guide helps you thicken textures and keep hyaluronic acid from backfiring in dry air when skin is simply thirsty.",
          "This page assumes products already sting, redness sticks around, or you overdid acids and retinoids into cold weather. The job is stop the damage, then rebuild lipids. Search phrases like damaged skin barrier winter and winter skin barrier repair point to that triage, not a richer shopping list alone.",
          "If you only feel a little tight after a hot shower, start with the winter dry-skin routine. If moisturizer burns, stay here. Neighboring situation reads: [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments), [windburn and red cheeks](/guides/windburn-and-red-cheeks), and [scarf and mask irritation](/guides/scarf-and-mask-irritation).",
        ],
      },
      {
        heading: "Week-by-week winter barrier plan",
        paragraphs: [
          "Barrier repair is slow on purpose. Jumping to week-three actives while cream still stings restarts the cycle.",
        ],
        table: {
          caption:
            "Cold-weather barrier rebuild. Stay in week 1–2 as long as sting continues.",
          headers: ["Week", "Morning", "Night", "Goal"],
          rows: [
            [
              "1 — Triage",
              "Gentle cleanse/rinse → ceramide cream → comfortable SPF",
              "One cleanse → cream; ointment on cracks",
              "Stop acids and retinoids",
            ],
            [
              "2 — Rebuild",
              "Same core",
              "Same; optional damp-skin hydrator under cream",
              "Cream feels soothing most days",
            ],
            [
              "3 — Test calm",
              "Hold basics",
              "Hold basics",
              "No new haul; confirm comfort",
            ],
            [
              "4 — One return",
              "Optional familiar gentle serum",
              "Or one familiar active 1–2 nights",
              "Frequency stays low in deep winter",
            ],
          ],
        },
      },
      {
        heading: "AM / PM winter barrier triage",
        paragraphs: [
          "Pause retinoids, leave-on acids, strong vitamin C, and scrubs until moisturizer feels comfortable again.",
          "Morning: rinse or the gentlest cleanser, ceramide cream on damp skin, mineral or comfortable facial SPF. Night: one cleanse, same cream, optional thin ointment on cracks.",
        ],
        table: {
          caption:
            "Damaged skin barrier winter schedule. Keep treatment slots empty until cream alone is calm.",
          headers: ["Step", "Morning", "Night", "Notes"],
          rows: [
            [
              "1. Cleanse",
              "Rinse or gentlest wash",
              "One gentle cleanse",
              "No hot water; no squeaky foam",
            ],
            [
              "2. Hydrate",
              "Optional once sting eases",
              "Optional HA on damp skin",
              "Always seal with cream in dry air",
            ],
            [
              "3. Treat",
              "None while stinging",
              "None while stinging",
              "One familiar add after quiet days",
            ],
            [
              "4. Moisturize",
              "Ceramide cream",
              "Cream + optional petrolatum on cracks",
              "Targeted slugging, not face-wide if acne-prone",
            ],
            [
              "5. SPF",
              "Mineral or comfortable SPF 30+",
              "—",
              "Do not skip because cream feels rich",
            ],
          ],
        },
      },
      {
        heading: "Product direction while you rebuild",
        paragraphs: [
          `Gentle cleanse: Vanicream Gentle Facial Cleanser ([shop on Amazon](${VANICREAM})) or CeraVe Hydrating Facial Cleanser ([shop on Amazon](${CERAVE_HYDRATING})).`,
          `Barrier creams: CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})) or La Roche-Posay Toleriane Double Repair ([shop on Amazon](${LRP_TOLERIANE})). Cream shopping detail: [best ceramide moisturizer for sensitive skin](/guides/best-ceramide-moisturizer-for-sensitive-skin).`,
          `Optional damp-skin hydration once stinging eases: The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([shop on Amazon](${TO_HA})), then cream. Squalane can seal dry patches ([shop on Amazon](${TO_SQUALANE})). How-to: [how to use hyaluronic acid on dry skin](/guides/how-to-use-hyaluronic-acid-on-dry-skin).`,
          `SPF that is less likely to burn for many reactive faces: CeraVe Hydrating Mineral Sunscreen SPF 30 ([shop on Amazon](${CERAVE_MINERAL})) or EltaMD UV Clear if you already tolerate it ([shop on Amazon](${ELTAMD}); [search Dermstore](${ELTAMD_DERM})).`,
          "Use the [ingredient checker](/tools/ingredient-checker) before you restart retinol-plus-acid pairs, and the [pore-clogging checker](/tools/pore-clogging-checker) before rich balms if you are congestion-prone. Rebuild order in the [routine builder](/tools/routine-builder).",
        ],
      },
      {
        heading: "What to stop or pause until spring comfort returns",
        paragraphs: [
          "Hot showers, foaming cleansers that squeak, and stacking three new “soothing” serums.",
          "Skipping cream under SPF because sunscreen feels rich — heaters still pull water overnight.",
          "Wool scarves rubbing freshly moisturized cheeks. Friction looks like flaking even when the cream is fine.",
          "Daily peel pads and new retinoid strengths. January is a repair month, not a climb month — see [how to start a retinol routine](/guides/retinol-routine-for-beginners) only after cream feels calm.",
        ],
      },
      {
        heading: "Ingredient explainer: ceramides, glycerin, panthenol, petrolatum, niacinamide",
        paragraphs: [
          "Ceramides help rebuild the lipid “mortar” between skin cells. Look for ceramide-forward creams rather than fragrance-heavy oils marketed as repair.",
          "Glycerin pulls water into the outer skin and appears in many barrier-friendly cleansers and lotions. It is a workhorse, not a miracle claim.",
          "Panthenol supports comfort and hydration in many recovery formulas. Useful during triage; not a reason to collect five nearly identical balms.",
          "Petrolatum slows water loss. Use a thin overnight layer on cracked patches over cream. Heavy face-wide occlusion can bother acne-prone zones — keep it targeted.",
          "Niacinamide can support barrier feel for many people once sting eases. High-percentage serums may still burn on a damaged barrier — wait or buffer.",
          "Pause retinoids and leave-on acids until cream alone feels soothing for several days. Then add one familiar product at low frequency. If congestion is the only leftover issue after repair, a leave-on BHA can return later — Paula's Choice 2% BHA Liquid Exfoliant ([shop Paula's Choice](" +
            PC_BHA +
            ")) is a common paced option, not a week-one triage step.",
        ],
      },
      {
        heading: "Canada and US cold-and-heat pattern",
        paragraphs: [
          "Outdoor cold plus indoor forced air is the same stress pattern whether you are in Calgary, Chicago, or Montreal. The fix is shorter hot showers, cream on damp skin, and fewer actives — not a new ten-step shelf.",
          "Bedroom humidity often drops overnight with radiators and forced air. A slightly richer night cream usually helps more than a new essence. See [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments).",
          "After holiday travel into deep winter, combine this triage with [post-holiday skin recovery](/guides/post-holiday-skin-recovery). For a whole-shelf January pause, use the [new year skincare reset 2027](/guides/new-year-skincare-reset).",
        ],
      },
      {
        heading: "Signs of a damaged barrier — and when to see a doctor",
        paragraphs: [
          "Tightness minutes after moisturizing, burning from products that used to feel fine, lingering redness, and flakes that spread when you add actives are classic signs.",
          "Wait until cream alone feels soothing for at least several days before returning actives. Keep frequency low in deep winter. Buffer retinoids with moisturizer. Acids can wait if flaking is still spreading.",
          "If nothing improves after about a month of basics, or cracking bleeds / rash spreads, see a clinician — home routines are not eczema or infection care. Persistent facial redness patterns may need in-person evaluation beyond shopping guides.",
        ],
      },
      {
        heading: "When a light gel is not enough",
        paragraphs: [
          "A light gel can help some people once stinging eases, but many winter barriers want a ceramide cream seal. Hydro Boost Water Gel ([shop on Amazon](" +
            HYDRO_BOOST +
            ")) is a texture option later — not a cure for a damaged barrier.",
          "Zone care still matters: [flaky skin around the nose](/guides/flaky-skin-around-the-nose), [how to heal chapped lips in winter](/guides/how-to-heal-chapped-lips-in-winter), and [cracked dry hands in winter](/guides/cracked-dry-hands-in-winter) when those areas are louder than the cheeks.",
        ],
      },
      {
        heading: "Habits that slow winter repair",
        paragraphs: [
          "Exfoliating flakes off the cheeks. If the skin is peeling because the barrier is broken, a scrub makes the water loss worse. Switch the cleanser and cream first.",
          "Collecting multiple “barrier” serums while still using a nightly acid. The pause is the treatment; the cream is the support.",
          "Judging repair after one mild day and immediately returning to every-other-night retinol plus BHA. Give quiet days a real streak before you restack.",
          "Ignoring fabric friction from masks and wool. Soften the scarf and fix the cream before you assume you need a prescription-strength anything from a shopping page.",
        ],
      },
      {
        heading: "How this pairs with a January reset",
        paragraphs: [
          "If your whole shelf feels chaotic after holiday gifts and travel, run the quiet weeks on [new year skincare reset 2027](/guides/new-year-skincare-reset) while you follow this barrier triage.",
          "If you only overdid actives in cold weather and the rest of the routine was fine, stay on this page and [skin barrier repair routine](/guides/skin-barrier-repair-routine) without a full new-year overhaul.",
          "Sensitive or reactive shoppers can cross-check fragrance-free basics on [sensitive skin routine](/guides/sensitive-skin-routine) once sting fades. Take the [quiz](/quiz) when you want a matched calm set instead of guessing bottle order.",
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
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare routine for dry skin",
      },
      {
        slug: "skin-barrier-repair-routine",
        label: "Skin barrier repair routine",
      },
      {
        slug: "new-year-skincare-reset",
        label: "New year skincare reset 2027",
      },
      {
        slug: "post-holiday-skin-recovery",
        label: "Post-holiday skin recovery",
      },
      {
        slug: "best-ceramide-moisturizer-for-sensitive-skin",
        label: "Best ceramide moisturizer for sensitive skin",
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
          "A light gel can help some people, but many winter barriers want a ceramide cream seal. Hydro Boost is a texture option once stinging eases — not a cure.",
      },
      {
        question: "When can I restart retinol in winter?",
        answer:
          "After cream alone feels comfortable for several days, restart a familiar retinoid at low frequency. Do not debut a stronger percentage during a flare.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent rash, pain, or bleeding cracks need a clinician.",
      },
    ],
  },
];
