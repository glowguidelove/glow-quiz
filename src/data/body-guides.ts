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
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");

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
      "A simple KP routine for rough, bumpy “strawberry skin” on arms and thighs: gentle cleanse, leave-on lactic or SA moisturizer, and when to see a.",
    eyebrow: "Body care",
    intro: `Keratosis pilaris — the sandpaper feel people nickname strawberry skin — shows up as tiny rough bumps, most often on upper arms and outer thighs. GlowGuide treats it as a texture pattern to soften with leave-on moisturizing exfoliation, not a hygiene failure or something you can scrub away in one shower. Cold, dry air and tight fabrics can make bumps look redder; picking almost always leaves marks longer than the bump itself. This guide walks through what KP is in plain language, why leave-on lactic or salicylic moisturizers outperform body scrubs, a realistic softening timeline, and the moments when a dermatologist visit is the smarter next step. ${TOOLS_BLURB}`,
    sections: [
      {
        heading: "What KP feels like in real life",
        paragraphs: [
          "KP happens when keratin builds up around hair follicles. The result is a field of small bumps that catch light and feel rough under a hand. Some people see pink or brown circles around each bump; others mainly feel texture with little color. It often runs in families and can coexist with dry or eczema-prone skin elsewhere on the body.",
          "It is not contagious and it is not caused by skipping showers. Over-washing with hot water and harsh soap can make the surface look angrier by stripping oils that already struggle to hold moisture. The bumps are usually asymptomatic beyond roughness, though friction from sleeves or workout tops can leave temporary flush.",
          "Because KP lives at the follicle opening, products that sit on the skin — lotions with lactic acid, urea, or salicylic acid — have a better shot at softening plugs than a two-minute scrub that scrapes the tops and walks away. Expect weeks of daily use before the arm feels meaningfully smoother; overnight miracles are marketing, not how keratin turnover works.",
        ],
      },
      {
        heading: "Why leave-on beats the scrub habit",
        paragraphs: [
          "Physical scrubs feel productive because the skin looks temporarily smoother. On KP, that polish often comes with micro-tears and more redness the next day. Leave-on moisturizers with keratolytics keep working between showers without grinding inflamed bumps.",
          "Wash with a gentle cleanser in the shower — face-friendly options like CeraVe Hydrating Cleanser ([Amazon](" +
            CERAVE_HYDRATING +
            ")) work on body if you prefer fragrance-free. Skip walnut shells, stiff dry brushes, and anything marketed as a “bump eraser scrub” for active KP patches.",
          `On damp skin, apply AmLactin Daily Moisturizing Lotion with lactic acid ([Amazon](${AMLACTIN})) or CeraVe SA Smoothing Cream ([Amazon](${CERAVE_SA})). Cover the whole field of bumps, not only the reddest dots. If arms still feel chalky, seal with CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM}); [Amazon.ca](${CERAVE_CREAM_CA})) at night.`,
          "Morning SPF on exposed arms matters when you use leave-on acids outdoors — treated skin can burn more easily. Reapply if you are outside for hours. Consistency for four to eight weeks beats rotating five new bottles every weekend.",
        ],
      },
      {
        heading: "A softening timeline you can stick with",
        paragraphs: [
          "Week one is mostly about habit: shower, pat, lotion while skin is damp, dress in soft sleeves when possible. Mild sting from lactic or SA lotions can happen the first few uses; stop if you get open cracks, burning that lasts hours, or a spreading rash.",
          "By weeks two to four, many people notice fabric catches less and makeup or self-tanner sits more evenly if they use those. Color around bumps often fades slower than roughness. Keep photographing the same arm in similar light if you need proof for yourself — day-to-day memory underestimates slow texture change.",
          "After two months of daily leave-on care with little change, review technique (damp skin, enough product, not over-scrubbing) before stacking stronger acids. Some KP is stubborn enough that a clinician suggests prescription keratolytics or checks for eczema overlap. That is not a failure of drugstore care; it is knowing when the pattern needs a different toolkit.",
        ],
      },
      {
        heading: "What each product is doing",
        paragraphs: [
          "Think in roles, not in collecting every KP-labeled jar. One gentle cleanse, one leave-on keratolytic moisturizer, and an optional richer cream for dry climates cover most routines. The table below maps those roles to the products GlowGuide links most often for this concern.",
        ],
        table: {
          caption:
            "KP product roles. Strengths and textures are shopping guidance from common drugstore formulas — not a ranked clinical study.",
          headers: ["Role", "Example", "Why it helps", "How often", "Skip if"],
          rows: [
            [
              "Gentle cleanse",
              "CeraVe Hydrating Cleanser",
              "Removes sweat without stripping oils that already struggle",
              "Daily in shower",
              "You prefer a plain bar that does not sting — that is fine too",
            ],
            [
              "Leave-on lactic moisturizer",
              "AmLactin Daily Lotion",
              "Lactic acid softens keratin plugs while the lotion hydrates",
              "Daily on damp arms/thighs",
              "Open sores, severe sting, or clinician said pause acids",
            ],
            [
              "Leave-on SA cream",
              "CeraVe SA Smoothing Cream",
              "Salicylic acid plus ceramides for rough follicle openings",
              "Daily or alternate with lactic if both feel strong",
              "Aspirin allergy concerns — ask a clinician first",
            ],
            [
              "Occlusive seal",
              "CeraVe Moisturizing Cream",
              "Locks water into dry patches after the keratolytic step",
              "Nights or dry weather",
              "You already feel greasy and clogged — use a lighter layer",
            ],
          ],
        },
      },
      {
        heading: "Weather, fabric, and picking traps",
        paragraphs: [
          "Winter heat and low humidity make KP look louder. Running a humidifier in the bedroom and moisturizing within three minutes of bathing helps more than buying a second scrub. In summer, sweat plus tight synthetic sleeves can flush bumps even when the lotion routine is solid — rinse after workouts and change out of damp shirts.",
          "Picking is the fastest way to trade temporary smoothness for lasting marks. If a bump has a tiny hair tip, leave it; tweezers invite infection and pigment. Dark marks after picking are not “just dirt” — they need time, sun protection, and sometimes a clinician’s pigment-safe plan.",
          "Body oils and heavy butters feel comforting but do not replace leave-on lactic or SA for KP texture. Use them as a seal over a keratolytic lotion if you like the feel, not as the only step.",
        ],
      },
      {
        heading: "When to see a dermatologist",
        paragraphs: [
          "Book care if bumps spread quickly with pain, pus, or crusting — that pattern may not be simple KP. Severe sting, open sores, or blistering from OTC lotions also deserve a pause and a professional look.",
          "Ask about prescription options when drugstore lactic or SA care plateaus, or when eczema-like itch and KP bumps travel together. Dark marks that have not faded after months of gentle care and sun protection are another fair reason to get a pigment plan tailored to your skin tone.",
          "GlowGuide cannot diagnose your arms from a photo. A clinician who can examine texture, rule out other follicular conditions, and prescribe when needed is the right escalation — not another viral scrub hack.",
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
          "Many people manage KP rather than erase it. Daily moisturizing exfoliation usually softens the look; cold dry seasons can bring bumps back. Think maintenance, not a one-time fix.",
      },
      {
        question: "Are body scrubs good for strawberry skin?",
        answer:
          "Harsh scrubs often irritate follicles and add redness. Prefer leave-on lactic or salicylic moisturizers that work between showers instead of grinding the bumps.",
      },
      {
        question: "Does KP mean I have a vitamin deficiency?",
        answer:
          "KP is usually a keratinization pattern, not a simple vitamin diagnosis. See a clinician if you have other health concerns rather than self-supplementing from social media claims.",
      },
      {
        question: "How long before AmLactin or SA cream looks different?",
        answer:
          "Plan on several weeks of daily damp-skin application. Roughness often improves before redness. If nothing shifts after about two months of solid use, ask a dermatologist about next options.",
      },
      {
        question: "Can I use KP lotion on my face?",
        answer:
          "Body-strength lactic or SA lotions can be too aggressive for facial skin. Keep them on arms and thighs unless a clinician specifically guides you otherwise, and use face-appropriate products for facial texture.",
      },
    ],
  },
  {
    slug: "body-and-back-acne-routine",
    title: "Body and back acne routine",
    description:
      "A practical bacne and body-breakout routine: short-contact benzoyl peroxide wash, leave-on options, fabric habits, and when to see a dermatologist.",
    eyebrow: "Body care",
    intro: `Back, chest, and shoulder breakouts frustrate people because face routines do not automatically translate to larger skin areas — and a harder scrub in the shower rarely fixes clogged follicles under a sports bra or backpack strap. GlowGuide’s body and back acne approach centers on short-contact benzoyl peroxide washes that actually stay on long enough to matter, optional leave-on BHA for spots you can reach, cleaner fabrics, and clear thresholds for seeing a dermatologist when cysts or scarring show up. This page deepens that same routine in place for readers who land here from search: more detail on contact time, bleaching warnings, hair-product runoff, and how to judge progress without buying a new wash every week. ${TOOLS_BLURB}`,
    sections: [
      {
        heading: "Why bacne keeps looping",
        paragraphs: [
          "Body acne thrives when oil, dead cells, sweat, and friction sit on follicles for hours. Occlusive workout tops, unwashed pillowcases, and conditioner that runs down the back add fuel. Skipping leave-on contact time is another quiet saboteur: a two-second rinse of acne wash behaves more like soap than treatment.",
          "Face actives help some people on the chest and shoulders, but covering an entire back with a tiny serum bottle is expensive and incomplete. Body-oriented washes and lotions exist because the surface area is large and the skin is often thicker. Hormones, sports, and humid weather can all raise the volume — none of that means you failed at washing.",
          "Inflammation and post-breakout marks often outlast the active pimple. Photographing the upper back monthly in the same mirror lighting is more honest than daily bathroom panic. If lesions are deep, painful, or scarring, escalate sooner rather than cycling drugstore washes forever.",
        ],
      },
      {
        heading: "Short-contact benzoyl peroxide done right",
        paragraphs: [
          `PanOxyl Acne Foaming Wash ([Amazon](${PANOXYL})) is a common short-contact BP option. Apply to damp back, chest, and shoulders, leave on for the time the label allows — often around a minute or two depending on strength and tolerance — then rinse thoroughly. Start shorter if you are new; raw, peeling skin is not a badge of progress.`,
          "Benzoyl peroxide bleaches towels, pillowcases, and colored shirts. Use white towels for that step, rinse hands and shoulders carefully, and let skin dry before pulling on dark fabrics. If a favorite shirt lightens in patches, the wash is working chemically — protect your laundry accordingly.",
          `After BP nights, moisturize with something light such as CeraVe PM ([Amazon](${CERAVE_PM})) so skin does not rebound tight and oilier. Dry, cracked backs often make more oil and look worse under the next day’s shirt. If the wash stings beyond mild warmth, rinse sooner and moisturize; persistent burning or blistering means stop and get advice.`,
        ],
      },
      {
        heading: "Leave-ons for the spots you can reach",
        paragraphs: [
          `For chest, shoulders, and the parts of the upper back a partner or long-handled applicator can reach, Paula's Choice 2% BHA Liquid ([Paula's Choice](${PC_BHA}); [Amazon](${PC_BHA_AMZ})) a few nights a week can support clearer follicles. Do not stack BP wash irritation with aggressive leave-on acid the same night if skin is already tender.`,
          "Save expensive face BHA for reachable zones; let the BP wash carry coverage across the mid-back. If you cannot reach an area safely, that is a practical limit — not a reason to contort in the shower until you slip. A dermatologist can discuss sprays, lotions, or prescriptions designed for hard-to-reach backs.",
          "Adapalene and other prescription-strength leave-ons belong in a plan you discuss with a clinician when OTC care plateaus. GlowGuide links shopping paths such as Dermstore search for Differin when readers already have guidance — not as a substitute for that conversation.",
        ],
      },
      {
        heading: "Fabric, hair, and gym habits that change the outcome",
        paragraphs: [
          "Shower after workouts when you can. Sitting in sweaty synthetic fabric for hours recreates a clogged, warm environment follicles hate. Breathable shirts and washing workout tops regularly matter as much as the bottle in your caddy.",
          "Rinse conditioner and styling products with hair hanging forward when possible so residue does not paint the back. Pillowcases and bra straps that trap oil deserve the same rotation you give face-pillow hygiene. Backpack straps and seatbelts can create friction acne along predictable lines — notice the pattern before blaming only “hormones.”",
          "Avoid layering fragrance-heavy body sprays on active breakouts. They do not treat acne and can sting open spots. Keep the product list short while you evaluate whether BP contact time and fabric changes are working.",
        ],
      },
      {
        heading: "Sample bacne week",
        paragraphs: [
          "Use this as a template, not a rigid prescription. Dial BP contact time down if you peel, and skip leave-on BHA on nights the wash already left you pink.",
        ],
        table: {
          caption:
            "Example body-acne week. Adjust to your sport schedule and skin tolerance — label directions always win over any table.",
          headers: ["Day", "Shower focus", "Leave-on", "Fabric note", "Goal"],
          rows: [
            [
              "Mon / Wed / Fri",
              "BP wash with full short-contact time on back and chest",
              "Light moisturizer after rinse",
              "White towel; rinse BP before dark shirts",
              "Coverage across large areas",
            ],
            [
              "Tue / Thu",
              "Gentle cleanse only if skin feels stripped",
              "Optional BHA on chest/shoulders",
              "Fresh workout top after gym",
              "Reachable follicle support",
            ],
            [
              "Sat",
              "BP wash or gentle cleanse based on midweek irritation",
              "Moisturizer; skip extra acids if pink",
              "Wash pillowcase and sports bras",
              "Reset friction and residue",
            ],
            [
              "Sun",
              "Gentle cleanse",
              "Moisturizer; plan next week honestly",
              "Breathable shirt if hiking or travel",
              "Recovery before another BP block",
            ],
          ],
        },
      },
      {
        heading: "When OTC body acne care is not enough",
        paragraphs: [
          "See a dermatologist if cysts are painful, scarring, or spreading despite consistent OTC care for a couple of months. Hard-to-reach mid-back breakouts that you cannot treat evenly are another fair reason to ask about prescription topicals, oral options, or in-office help.",
          "Fever, severe pain, or sudden widespread pustules need prompt medical care — that is not a “wait and try another wash” situation. Stop BP and BHA if you blister, develop a clear allergic-looking rash, or cannot keep skin intact.",
          "GlowGuide’s role is educational shopping context for common drugstore paths. Diagnosis, prescription strength, and scarring prevention belong with a clinician who can see your back in person.",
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
          "Small bottles get expensive for large areas and rarely coat the mid-back evenly. Many people use a BP body wash for coverage and save leave-on BHA for chest, shoulders, or spots they can reach.",
      },
      {
        question: "Why did my towels turn white?",
        answer:
          "Benzoyl peroxide bleaches fabric. Use white towels for BP wash days and rinse product off hands and shoulders before grabbing colored shirts or pillowcases.",
      },
      {
        question: "How long should benzoyl peroxide stay on my back?",
        answer:
          "Follow the product label. Short-contact washes are typically left on briefly, then rinsed — not worn all day. Start on the shorter side if you are new, and moisturize after so skin does not crack.",
      },
      {
        question: "Does showering twice a day clear bacne faster?",
        answer:
          "Extra hot showers can strip and inflame. One thoughtful BP contact wash plus a post-workout rinse when sweaty usually beats scrubbing raw twice daily.",
      },
      {
        question: "Should I pop back pimples?",
        answer:
          "Squeezing increases inflammation and scarring risk on an area that already heals slowly under shirts. Stick to leave-on or wash treatments, and see a clinician for painful cysts.",
      },
      {
        question: "Can hair conditioner cause back breakouts?",
        answer:
          "Residue running down the back can clog and irritate follicles for some people. Rinse hair tilted forward and wash the back after conditioning if that matches your pattern.",
      },
    ],
  },
  {
    slug: "how-to-get-rid-of-milia",
    title: "How to get rid of milia",
    description:
      "What milia are, why you should not dig them out at home, gentle routine changes that may help soften how tiny cysts look, and when to see a dermatologist.",
    eyebrow: "Body care",
    intro: `Milia look like tiny white grains under the skin — often on cheeks, around the eyes, or elsewhere on the face — and they tempt people into needles, tape, and “extraction hacks” that risk scars. GlowGuide’s stance is straightforward: milia are keratin cysts, not whiteheads you can safely squeeze, and professional removal is the honest answer for stubborn bumps. At home you can simplify heavy products, protect the barrier, and avoid digging; you cannot guarantee DIY clearance without trading marks or infection. This guide explains what milia are, what gentle changes may support surrounding skin, and when to see a clinician — especially near the eyes. ${TOOLS_BLURB}`,
    sections: [
      {
        heading: "Tiny cysts, not stubborn whiteheads",
        paragraphs: [
          "Milia are small cysts filled with keratin trapped under a thin layer of skin. They feel firm, look pearly white or yellow-white, and usually do not have the soft pus center of a whitehead. That structural difference is why poking rarely “releases” them cleanly and why scarring risk is real.",
          "Primary milia can appear without a dramatic trigger. Secondary milia may follow blistering, burns, procedures, or heavy irritation. Both deserve respect near the eyelid margin, where home products and tools do not belong. A clinician sorts stubborn or atypical clusters; GlowGuide does not diagnose from description alone.",
          "People of any age can get milia, including careful skincare users. Finding a bump after starting a rich eye cream does not automatically prove the cream caused it — correlation is noisy — but dialing back occlusives on lids is a reasonable experiment while you wait for professional advice.",
        ],
      },
      {
        heading: "Why home digging is a bad trade",
        paragraphs: [
          "Needles, pins, pore vacuums, and tape stripping are common internet suggestions. They can introduce bacteria, create open wounds, and leave pigment changes that last longer than the milium would have. Sterilizing a sewing needle in a flame does not turn a bathroom into a clinic.",
          "Even when a bump appears to pop, you may only injure the surface while the cyst wall remains. Incomplete trauma often leads to more inflammation. If a milium sits on the lash line or too close to the eye, the downside of a slip is not cosmetic — stop and book care.",
          "Professional extraction uses appropriate tools, lighting, and aftercare. That is the path when you want them gone efficiently. Patience plus gentle skincare is the path when bumps are few and not bothersome enough for an appointment yet.",
        ],
      },
      {
        heading: "Gentle changes that may help the neighborhood",
        paragraphs: [
          `Keep the area clean with a gentle cleanser such as Vanicream Gentle Facial Cleanser ([Amazon](${VANICREAM})) or CeraVe Hydrating Cleanser ([Amazon](${CERAVE_HYDRATING})). The goal is comfort and less irritation, not aggressive degreasing that leaves lids tight.`,
          `If your clinician agrees for non-eye skin, a cautious leave-on such as The Ordinary Azelaic Acid Suspension 10% ([Amazon](${TO_AZE})) or a BHA on surrounding cheeks may support smoother texture over time for some people. Never put acids into the eye or on the eyelid margin. Patch test and introduce slowly.`,
          "Avoid heavy eye ointments and rich oils right on milia-prone lids unless prescribed. Daily SPF on the face still matters for overall tone while you wait — choose formulas that do not migrate painfully into eyes if that is your pattern.",
          "Retinoids sometimes reduce new bumps on surrounding facial skin for people who tolerate them, but they do not erase existing milia overnight and they can irritate lids. Treat retinoids as a clinician-guided option, not a milia eraser serum.",
        ],
      },
      {
        heading: "Home care vs clinic care",
        paragraphs: [
          "Use this table to decide whether you are in “simplify and wait” territory or “book extraction” territory. When in doubt near the eyes, choose the clinic column.",
        ],
        table: {
          caption:
            "Educational comparison only. A clinician decides what is safe for your eyes and skin history.",
          headers: [
            "Situation",
            "Reasonable at-home focus",
            "Better with a clinician",
            "Why",
          ],
          rows: [
            [
              "Few firm white bumps on cheeks",
              "Gentle cleanse; lighter textures; no digging",
              "Optional extraction if they bother you cosmetically",
              "Low urgency, but DIY trauma still risks marks",
            ],
            [
              "Bumps on eyelid margin",
              "Do not treat with acids or tools",
              "Professional evaluation and removal if needed",
              "Eye safety and precise technique",
            ],
            [
              "Dozens after a burn or procedure",
              "Barrier-friendly care while healing",
              "Prompt dermatology follow-up",
              "Secondary milia and scarring need oversight",
            ],
            [
              "Painful, red, or rapidly growing lesions",
              "Stop experimenting with actives",
              "Medical exam to rule out other diagnoses",
              "Not classic quiet milia behavior",
            ],
          ],
        },
      },
      {
        heading: "What to expect from a dermatologist visit",
        paragraphs: [
          "Clinicians may extract milia, discuss whether a topical fits your face map, or simply reassure you that watching is fine. They can also distinguish milia from other bumps that look similar in bathroom lighting — closed comedones, syringomas, or other findings that need different care.",
          "Come prepared with a list of eye creams, oils, and recent procedures. Mention if bumps appeared after blistering or peels. Ask how to care for the skin after extraction so you do not replace one bump with a scab you pick.",
          "GlowGuide can help you think about gentle cleansers and non-eye leave-ons; we cannot perform extractions or promise that any serum will dissolve cysts under intact skin.",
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
          "No. Some people see fewer new bumps with slow retinoid use on surrounding skin, but existing milia often need professional removal. Keep retinoids away from the eyelid margin unless a clinician directs otherwise.",
      },
      {
        question: "Are milia contagious?",
        answer:
          "No. They are keratin cysts, not an infection you spread by touch or shared towels.",
      },
      {
        question: "Can I lance milia at home if I sterilize the needle?",
        answer:
          "GlowGuide advises against it. Home lancing risks scarring, pigment change, and infection — especially near the eyes. Professional extraction is the safer route when you want them removed.",
      },
      {
        question: "Do heavy eye creams cause milia?",
        answer:
          "Rich occlusives can be a contributing factor for some people, but milia also appear without obvious product triggers. If lids are milia-prone, try lighter textures and ask a clinician before blaming one jar.",
      },
      {
        question: "How is milia different from whiteheads?",
        answer:
          "Whiteheads are clogged pores with a soft contents that sometimes clear with acne care. Milia are tiny cysts under a layer of skin and usually do not squeeze cleanly — which is why digging fails so often.",
      },
    ],
  },
  {
    slug: "perioral-dermatitis-routine",
    title: "Perioral dermatitis routine",
    description:
      "A cautious routine outline for perioral dermatitis–prone skin: simplify products, pause heavy actives, barrier support, and clear triggers for seeing a.",
    eyebrow: "Body care",
    intro: `Perioral dermatitis often shows as clusters of bumps and redness around the mouth — sometimes near the nose or eyes — and it is easy to mistake for acne or “dryness that needs a richer cream.” GlowGuide publishes this page as supportive skincare education only: diagnosis and prescription therapy belong with a clinician, especially if topical steroids have been used on the face. The helpful move at home is usually subtraction — pause scrubs, strong acids, and retinoids, cleanse blandly, moisturize lightly, and protect with a gentle SPF — while you get a proper plan. ${TOOLS_BLURB}`,
    sections: [
      {
        heading: "Why this pattern is not “just acne”",
        paragraphs: [
          "Perioral dermatitis can look bump-like, but the triggers and treatments often differ from standard acne playbooks. Heavy occlusives, layered actives, and especially facial steroid creams are frequently part of the story clinicians hear. Self-treating with leftover hydrocortisone can worsen the cycle even when the cream felt calming for a day or two.",
          "The rim around the lips may burn, feel tight, or cycle between flaky and bumpy. Makeup and minty products can sting. Because rosacea, acne, and contact dermatitis can overlap in appearance, GlowGuide will not pretend a product list replaces an exam.",
          "If bumps march toward the eyes, crust heavily, or hurt, skip the experiment phase and book care. Supportive routines help comfort; they are not a guarantee of clearance without medical treatment when that is what your case needs.",
        ],
      },
      {
        heading: "Strip the shelf before you add anything",
        paragraphs: [
          "Pause scrubs, strong acids, retinoids, benzoyl peroxide stacks, and multiple new serums while the area is flared. More “actives to kill bumps” is a common way people prolong redness. Write down what you stopped so a clinician sees the full picture later.",
          `Cleanse with something bland: Vanicream Gentle Facial Cleanser ([Amazon](${VANICREAM})) or CeraVe Hydrating Cleanser ([Amazon](${CERAVE_HYDRATING})). Lukewarm water, soft hands, no washcloth friction on the rim of the mouth.`,
          `Moisturize lightly with La Roche-Posay Toleriane Double Repair ([Amazon](${LRP_TOLERIANE})) or CeraVe PM ([Amazon](${CERAVE_PM})) if your clinician has not prescribed a specific cream. Rich oils and occlusive night masks on the lip border often feel soothing then rebound poorly during flares.`,
          `La Roche-Posay Cicaplast Balm B5 ([Amazon](${LRP_CICAPLAST})) can help dry patches away from actively oozing skin — patch test first and keep it off broken, wet areas if it stings.`,
        ],
      },
      {
        heading: "Habits and triggers people overlook",
        paragraphs: [
          "Fluoride toothpaste experiments circulate widely online. Do not overhaul dental care from a single blog post — mention toothpaste and lip products to your clinician and follow their guidance rather than self-diagnosing from social media alone.",
          "Keep hair products, facial oils, and heavy sunscreen sticks off the lower face during flares when possible. Wash pillowcases and avoid resting your chin on dirty phone screens or hands coated in fragrance.",
          `Wear a gentle mineral SPF if the area is exposed — options people often tolerate include CeraVe mineral sunscreen ([Amazon](${CERAVE_MINERAL})) or EltaMD UV Clear ([Amazon](${ELTAMD})). Stinging SPF is a signal to simplify further or ask for a prescription-compatible sunscreen recommendation.`,
          "Steroid creams prescribed for other body rashes should not migrate onto facial perioral skin without explicit instruction. If you have been using one on the face, tell the clinician honestly — abrupt changes also need medical guidance.",
        ],
      },
      {
        heading: "Calm-day schedule while you wait for care",
        paragraphs: [
          "This sample day is a holding pattern for comfort, not a cure protocol. If anything burns persistently, rinse and stop that step.",
        ],
        table: {
          caption:
            "Supportive schedule only. Prescription therapies from a clinician override this table when you have them.",
          headers: ["Time", "Step", "Product role", "Notes"],
          rows: [
            [
              "Morning",
              "Cleanse",
              "Bland hydrating cleanser",
              "Skip second cleanse; keep water lukewarm",
            ],
            [
              "Morning",
              "Moisturize",
              "Light fragrance-free cream",
              "Thin layer around mouth — not a thick mask",
            ],
            [
              "Morning",
              "SPF",
              "Gentle mineral or tolerated face SPF",
              "Reapply if outdoors; avoid stinging formulas",
            ],
            [
              "Night",
              "Cleanse",
              "Same bland cleanser",
              "Remove sunscreen without scrubbing the rim",
            ],
            [
              "Night",
              "Moisturize / spot balm",
              "Light cream; Cicaplast on dry patches only",
              "No acids, retinoids, or DIY steroid creams",
            ],
          ],
        },
      },
      {
        heading: "Seeing a clinician — do not delay these signs",
        paragraphs: [
          "Seek care if you suspect perioral dermatitis, especially after topical steroid use on the face. Spreading toward the eyes, heavy crusting, pain, or failure of a simplified routine are all valid reasons to go sooner.",
          "Bring a photo timeline and a list of every cream, toothpaste, and steroid you have used. Ask what to stop, what to continue, and whether prescription topical or oral therapy is appropriate for you. Many cases need more than moisturizer alone — that is normal, not a personal shortcoming.",
          "GlowGuide will not suggest restarting hydrocortisone, essential-oil “antibacterials,” or aggressive acid peels for this pattern. Supportive products linked here are for comfort during simplification while medical care leads the treatment plan.",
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
      {
        slug: "pregnancy-safe-skincare-routine",
        label: "Pregnancy-safe skincare routine",
      },
      {
        slug: "is-la-roche-posay-toleriane-worth-it",
        label: "Is Toleriane worth it?",
      },
    ],
    faqs: [
      {
        question: "Can I treat perioral dermatitis with leftover hydrocortisone?",
        answer:
          "Do not start facial steroids on your own for this pattern — they can worsen perioral dermatitis. Ask a clinician how to handle any steroid you already used.",
      },
      {
        question: "Is it the same as acne?",
        answer:
          "It can look bump-like, but triggers and treatments often differ. A dermatologist confirms the diagnosis and chooses therapy that fits your case.",
      },
      {
        question: "Should I exfoliate the bumps around my mouth?",
        answer:
          "During a flare, no. Scrubs and strong acids usually add fuel. Simplify first and let a clinician tell you if and when actives belong in your plan.",
      },
      {
        question: "Do I need to change toothpaste?",
        answer:
          "Maybe — but decide with a clinician, not a viral tip alone. Mention your toothpaste and lip products at the visit so changes are intentional.",
      },
      {
        question: "How long does perioral dermatitis take to settle?",
        answer:
          "Timelines vary widely and often depend on prescription care plus trigger control. Expect weeks rather than days, and avoid judging a medical plan after two quiet mornings.",
      },
      {
        question: "Can I wear makeup over it?",
        answer:
          "If makeup stings or you must layer heavy coverage, simplify. Mineral makeup some people tolerate better still needs gentle removal — no scrubbing the rim of the mouth.",
      },
    ],
  },
  {
    slug: "rough-elbows-and-knees",
    title: "Rough elbows and knees",
    description:
      "How to soften rough elbows and knees: soak-and-seal habits, urea or lactic moisturizers, gentle exfoliation, and when thickened skin needs a dermatologist.",
    eyebrow: "Body care",
    intro: `Elbows and knees thicken because they bend, rub, and dry out faster than the skin on your inner arms. GlowGuide’s approach favors soak-and-seal habits and leave-on moisturizers with lactic acid, salicylic acid, or similar keratolytics over daily loofah wars that leave the area raw. Darker-looking elbows are often a mix of friction and buildup — texture care helps, while stubborn pigment still deserves a clinician’s eye. Use this guide to build a nightly seal routine, choose product roles wisely, and know when cracked or scaly plaques need medical evaluation. ${TOOLS_BLURB}`,
    sections: [
      {
        heading: "Why these joints stay chalky",
        paragraphs: [
          "The skin over elbows and knees is built for mechanical stress. Repeated pressure from desks, floors, and sports creates a thicker outer layer that looks dull and feels rough. Low humidity and hot showers strip water faster than the area can replace it, so the chalky feel returns by afternoon if you only moisturize once a week.",
          "Friction also deepens the appearance of tone for many people. That does not automatically mean a disease process, but sudden plaques with silvery scale, cracking that bleeds, or rapid spread are not “just dry elbows” — those patterns need a professional look for psoriasis or other conditions.",
          "Weekly aggressive scrubbing feels like progress because dead skin dusts off in the moment. Micro-tears from that habit slow barrier recovery and can darken the look over time. Leave-on softening wins the marathon.",
        ],
      },
      {
        heading: "Soak-and-seal without the scrub war",
        paragraphs: [
          "After bathing, pat damp — not bone dry — and apply leave-on moisturizer within a few minutes. Water still in the skin is what you want to trap. If you shower at night, that is the ideal seal window before sleep.",
          `CeraVe SA Smoothing Cream ([Amazon](${CERAVE_SA})) or AmLactin Daily Moisturizing Lotion ([Amazon](${AMLACTIN})) bring leave-on exfoliating moisturizers to thick joint skin. Cover the whole elbow pad and knee cap, not only the darkest center spot.`,
          `When elbows still feel chalky by morning, layer CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM}); [Amazon.ca](${CERAVE_CREAM_CA})) on top at night. Cotton sleeves or loose pants reduce friction while the cream works.`,
          `An occasional wipe of The Ordinary Glycolic Acid 7% Toning Solution ([Amazon](${TO_GLYCOLIC})) on intact, thick elbow skin — never on cracks or open areas — can support smoother feel for some people. Moisturize after, and keep frequency modest so you do not trade roughness for stinging splits.`,
        ],
      },
      {
        heading: "Building a joint-care kit by role",
        paragraphs: [
          "You do not need five acid bottles. One leave-on keratolytic moisturizer, one richer cream for sealing, and optional infrequent glycolic on intact skin cover most drugstore plans.",
        ],
        table: {
          caption:
            "Elbow and knee product roles. Stop acids on broken skin and ask a clinician about plaques that look like more than dryness.",
          headers: ["Role", "Example", "Best moment", "Watch-outs"],
          rows: [
            [
              "Keratolytic lotion/cream",
              "AmLactin or CeraVe SA Smoothing",
              "Daily on damp skin after bathing",
              "Sting on cracks; allergy concerns — pause and ask",
            ],
            [
              "Rich seal",
              "CeraVe Moisturizing Cream",
              "Night layer in dry weather",
              "Too heavy under tight pants for some — use less",
            ],
            [
              "Occasional glycolic wipe",
              "The Ordinary Glycolic 7%",
              "Intact thick skin only, limited nights",
              "Never on broken skin; moisturize after; sun care on exposed areas",
            ],
            [
              "Friction reduction",
              "Soft sleeves / avoid desk grinding",
              "Throughout the day",
              "Ignoring pressure habits undoes good lotion",
            ],
          ],
        },
      },
      {
        heading: "Pigment, sports, and desk life",
        paragraphs: [
          "Desk elbows that grind into a hard surface all day will keep looking darker even with perfect lotion technique. A soft pad or simply noticing the habit helps. Athletes who drop to their knees on rough courts may need more frequent sealing after practice, not a harsher scrub.",
          "Self-tanner and body makeup sit more evenly once texture softens, but they do not treat the underlying buildup. If darkened elbows are your main concern after months of moisturizing care, ask a clinician about pigment-safe options rather than stacking more acids at home.",
          "Avoid loofahs and pumice as daily tools on elbows. If you like a soft cloth occasionally, keep pressure light and follow immediately with moisturizer. Raw, shiny, painful skin is a signal you overshot.",
        ],
      },
      {
        heading: "When thickened skin needs a dermatologist",
        paragraphs: [
          "Cracked plaques that bleed, get infected, or hurt with every bend deserve care. Rough patches that spread with silvery scale may be psoriasis or another condition — do not keep self-treating as simple dryness.",
          "Severe sting, blisters, or open sores from OTC urea, lactic, or glycolic products mean stop and get advice. Darkened elbows that have not improved with months of sealing and sun protection are a fair cosmetic and medical conversation, depending on your goals.",
          "GlowGuide’s linked moisturizers are everyday tools for common roughness. They are not a substitute for diagnosing inflammatory disease on the joints.",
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
          "Friction and buildup often deepen uneven tone there. Moisturizing care helps texture; stubborn pigment changes deserve a clinician’s eye rather than endless scrubbing.",
      },
      {
        question: "Can I scrub elbows daily?",
        answer:
          "Daily harsh scrubbing usually backfires with micro-tears and more roughness. Prefer leave-on moisturizers with lactic acid, SA, or urea-style care your skin tolerates.",
      },
      {
        question: "Is AmLactin only for legs?",
        answer:
          "Lactic moisturizers are often used on body texture concerns including elbows and knees. Apply to intact skin, and stop if cracks burn — those need sealing and possibly medical care first.",
      },
      {
        question: "How long until elbows feel softer?",
        answer:
          "Many people notice a smoother feel within a few weeks of daily damp-skin sealing. Color changes lag behind texture. Stay consistent through dry seasons rather than restarting every January.",
      },
      {
        question: "Can I use face glycolic acid on my knees every night?",
        answer:
          "Thick joint skin still splits if you overdo acids. Keep glycolic occasional on intact skin only, moisturize after, and skip entirely on open cracks.",
      },
    ],
  },
  {
    slug: "ingrown-hairs-and-razor-bumps",
    title: "Ingrown hairs and razor bumps",
    description:
      "How to calm razor bumps and ingrown hairs: shave technique, soothing aftercare, careful exfoliation, and when bumps need a dermatologist.",
    eyebrow: "Body care",
    intro: `Razor bumps — often called pseudofolliculitis when hair curls back into the skin — and classic ingrowns are largely mechanical problems with an irritation overlay. GlowGuide focuses on shave technique, calm aftercare, and careful between-shave exfoliation rather than digging hairs out with dirty tools. Coarse or curly hair, close shaves that cut below the surface, and dull blades raise the odds. This guide covers habits that lower risk, products that soothe without clogging the plan, and when scarring or infection means it is time for a dermatologist — including conversations about laser hair reduction for chronic cases. Face routine around shaving: [skincare routine for men](/guides/skincare-routine-for-men). ${TOOLS_BLURB}`,
    sections: [
      {
        heading: "The mechanical story under the bump",
        paragraphs: [
          "When a shaved hair grows back at a sharp angle, it can pierce the follicle wall or nearby skin and trigger a bump that looks like acne. Close shaving, stretching the skin tightly, and multi-blade cartridges that pull hair up before cutting can worsen that pattern for some people. The bump is inflammation around a hair — not always a clogged pore in the acne sense.",
          "Picking and digging create scars and dark marks that outlast the hair. Warm compresses while you wait for a tip to surface are safer than bathroom surgery. If pus, fever, or spreading redness appear, you may be dealing with infection — that needs clinical care, not another scrub.",
          "Neck, bikini line, jawline, and legs each behave differently based on hair type and clothing friction. A method that works on calves may fail on a curly beard region; adjust expectations by site instead of blaming one lotion for every zone.",
        ],
      },
      {
        heading: "Shave technique that lowers the odds",
        paragraphs: [
          "Start with clean skin and soft hair — a short warm shower helps. Use a clean, sharp blade; dull blades tug and inflame. Shave with the grain when possible, especially on sensitive necks and bikini lines. Skip pressing hard “to get closer” when closeness is what creates curved underground tips.",
          "Avoid stretching skin in a way that lets the blade cut hair below the surface, then releases it to retract. One or two careful passes beat five aggressive ones. Rinse the blade often so you are not dragging debris across the area.",
          "If bumps are already open or pus-filled, pause shaving that zone. Resuming over infected skin prolongs healing. Explore trimming instead of clean-shaven looks during recovery weeks.",
        ],
      },
      {
        heading: "Aftercare that cools without chaos",
        paragraphs: [
          `Rinse with lukewarm water and apply a bland moisturizer such as CeraVe PM ([Amazon](${CERAVE_PM})) or CeraVe Moisturizing Cream ([Amazon](${CERAVE_CREAM})). Fragrance-heavy aftershaves that burn are not proof they are “working.”`,
          `For angry bumps, La Roche-Posay Cicaplast Balm B5 ([Amazon](${LRP_CICAPLAST})) can comfort intact irritated skin. Patch test if you are new to it, and keep products out of open wounds that need medical care instead.`,
          `Hydrating layer option: The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([Amazon](${TO_HA})) under cream if the area feels tight after shaving. Tight, stripped skin often looks bumpier the next day.`,
        ],
      },
      {
        heading: "Between-shave exfoliation — carefully",
        paragraphs: [
          `A few nights of gentle chemical exfoliation on skin you can see — such as Paula's Choice 2% BHA Liquid ([Paula's Choice](${PC_BHA}); [Amazon](${PC_BHA_AMZ})) — may reduce trapped hairs for some people by keeping follicle openings clearer. Skip entirely if skin is open, oozing, or freshly razor-burned.`,
          `Prescription-strength leave-ons such as adapalene ([Dermstore search for Differin](${DIFFERIN})) belong in a plan your clinician approves — not as a random daily neck scrub borrowed from an acne routine. Over-exfoliating shave zones creates a new irritation cycle that mimics the problem you were solving.`,
          "Physical scrubs right before a close shave can inflame follicles. If you use a cloth, keep it soft and separate from shave day when bumps are active.",
        ],
      },
      {
        heading: "A week of bump-conscious care",
        paragraphs: [
          "Match the calendar to your shave frequency. The point is fewer inflamed follicles, not a complicated ten-step body routine.",
        ],
        table: {
          caption:
            "Example pattern for someone who shaves a few times weekly. Pause acids and blades on broken skin.",
          headers: ["Day type", "Hair removal", "Treatment focus", "Avoid"],
          rows: [
            [
              "Shave day",
              "With the grain, sharp blade, light pressure",
              "Rinse; bland moisturizer or Cicaplast on intact bumps",
              "Fragrance sting aftershave; digging hairs",
            ],
            [
              "Day after",
              "Skip blade if pink or bumpy",
              "Moisturize; optional very light BHA only if fully intact",
              "Scrubs, tight synthetic friction when possible",
            ],
            [
              "Midweek",
              "Trim instead of shave if bumps persist",
              "Warm compress on stubborn tips; no needles",
              "Multipass close shaves “to catch up”",
            ],
            [
              "Rest day",
              "No hair removal",
              "Barrier cream; assess scarring or infection signs",
              "Starting three new actives at once",
            ],
          ],
        },
      },
      {
        heading: "When bumps need a dermatologist",
        paragraphs: [
          "Cystic, scarring, or repeatedly infected bumps deserve medical care. Spreading redness, fever, or honey-colored crusts suggest infection that OTC lotion will not solve.",
          "If technique changes and gentle care fail, ask about prescription topicals or laser hair reduction counseling for chronic pseudofolliculitis. Those conversations are especially relevant for beard areas and other zones where shaving is nonnegotiable for work or preference.",
          "GlowGuide can outline drugstore soothing and BHA options; we cannot clear cystic folliculitis through a blog routine. Escalating early prevents scars that are harder to fade later.",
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
          "Pause shaving on open or pus-filled spots. Resume gently when skin is intact, or ask a clinician about trimmers, different techniques, or other hair-removal plans.",
      },
      {
        question: "Do oil cleansers prevent ingrowns?",
        answer:
          "Cleansing helps comfort, but technique and reduced irritation matter more than any single cleanser claim. An oil cleanser alone will not fix close-shave mechanics.",
      },
      {
        question: "Is it safe to tweeze an ingrown hair?",
        answer:
          "If a tip is clearly visible on the surface, gentle lifting can help some people — but digging under the skin with needles invites infection and scars. Warm compresses first; see a clinician for recurrent or deep bumps.",
      },
      {
        question: "Can BHA replace better shaving habits?",
        answer:
          "No. Chemical exfoliation is optional support between shaves. Dull blades, against-the-grain pressure, and shaving inflamed skin will keep producing bumps regardless of BHA.",
      },
      {
        question: "When is laser worth discussing?",
        answer:
          "Chronic pseudofolliculitis that scars or limits how you can shave is a common reason clinicians discuss laser hair reduction. Suitability depends on hair color, skin tone, and medical history — get personalized advice.",
      },
    ],
  },
];
