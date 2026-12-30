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
      "Hard water is water with a high load of dissolved minerals — mainly calcium and magnesium. On skin, those minerals can leave a faint film after you rinse, so a cleanser that felt fine in a soft-water city suddenly feels squeaky, a lotion pills into white rolls, or cheeks sting when you never changed the bottle. GlowGuide’s take is practical: diagnose the water problem first, then adjust rinse habits and product textures before you rebuild a long active stack. Map order in the [routine builder](/tools/routine-builder). If leave-ons already burn, park actives and follow [skin barrier repair](/guides/skin-barrier-repair-routine) until the face feels boring again.",
    sections: [
      {
        heading: "How to tell hard water is part of the story",
        paragraphs: [
          "Look outside the bathroom mirror. White crust on a kettle, spotted glassware, and shampoo that never quite lathers are household clues. Many municipal water reports list hardness in grains per gallon or mg/L — “moderately hard” and above is enough to change how surfactants behave on your face.",
          "On skin, the pattern is often sudden tightness after moving, traveling, or a building plumbing change — not a slow “I aged overnight” story. Makeup may cling in a dusty film by midday. Moisturizer can ball up even when you apply the same amount you always did.",
          "Hard water is not a diagnosis of eczema or rosacea. It is a rinse environment that can aggravate those conditions. If you have open cracks, honey-colored crust, or spreading rash, that is clinic care — not a stronger scrub.",
        ],
      },
      {
        heading: "What the minerals actually do at the sink",
        paragraphs: [
          "Calcium and magnesium bind with leftover cleanser and soap scum. The mix can sit on the stratum corneum as a dull film that feels tight even when you did not over-exfoliate. Soap-heavy bars and high-foam gels often feel worst because they leave more residue for minerals to grab.",
          "Creamy or low-foam washes tend to rinse cleaner on mineral-heavy taps. That is why the same foaming acne cleanser can feel fine in one apartment and stripping in another — the water chemistry changed, not your willpower.",
          "Hot water accelerates the tight feel. Mineral film plus heat dehydrates the surface faster, so lukewarm face rinses matter more in hard-water homes than in soft-water ones.",
        ],
      },
      {
        heading: "Swap textures before you swap your whole shelf",
        paragraphs: [
          `Lead with a gentle, low-foam cleanser: CeraVe Hydrating Facial Cleanser ([Amazon](${CERAVE_HYDRATING})) or Vanicream Gentle Facial Cleanser ([Amazon](${VANICREAM})). Massage briefly, rinse thoroughly but without a marathon scrub, and stop when the face no longer feels soapy — do not chase a squeak.`,
          "Pat until slightly damp, then moisturize within about a minute. Waiting until skin is bone-dry lets mineral film sit longer before you seal.",
          `Straightforward sealers: CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})) when cheeks feel chalky, or CeraVe PM ([Amazon](${CERAVE_PM})) when you want a lighter lotion that still cushions.`,
          `If you like a watery step first, The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([Amazon](${TO_HA})) on damp skin can help hold water under cream — press it in; do not let it evaporate on a dry face in a heated room.`,
          "Pause strong acids and retinoids while the tight, coated feeling dominates. Reintroduce one category at a time with the [ingredient checker](/tools/ingredient-checker) once rinse-and-seal feels uneventful for a week or more.",
        ],
      },
      {
        heading: "Hard-water AM / PM cheat sheet",
        paragraphs: [
          "Keep the order watery to creamy. The goal is short contact with foaming surfactants, a complete rinse, and a leave-on seal before mineral film has time to feel like a mask. SPF still finishes every morning — hard water does not block UV.",
        ],
        table: {
          caption:
            "Sample hard-water day. Shorten cleanser contact if the face still feels coated after rinsing.",
          headers: ["Step", "Morning", "Night", "Hard-water note"],
          rows: [
            [
              "1. Cleanse",
              "Low-foam cleanser or water rinse if dry",
              "Low-foam cleanser; optional micellar first pass",
              "Avoid long foaming massages",
            ],
            [
              "2. Treat (optional)",
              "Skip until calm; then one thin serum max",
              "Pause acids/retinoids while tight",
              "Irritation often reads as “need more exfoliation” — resist",
            ],
            [
              "3. Moisturize",
              "Lotion or cream on damp skin",
              "Richer cream on damp skin",
              "Apply within ~1 minute of rinsing",
            ],
            [
              "4. SPF / seal",
              "Broad-spectrum SPF 30+",
              "Optional thin oil only on driest patches",
              "SPF every morning even indoors near windows",
            ],
          ],
        },
      },
      {
        heading: "Filters, micellar passes, and what does not soften water",
        paragraphs: [
          "A shower filter is optional. Some households notice kinder rinse feel; others notice nothing. Filters vary by cartridge type, age, and flow rate — treat them as a comfort experiment, not a medical device, and replace cartridges on schedule.",
          "A micellar or wipe-off first pass can shorten how long foaming surfactants sit on hard-water skin. If you use micellar water, rinse afterward when your skin allows so residue does not mix with minerals overnight.",
          "Bottled water for a final splash is a travel hack some people like; it is not required for a working routine at home if cleanser texture and damp-skin sealing are solid.",
          "Humidifiers raise indoor air moisture; they do not soften tap water. Pair room humidity tips with [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments) when heaters and hard water hit at once.",
        ],
      },
      {
        heading: "Body, hair runoff, and when to get help",
        paragraphs: [
          "Arms and legs can feel ashy after hard-water showers even when the face is your main complaint. The same lukewarm, short-wash, damp-skin lotion logic applies — see [keratosis pilaris routine](/guides/keratosis-pilaris-routine) if bumps plus dryness stack on the same limbs.",
          "Conditioner and hard water on the hairline can leave a film that migrates onto the forehead. Rinse hair hanging forward when you can, and keep facial cleansers face-appropriate — clarifying shampoos are the wrong pH and surfactant load for skin.",
          "See a clinician if tightness comes with swelling, oozing, fever, or a rash that spreads past rinse zones. Product shopping cannot replace that visit.",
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
          "It more often causes tightness and irritation that disrupt how skin handles oil and leave-ons. Congestion can follow if you compensate with heavy occlusives, harsh scrubs, or constant product hopping. Treat true comedones with your usual acne plan only after rinse-and-seal feels calm.",
      },
      {
        question: "Should I use a clarifying shampoo on my face?",
        answer:
          "No. Clarifying hair products are built for scalp oil and product buildup, not facial pH. Stick to face cleansers and shorter rinse times.",
      },
      {
        question: "Do I need a whole new routine?",
        answer:
          "Usually not. Change cleanser texture, keep water lukewarm, moisturize on damp skin, and delay actives until the coated feeling settles. Rebuild one step at a time instead of replacing every bottle.",
      },
      {
        question: "Will a shower filter fix my skin?",
        answer:
          "Maybe a little, maybe not. Filters are optional comfort tools with uneven results. Texture swaps and damp-skin moisturizing usually matter more than waiting on a perfect cartridge.",
      },
      {
        question: "Why does my moisturizer pill only at this house?",
        answer:
          "Mineral film and leftover cleanser residue change how lotions spread. Switch to a low-foam wash, rinse thoroughly, apply cream on damp skin, and simplify layers under SPF until pilling stops.",
      },
      {
        question: "Is distilled water better for washing my face?",
        answer:
          "Some people splash a final rinse with bottled or distilled water when traveling. At home, a gentler cleanser and quick seal usually beat buying jugs for every wash — unless you enjoy the ritual and your skin clearly prefers it.",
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
      "Sticky air changes how products sit, not whether skin still needs water and a seal. In humidity, rich creams can feel like cling wrap, SPF can pill along sweat lines, and oil can pool in the T-zone while cheeks still feel oddly tight. GlowGuide’s humid-weather plan keeps the same AM/PM order — cleanse, treat, moisturize, SPF — and swaps textures so you do not quit moisturizer or sunscreen. Build the stack in the [routine builder](/tools/routine-builder). For destination trips that jump between sticky outdoors and hotel AC, pair this page with [skincare routine for travel](/guides/skincare-routine-for-travel).",
    sections: [
      {
        heading: "What humidity changes (and what it does not)",
        paragraphs: [
          "High ambient moisture slows how fast water evaporates from the skin surface, so heavy occlusives feel greasier sooner. That does not mean the skin’s lipids are “done” for the day — many people still get dehydrated under sweat and frequent blotting.",
          "Humidity also does not equal UV protection. Hazy or cloudy humid days still warrant morning SPF, especially near water, reflective pavement, or long outdoor commutes.",
          "Expect more product transfer onto phone screens, mask fabric, and pillowcases. That is a texture and layering problem more often than a reason to strip the face with a second harsh wash at noon.",
        ],
      },
      {
        heading: "Morning stack that survives sweat",
        paragraphs: [
          `If you wake shiny, a gel or foaming cleanse can reset overnight oil — CeraVe Foaming Facial Cleanser ([Amazon](${CERAVE_FOAMING})). If you wake tight despite humid air, rinse with water or use a cream cleanser instead; humidity and dehydration can coexist.`,
          `Keep treatments thin. Niacinamide is a common humid-climate pick for oil feel and uneven tone: The Ordinary Niacinamide 10% + Zinc 1% ([Amazon](${TO_NIACINAMIDE})). Use a pea-sized amount; more serum under SPF is a classic pilling setup.`,
          `Seal with a light lotion — CeraVe PM ([Amazon](${CERAVE_PM})) — then a non-greasy SPF such as Supergoop Unseen ([Supergoop](${UNSEEN}); [Amazon](${UNSEEN_AMZ})). Wait a minute between lotion and SPF if you usually get white rolls along the jaw.`,
          "Blot midday with a tissue or blotting paper if needed. Reapply SPF after heavy swimming or towel drying — blotting alone is not a full sunscreen refresh.",
        ],
      },
      {
        heading: "Night: clean enough without stripping",
        paragraphs: [
          "Double cleanse only when sunscreen, insect repellent, or makeup remains. On bare-skin days, one gentle cleanse is enough and often kinder when you already washed after workouts.",
          `Congestion along the nose and chin responds better to a few nights of leave-on BHA than to daily scrubs — Paula's Choice 2% BHA ([Paula's Choice](${PC_BHA})). Start two to three nights a week while humidity and sweat are high.`,
          "Keep a moisturizer. Skipping cream “because it is muggy” often pushes oil production up the next day. Use a lotion outdoors and save richer balms for air-conditioned hotel rooms or flights.",
          "If you use a retinoid, keep frequency steady rather than adding an acid the same night you also sweat through SPF all day. One active category at a time is the humid-weather rule.",
        ],
      },
      {
        heading: "Humid-weather texture swap table",
        paragraphs: [
          "Use this as a shopping and packing guide when summer air or tropical travel makes your winter cream feel wrong. Price bands are typical drugstore or specialty ranges — check live listings the day you buy.",
        ],
        table: {
          caption:
            "Texture swaps for sticky climates. Keep order the same; change feel.",
          headers: ["Step", "Often too heavy", "Lighter swap", "Watch-out"],
          rows: [
            [
              "Cleanser",
              "Rich cream wash every morning",
              "Foam/gel if oily; rinse-only if dry-dehydrated",
              "Do not scrub to “erase” humidity",
            ],
            [
              "Serum",
              "Multiple silicone-heavy layers",
              "One thin water-based serum",
              "Extra layers pill under SPF",
            ],
            [
              "Moisturizer",
              "Thick balm or face oil AM",
              "Light lotion (e.g. CeraVe PM)",
              "Skipping moisture can rebound oil",
            ],
            [
              "SPF",
              "Greasy cream SPF under makeup",
              "Unseen-style fluid or other non-greasy SPF 30+",
              "Reapply after swimming / towel dry",
            ],
            [
              "Night active",
              "AHA + BHA + retinoid same week",
              "BHA a few nights or retinoid — pick one category",
              "Sweat + stacked peels = sting",
            ],
          ],
        },
      },
      {
        heading: "AC rooms, workouts, and combo zones",
        paragraphs: [
          "Air conditioning can dry the surface even when the outdoor forecast says 90% humidity. Pack a slightly richer night cream for hotel AC and still wear light lotion outside — see travel notes in [skincare routine for travel](/guides/skincare-routine-for-travel).",
          "Post-workout: rinse sweat promptly when you can. Salt and fabric friction on damp skin mimic “maskne” along the hairline and jaw — related reading in [scarf and mask irritation](/guides/scarf-and-mask-irritation).",
          "Combination skin often needs two moisturizers in humid months: lotion on the T-zone, a touch more cream on cheeks. That is zoning, not a ten-step routine. More T-zone tactics: [how to control an oily T-zone](/guides/how-to-control-an-oily-t-zone).",
        ],
      },
      {
        heading: "What to pause until the weather breaks",
        paragraphs: [
          "Thick face oils under daytime heat, occlusive sleeping masks every night, and multi-acid kits marketed for “summer glass skin.”",
          "Physical scrubs on already sweaty, inflamed follicles. Leave-on BHA or a known retinoid schedule beats sanding the face after a humid commute.",
          "Brand-new strong actives you have never patch-tested — sticky vacations are a poor lab for first-time peels.",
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
          "Most people should not. Switch to a lighter lotion instead. Skipping often increases oil rebound and leaves the barrier less resilient under sweat and SPF.",
      },
      {
        question: "Does humidity replace drinking water for skin?",
        answer:
          "No. Outdoor moisture changes how products feel on contact. It does not replace leave-on moisturizers, a steady diet and fluids you already need, or morning SPF.",
      },
      {
        question: "Why does my sunscreen pill when I sweat?",
        answer:
          "Heavy cream under SPF, too many silicone layers, or applying SPF before lotion sets are common causes. Simplify to one thin serum → light lotion → SPF, and give each step a short set time.",
      },
      {
        question: "Should I wash my face after every workout?",
        answer:
          "Rinse sweat when you can, especially along the hairline and jaw. Use a gentle cleanser once; avoid stacking foaming washes all day or you may chase oil with more oil.",
      },
      {
        question: "Is gel moisturizer enough at night in the tropics?",
        answer:
          "Often yes outdoors. If you sleep in strong AC and wake tight, add a creamier night seal in the room and keep the gel or lotion for daytime heat.",
      },
    ],
  },
  {
    slug: "skincare-for-dry-heated-apartments",
    title: "Skincare for dry heated apartments",
    description:
      "A mini travel skincare routine that survives TSA and hotel water — cleanser, moisturizer, SPF, and one active max Written for everyday shoppers.",
    eyebrow: "By situation",
    intro:
      "Forced air and radiators drop indoor humidity while you sleep, so water leaves the outer skin faster than a thin daytime lotion can replace. That tight, itchy “winter skin” feeling is often an apartment problem as much as a weather problem. GlowGuide’s order of operations: fix airflow and bedroom moisture, then seal at night with cream — buy another acid last. Pair with [winter skincare for dry skin](/guides/winter-skincare-routine-for-dry-skin) and [winter skin barrier repair](/guides/winter-skin-barrier-repair) when sting has already started. Same-season zone guides: [chapped lips](/guides/how-to-heal-chapped-lips-in-winter), [cracked hands](/guides/cracked-dry-hands-in-winter), [flaky skin around the nose](/guides/flaky-skin-around-the-nose), and [windburn and red cheeks](/guides/windburn-and-red-cheeks).",
    sections: [
      {
        heading: "Why heated rooms wake you up tight",
        paragraphs: [
          "Warm air holds more moisture in absolute terms outdoors, but heated indoor air in winter is often very dry relative to skin. Overnight, that gradient pulls water from the face, lips, and hands — especially if a vent blows across the pillow.",
          "Hot showers before bed feel comforting and then accelerate the same loss once you step into dry air. Lukewarm water and a shorter face wash leave more of your own lipids in place for cream to lock down.",
          "Static cling on hair, cracked knuckles, and nose-crease flakes are sibling symptoms. Treat the room and the leave-on seal together instead of rotating serums every week.",
        ],
      },
      {
        heading: "Room fixes that beat a fifth serum",
        paragraphs: [
          "Place a cool-mist humidifier in the bedroom and clean it on the manufacturer’s schedule. A dirty tank trades dryness for musty air and irritated airways — that is not a skincare win.",
          "Redirect vents away from the bed when the building allows. A thin scarf or breathable layer between face and wool blankets also cuts overnight friction — see [scarf and mask irritation](/guides/scarf-and-mask-irritation) if cheeks look rubbed raw.",
          "Crack a window briefly when outdoor air quality and safety allow, or use plants only as décor — they are not a substitute for measured humidity and cream.",
          "If tap water is also mineral-heavy, rinse habits from [skincare for hard water](/guides/skincare-for-hard-water) stack with dry-air sealing; humidifiers still do not soften the tap.",
        ],
      },
      {
        heading: "Night routine built for radiators",
        paragraphs: [
          `Cleanse gently: CeraVe Hydrating Facial Cleanser ([Amazon](${CERAVE_HYDRATING})) or Vanicream Gentle Facial Cleanser ([Amazon](${VANICREAM})). Skip foaming “squeaky” washes on heater nights.`,
          `On damp skin, press in The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([Amazon](${TO_HA})), then seal with CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})). The cream is doing the overnight work; the serum only helps if the room and cream follow.`,
          `Driest patches (nose wings, cheeks): a thin layer of The Ordinary 100% Plant-Derived Squalane ([Amazon](${TO_SQUALANE})) after cream. Keep occlusives off the morning SPF sandwich unless you know your formula plays nice.`,
          "Park retinoids and leave-on acids until tightness and sting fade for several days. Rebuild order in the [routine builder](/tools/routine-builder) instead of jumping back to every active at once.",
        ],
      },
      {
        heading: "Heated-apartment overnight checklist",
        paragraphs: [
          "Use this table as a Sunday reset when the heat kicks on. Adjust frequency down if anything stings — dry air makes actives feel stronger, not weaker.",
        ],
        table: {
          caption:
            "Bedroom and routine checklist for dry heated apartments.",
          headers: ["Focus", "Do this", "Skip this", "Why it matters"],
          rows: [
            [
              "Air",
              "Clean cool-mist humidifier near bed",
              "Running a filthy tank for weeks",
              "Moisture without moldy mist",
            ],
            [
              "Vent",
              "Aim heat away from pillow",
              "Face in the direct blast all night",
              "Cuts overnight water loss",
            ],
            [
              "Cleanse",
              "Lukewarm, low-foam, short",
              "Hot shower + foaming scrub",
              "Heat + dry air strips twice",
            ],
            [
              "Seal",
              "HA on damp skin + rich cream",
              "Thin gel only, then sleep",
              "Leave-on lipids lock water in",
            ],
            [
              "Actives",
              "Pause until face feels calm",
              "New peel “for dull winter skin”",
              "Sting reads as dryness; peels worsen it",
            ],
          ],
        },
      },
      {
        heading: "Morning still needs lotion and SPF",
        paragraphs: [
          `Desk days by a window still count. Use a lotion you will finish, then SPF — EltaMD UV Clear ([Amazon](${ELTAMD}); [Dermstore](${ELTAMD_DERM})) or CeraVe Hydrating Mineral sunscreen if you prefer that texture ([Amazon](${CERAVE_MINERAL})).`,
          "Reapply cream to hands after every wash; kitchen and bathroom soap cycles undo overnight healing on knuckles — details in [cracked dry hands in winter](/guides/cracked-dry-hands-in-winter).",
          "Lip edges and nose creases often flake first in heated rooms. Seal those micro-zones at night and keep flavored lip balms from becoming a lick-and-sting loop — [how to heal chapped lips in winter](/guides/how-to-heal-chapped-lips-in-winter) and [flaky skin around the nose](/guides/flaky-skin-around-the-nose).",
        ],
      },
      {
        heading: "When dryness is not “just the heater”",
        paragraphs: [
          "Sudden swelling, oozing, fever, or a rash that spreads past typical dry patches needs clinical care.",
          "If humidifier plus cream for two weeks still leaves you raw, you may have dermatitis that needs a clinician’s plan — not a cart of new actives.",
          "GlowGuide pages are routine and shopping education. They are not a diagnosis or a prescription.",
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
          "Many people feel better in a mid-range indoor humidity that stays comfortable without condensation on windows. Follow local guidance for your climate, and clean the unit so you are not trading dryness for musty air.",
      },
      {
        question: "Is petroleum jelly okay on dry patches?",
        answer:
          "As a short-term occlusive on intact skin at night, yes for many people. Keep it off unchecked weeping rashes and off the daytime SPF sandwich unless you already know the combo does not pill.",
      },
      {
        question: "Why do I still flake with a humidifier?",
        answer:
          "Air moisture helps; it does not replace a richer leave-on cream, a gentler cleanse, or a pause on actives. Nose-crease flakes have their own pattern — see [flaky skin around the nose](/guides/flaky-skin-around-the-nose).",
      },
      {
        question: "Should I run the humidifier all day?",
        answer:
          "Bedroom overnight use is the highest-yield habit for face tightness. Daytime use can help if the apartment stays desert-dry, as long as you clean the tank and watch for window condensation or musty smells.",
      },
      {
        question: "Can I keep my retinoid while the heat is on?",
        answer:
          "If the face already stings or flakes, pause until nights feel calm, then return slowly. If you are fully comfortable, many people keep a reduced frequency rather than stopping forever — listen to tightness, not the calendar.",
      },
    ],
  },
  {
    slug: "skincare-routine-for-travel",
    title: "Skincare routine for travel",
    description:
      "A mini travel skincare routine that survives TSA and hotel water \u2014 cleanser, moisturizer, SPF, and one active max GlowGuide keeps claims cosmetic-safe.",
    eyebrow: "By situation",
    intro:
      "Travel skincare fails when the suitcase becomes a second bathroom shelf. GlowGuide’s rule: pack a cleanse–moisturize–SPF core, add at most one active you already tolerate, and plan the flight and first hotel night as their own mini routines. Rebuild order anytime in the [routine builder](/tools/routine-builder). Log open minis in the [expiry checker](/tools/expiry-checker), and read [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last) before you rely on sealed backups that have sat in a drawer for years.",
    sections: [
      {
        heading: "Packing list that fits a quart bag",
        paragraphs: [
          `Cleanser mini or solid bar backup: CeraVe Hydrating Facial Cleanser ([Amazon](${CERAVE_HYDRATING})) or Vanicream Gentle Facial Cleanser ([Amazon](${VANICREAM})). Solids dodge liquid limits; cream cleansers still need labeled bottles under 100 ml / 3.4 oz in carry-on.`,
          `Moisturizer you will actually finish: CeraVe PM ([Amazon](${CERAVE_PM})) for lighter climates and oily skin, or CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})) when cabins, mountains, or heaters run dry.`,
          `SPF every morning of the trip — Supergoop Unseen ([Supergoop](${UNSEEN}); [Amazon](${UNSEEN_AMZ})) or EltaMD UV Clear ([Amazon](${ELTAMD}); [Dermstore](${ELTAMD_DERM})). Pack enough for reapplication on outdoor days; a postage-stamp smear is not a beach day.`,
          "One active max — retinoid or acid, not both — and only if your skin already knows it. Hotel sinks are a bad place to debut a peel.",
          "Optional: lip balm, a pea-sized balm for raw nose-bridge mask rub, and adhesive bandage strips for leaking bottles. Skip the ten sheet masks you will not open.",
        ],
      },
      {
        heading: "Carry-on packing matrix",
        paragraphs: [
          "Use this table while you pack, not at the security bin. Label every decant so you do not put SPF on as night cream in a dark hotel bathroom.",
        ],
        table: {
          caption:
            "Travel kit by bag type. Adjust volumes to current TSA and airline rules where you fly.",
          headers: ["Item", "Carry-on", "Checked", "Notes"],
          rows: [
            [
              "Cleanser",
              "≤100 ml labeled bottle or solid",
              "Full size OK",
              "Solid bars skip liquid limits",
            ],
            [
              "Moisturizer",
              "Mini lotion or cream",
              "Backup tub",
              "Match climate: lotion vs cream",
            ],
            [
              "SPF",
              "Must-have in liquids bag",
              "Extra bottle",
              "Keep one on you for outdoor days",
            ],
            [
              "Retinoid / acid",
              "One known active only",
              "Optional backup",
              "Cap tight; bag against leaks",
            ],
            [
              "Devices / multi-acids",
              "Leave home",
              "Usually leave home",
              "Poor ROI for short trips",
            ],
          ],
        },
      },
      {
        heading: "In the air: cabin dryness without a sheet-mask show",
        paragraphs: [
          "Cabin air is low humidity. Drink water as you normally would on a long day, and avoid blasting the overhead vent directly onto damp, freshly moisturized skin for hours.",
          "Before boarding, apply moisturizer and SPF as usual if you will have a daytime flight with window light. A thin cream on damp hands and cheeks beats a dripping sheet mask in a middle seat — optional masks are entertainment, not a requirement.",
          "Skip retinoids and acids the night before a red-eye if your skin is already reactive. Friction from recycled air, masks, and dry vents is enough stress for one day — related comfort tips in [scarf and mask irritation](/guides/scarf-and-mask-irritation).",
          "Keep products capped. Pressure changes coax leaks; double-bag anything with a pump or dropper.",
        ],
      },
      {
        heading: "Hotel water, AC, and the first 24 hours",
        paragraphs: [
          "Hard hotel water makes foaming cleansers feel squeaky. Keep contact short and moisturize on damp skin — full playbook in [skincare for hard water](/guides/skincare-for-hard-water).",
          "Hotel AC can mimic a dry heated apartment overnight even in a humid city. Use cream at night and a lighter lotion outside if the destination is sticky — see [skincare routine for humid weather](/guides/skincare-routine-for-humid-weather) and [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments).",
          "Right after a long flight: gentle cleanse, hydrating serum only if you already use one, then cream. Wait until the next morning — or until skin feels normal — before restarting retinoids or leave-on exfoliants. For a full three-to-seven-day landing plan, use [post-holiday skin recovery](/guides/post-holiday-skin-recovery).",
          "Do not share jars with travel companions. Sink-edge travel pots pick up bacteria fast; pump or squeeze bottles travel cleaner.",
        ],
      },
      {
        heading: "Climate switches and delayed breakouts",
        paragraphs: [
          "Flying dry-cabin → tropical humidity or desert heat in one day is a texture problem. Pack both a lotion and a small cream if your itinerary swings wildly, and switch by room climate rather than by mood.",
          "Breakouts two to four days after landing are often delayed congestion from sweat, new pillowcases, and interrupted routines — not proof you “need” a new acid. Keep SPF, return to your known cleanse-and-moisturize baseline, and see the [acne skincare routine](/guides/acne-skincare-routine) if painful cysts appear.",
          "Sunscreen bought abroad may look unfamiliar; check expiry and how long opened bottles last in [how long does sunscreen last](/guides/how-long-does-sunscreen-last) before finishing a mystery tube.",
        ],
      },
      {
        heading: "What stays home",
        paragraphs: [
          "Multi-acid kits, LED masks that need perfect charge timing, and brand-new retinoids you have never patch-tested.",
          "Full fragrance wardrobes of essences you will not finish. Travel is for repeating what already works.",
          "Anything you would mourn if security confiscated it — keep irreplaceable full sizes at home and travel with replacements you can repurchase.",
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
      { slug: "winter-skin-barrier-repair", label: "Winter skin barrier repair" },
      { slug: "post-holiday-skin-recovery", label: "Post-holiday skin recovery" },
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
          "Yes in your liquids bag if the bottle is under the carry-on limit, or in checked luggage. Keep the cap tight and bagged — cabin pressure can coax leaks onto clothes.",
      },
      {
        question: "Should I use sheet masks on every flight?",
        answer:
          "Optional. A cream on damp skin usually travels better than a dripping mask in a middle seat. If you enjoy the ritual, choose a well-sealed sheet and dispose of it before landing chaos.",
      },
      {
        question: "How many products do I really need?",
        answer:
          "Three to five: cleanse, moisturize, SPF, optional known active, optional lip balm. Everything else is optional weight and decision fatigue.",
      },
      {
        question: "Should I use actives the night I land?",
        answer:
          "Usually wait. Prioritize gentle cleanse and a bland moisturizer seal after long flights. Restart retinoids or acids the next day if skin feels normal.",
      },
      {
        question: "What if hotel water feels terrible?",
        answer:
          "Shorten cleanser contact, rinse lukewarm, and moisturize on damp skin. A micellar first pass plus rinse can help some travelers — details in [skincare for hard water](/guides/skincare-for-hard-water).",
      },
      {
        question: "Do I need separate day and night moisturizers to travel?",
        answer:
          "Not always. One cream can cover both if you run dry. Pack a lotion plus cream only when your itinerary swings between humid outdoors and blasting hotel AC.",
      },
    ],
  },
  {
    slug: "scarf-and-mask-irritation",
    title: "Scarf and mask irritation",
    description:
      "How to calm winter scarf friction and mask rub — fabric tips, barrier-first skincare, and when to pause actives Affiliate links may earn a commission;",
    eyebrow: "By situation",
    intro:
      "Wool scarves, knit gaiters, and snug masks drag across the same few centimeters of skin every commute — chin, cheeks, nose bridge, and behind the ears. Friction plus trapped warm air can look like acne or an allergy when the main driver is irritant dermatitis from rub and heat. GlowGuide’s fix starts with fabric and fit, then a short fragrance-free leave-on plan until sting fades. Neighboring calm-down reads: [how to calm irritated red skin](/guides/how-to-calm-irritated-red-skin), [winter skin barrier repair](/guides/winter-skin-barrier-repair), and [windburn and red cheeks](/guides/windburn-and-red-cheeks) when cold wind is also in the mix.",
    sections: [
      {
        heading: "Friction vs breakouts vs allergy — quick sorting",
        paragraphs: [
          "Friction irritation is often a band or patch that matches where fabric sits: nose-bridge crease from a mask, jawline from a scarf knot, cheek where wool scratches. It stings, looks red, and may flake. Picking makes it last longer.",
          "True comedones along a friction line can still happen — trapped sweat and oil under fabric play a role. Those need your known acne tools after the surface calms, not a scrub on day one. See [acne skincare routine](/guides/acne-skincare-routine) once sting is gone.",
          "Allergic contact patterns may itch intensely, spread past the fabric edge, or show up after a new detergent or mask brand. Spreading rash, swelling of lips or eyes, or breathing trouble is urgent care — not a moisturizer swap.",
        ],
      },
      {
        heading: "Fabric and fit changes that actually help",
        paragraphs: [
          "Put a soft cotton or silk layer against skin under wool scarves and scratchy knit neck gaiters. The outer wool can stay for warmth; the liner takes the rub.",
          "Wash new masks and scarf liners before first wear. Sizing dye, starch, and warehouse dust irritate as much as friction for some people. Use a fragrance-free detergent if you already react to perfume in laundry.",
          "Loosen ear loops, try a head-tie or adjustable mask, or add soft loop covers if the nose bridge and ears are raw. A mask that digs in will keep reopening the same line no matter which cream you buy.",
          "Swap damp masks and sweaty scarf liners during long days. Wet fabric plus salt from sweat is a ready-made irritant pack on the jaw.",
        ],
      },
      {
        heading: "Skincare while the rub zone heals",
        paragraphs: [
          `Fragrance-free cleanse only: Vanicream Gentle Facial Cleanser ([Amazon](${VANICREAM})) or CeraVe Hydrating Facial Cleanser ([Amazon](${CERAVE_HYDRATING})). Keep water lukewarm and contact short — you are removing sweat and SPF, not sanding the day off.`,
          `Seal the rubbed map with CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})) or a Toleriane-style moisturizer ([Amazon](${LRP_TOLERIANE})). Spot-treat the worst edges with La Roche-Posay Cicaplast Balm B5 ([Amazon](${LRP_CICAPLAST})) if you already tolerate it — it is a comfort balm, not a steroid.`,
          "Pause retinoids, acids, and benzoyl peroxide on the rubbed areas until sting and rawness fade. You can often keep a gentle routine on untouched forehead or neck if those zones are quiet.",
          `SPF on exposed skin outdoors — mineral textures are often more comfortable on compromised spots ([CeraVe Hydrating Mineral SPF](${CERAVE_MINERAL})). Let cream set before fabric goes back on so you do not wipe the seal straight onto the scarf.`,
        ],
      },
      {
        heading: "Rub-zone triage table",
        paragraphs: [
          "Match what you see to the first move. When two patterns overlap, treat sting and broken skin first, then congestion.",
        ],
        table: {
          caption:
            "Sorting scarf and mask skin issues. This is shopping and routine guidance, not a diagnosis.",
          headers: ["What you see", "Likely driver", "First move", "Avoid for now"],
          rows: [
            [
              "Red band matching fabric edge",
              "Friction / heat",
              "Softer liner + cream seal",
              "Acids, scrubs, new fragrance",
            ],
            [
              "Stinging nose bridge",
              "Mask pressure",
              "Adjust fit; balm on intact skin",
              "Retinoid on the crease",
            ],
            [
              "True blackheads / whiteheads on jaw",
              "Congestion under fabric",
              "Calm surface, then known acne plan",
              "Picking under the mask",
            ],
            [
              "Itchy spread past fabric line",
              "Possible contact allergy",
              "Stop new fabric/detergent; seek care if severe",
              "Layering more actives",
            ],
            [
              "Honey crust, fever, rapid spread",
              "Needs clinical exam",
              "See a clinician",
              "Home peeling kits",
            ],
          ],
        },
      },
      {
        heading: "Commute habits and makeup under fabric",
        paragraphs: [
          "Apply moisturizer and let it set before the scarf or mask goes on. Sliding fabric across wet cream just moves product into the knit and leaves the face half-sealed.",
          "Heavy foundation under daily masks often increases both friction and clogged feel. If you need coverage, keep it light on the rub zones or use a mineral SPF that already evens tone slightly.",
          "Hydrocolloid patches can shield a single spot under a mask for some people. Skip them when the whole zone is open, weeping, or infected-looking.",
          "Outdoor cold plus indoor heat makes the same cheeks flake — coordinate with [skincare for dry heated apartments](/guides/skincare-for-dry-heated-apartments) and [flaky skin around the nose](/guides/flaky-skin-around-the-nose) when the crease keeps cracking.",
        ],
      },
      {
        heading: "When to get help",
        paragraphs: [
          "Spreading rash, honey-colored crust, fever, swelling of the face, or pain that worsens needs clinical care — not another serum.",
          "Rosacea-prone flush that fabric keeps triggering deserves a gentler long-term plan — see [skincare routine for rosacea-prone skin](/guides/skincare-routine-for-rosacea-prone-skin) and a clinician when symptoms disrupt daily life.",
          "GlowGuide is routine and product education for matching textures to friction problems. It is not a diagnosis or prescription.",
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
          "Not always. Friction and heat can look bumpy. If lesions are true comedones, treat acne after the surface settles; if the area is raw and stingy, prioritize fabric changes and repair first.",
      },
      {
        question: "Can I use acne patches under a mask?",
        answer:
          "Hydrocolloid patches can reduce friction on a single spot for some people. Skip them if the whole zone is open, weeping, or looks infected.",
      },
      {
        question: "Should I exfoliate the rubbed area?",
        answer:
          "No while it stings. Exfoliation on friction dermatitis usually worsens redness and delays healing.",
      },
      {
        question: "Do I need a new scarf every winter?",
        answer:
          "Not if you add a soft washable liner against skin and wash liners regularly. Replace fabrics that stay scratchy, smell of detergent you react to, or never fully dry between wears.",
      },
      {
        question: "Can I wear makeup with mask irritation?",
        answer:
          "Keep coverage light or skip it on raw zones until sting fades. Heavy base under daily fabric often increases both rub and clogged feel.",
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
          `Wash with a gentle, fragrance-light cleanser when you can. Face-friendly options like Vanicream Gentle Facial Cleanser ([Amazon](${VANICREAM})) or CeraVe Hydrating Facial Cleanser ([Amazon](${CERAVE_HYDRATING})) work at the sink if bar soap leaves you tight.`,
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
