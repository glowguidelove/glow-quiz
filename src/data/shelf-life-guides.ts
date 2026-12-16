import type { Guide, GuideShopProduct } from "@/data/guides";
import {
  amazonCaUrl,
  amazonUrl,
  canadaOptionForAsin,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const ELTAMD = amazonUrl("B002MSN3QQ");
const ELTAMD_DERM = dermstoreSearchLink("EltaMD UV Clear SPF 46");
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const UNSEEN_AMZ = amazonUrl("B0DPNL864S");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const CERAVE_VITC = amazonUrl("B07PNCCLD2");
const TO_ASCORBYL_GLUC = amazonUrl("B074NNVLCM");
const INKEY_VITC = dermstoreSearchLink("The Inkey List Vitamin C");
const CERAVE_RET = amazonUrl("B09NM9TFF2");
const CERAVE_RET_CA =
  canadaOptionForAsin("B09NM9TFF2")?.url ?? amazonCaUrl("B09NM9TFF2");
const TO_RET_02 = amazonUrl("B077DWJ4H5");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_CREAM_CA = amazonCaUrl("B087GNBPXT");
const CERAVE_PM = amazonUrl("B00365DABC");
const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_HYDRATING_CA = amazonCaUrl("B01MSSDEPK");
const CERAVE_FOAMING = amazonUrl("B00NQ3463K");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const TO_SQUALANE = amazonUrl("B0719WNNK4");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_HA_CA = amazonCaUrl("B01MYEZPC8");
const TO_NIAC = amazonUrl("B01MDTVZTZ");
const TO_NIAC_CA = amazonCaUrl("B01MDTVZTZ");
const TO_BHA = amazonUrl("B09NGJ1PRP");
const TO_GLYCOLIC = amazonUrl("B071914GGL");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const CERAVE_EYE = amazonUrl("B0B3GCCRVH");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");

const DISCLOSURE =
  "Affiliate disclosure: product links may earn us a commission through Amazon Associates (US tag glowguidelove-20; CA tag glowguidelo0a-20 where linked), Paula's Choice (CJ), and Supergoop or Dermstore (Rakuten). The price you pay stays the same. Always check the retailer for live availability before you buy.";

function pick(
  category: string,
  brand: string,
  name: string,
  reason: string,
  affiliateUrl: string,
  canadaAffiliateUrl?: string,
): GuideShopProduct {
  return { category, brand, name, reason, affiliateUrl, canadaAffiliateUrl };
}

function shopLine(label: string, url: string, ca?: string): string {
  if (ca) return `${label} ([Amazon](${url}); [Amazon.ca](${ca}))`;
  return `${label} ([Amazon](${url}))`;
}

const SIBLING_SUNSCREEN = {
  slug: "how-long-does-sunscreen-last",
  label: "How long does sunscreen last?",
};
const SIBLING_VITC = {
  slug: "how-long-does-vitamin-c-serum-last",
  label: "How long does vitamin C serum last?",
};
const SIBLING_RETINOL = {
  slug: "how-long-does-retinol-last",
  label: "How long does retinol last?",
};
const SIBLING_MOIST = {
  slug: "how-long-does-moisturizer-last",
  label: "How long does moisturizer last?",
};
const SIBLING_CLEANSER = {
  slug: "how-long-does-cleanser-last",
  label: "How long does cleanser last?",
};
const SIBLING_OIL = {
  slug: "how-long-does-face-oil-last",
  label: "How long does face oil last?",
};
const SIBLING_EYE = {
  slug: "how-long-does-eye-cream-last",
  label: "How long does eye cream last?",
};
const SIBLING_HA = {
  slug: "how-long-does-hyaluronic-acid-serum-last",
  label: "How long does hyaluronic acid serum last?",
};
const SIBLING_ACIDS = {
  slug: "how-long-does-exfoliating-acids-last",
  label: "How long do exfoliating acids last?",
};
const SIBLING_UNOPENED = {
  slug: "how-long-does-unopened-skincare-last",
  label: "How long does unopened skincare last?",
};

/** Shelf-life education guides paired with the expiry checker tool. */
export const shelfLifeGuides: Guide[] = [
  {
    slug: "how-long-does-sunscreen-last",
    title: "How long does sunscreen last?",
    description:
      "How long hyaluronic acid serums typically last after opening, cloudiness cues, storage tips, and when to replace HA Written for everyday shoppers.",
    eyebrow: "Shelf life",
    intro: `Sunscreen is the one product where the printed date usually wins. Use GlowGuide’s free [expiry checker](/tools/expiry-checker) to log the open date and any printed expiry, then treat the notes below as backup education — not a substitute for the label. For finishes and skin-type picks, see [best sunscreen for oily skin](/guides/best-sunscreen-for-oily-skin) or [best sunscreens you can buy in Canada](/guides/best-sunscreens-you-can-buy-in-canada).`,
    quickPicks: [
      pick(
        "SPF",
        "EltaMD",
        "UV Clear SPF 46",
        "Everyday facial SPF many oily and combination faces refill.",
        ELTAMD,
      ),
      pick(
        "SPF",
        "Supergoop!",
        "Unseen Sunscreen SPF 50",
        "Clear primer-feel SPF when texture is the sticking point.",
        UNSEEN,
      ),
      pick(
        "SPF",
        "CeraVe",
        "Hydrating Mineral Sunscreen SPF 30",
        "Drugstore mineral option when you prefer zinc.",
        CERAVE_MINERAL,
      ),
    ],
    sections: [
      {
        heading: "How long sunscreen typically lasts after opening",
        paragraphs: [
          "Follow the printed expiry date on the tube or carton whenever one is listed. That date is the most reliable cue for UV filters.",
          "If there is no printed expiry but there is a period-after-opening (PAO) symbol, use that window from the day you first open the pack.",
          "When neither date nor PAO is clear, many people treat an opened bottle as a backup for about 12 months if it was stored cool and never left in a hot car — then replace sooner if texture or smell changes.",
          "Heat-damaged sunscreen can fail even before the printed date. A melted-and-reformed emulsion is not a bargain to finish.",
        ],
      },
      {
        heading: "Signs it's gone bad",
        paragraphs: [
          "Texture turns watery, grainy, or separates and will not remix.",
          "Smell turns sharp, sour, or chemical compared with day one.",
          "Color shifts, or the finish suddenly feels chalky or greasy in a new way.",
          "Skin that used to tolerate the formula starts stinging without other routine changes.",
        ],
      },
      {
        heading: "Storage tips",
        paragraphs: [
          "Keep sunscreen out of hot cars, beach bags in direct sun, and steamy shower shelves when you can.",
          "Close the cap tightly after each use so water and air stay out.",
          "Do not dilute SPF with other creams inside the same bottle — mix on skin if you need a blend.",
        ],
      },
      {
        heading: "When to replace (and what to buy next)",
        paragraphs: [
          `Replace on the printed expiry, after PAO if that is all you have, after heat damage, or as soon as the formula looks or smells wrong. Fresh daily options: EltaMD UV Clear ([Amazon](${ELTAMD}); [Dermstore search](${ELTAMD_DERM})), Supergoop Unseen ([Supergoop](${UNSEEN}); [Amazon](${UNSEEN_AMZ})), or ${shopLine("CeraVe Hydrating Mineral SPF 30", CERAVE_MINERAL)}.`,
          "Log the new open date in the [expiry checker](/tools/expiry-checker) so the next bottle does not sit forgotten.",
          "Neighboring shelf-life pages: [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last) and [how long does moisturizer last](/guides/how-long-does-moisturizer-last).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Quiz-matched set that keeps SPF in the morning stack.",
      },
    ],
    relatedGuides: [
      { slug: "best-sunscreen-for-oily-skin", label: "Best sunscreen for oily skin" },
      {
        slug: "best-sunscreen-for-acne-prone-skin",
        label: "Best sunscreen for acne-prone skin",
      },
      {
        slug: "best-sunscreens-you-can-buy-in-canada",
        label: "Best sunscreens you can buy in Canada",
      },
      { slug: "is-supergoop-unseen-sunscreen-worth-it", label: "Is Supergoop Unseen worth it?" },
      SIBLING_UNOPENED,
      SIBLING_MOIST,
      SIBLING_VITC,
    ],
    faqs: [
      {
        question: "Does unopened sunscreen last forever?",
        answer:
          "No. Follow the printed expiry even if the seal is intact. Store cool and dry until you open it.",
      },
      {
        question: "Can I use sunscreen that melted in a hot car?",
        answer:
          "Better to replace it. Heat can break emulsions and filter performance even if the printed date has not passed.",
      },
      {
        question: "Is the PAO symbol the same as the expiry date?",
        answer:
          "Not exactly. Expiry is often a calendar date on the pack; PAO is months after opening. Prefer the printed expiry for sunscreen when both exist.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. This is general product-care education. Unusual rashes or reactions need a clinician.",
      },
    ],
  },

  {
    slug: "how-long-does-vitamin-c-serum-last",
    title: "How long does vitamin C serum last?",
    description:
      "How long L-ascorbic acid and drugstore vitamin C serums typically last after opening, oxidation cues, storage tips, and when to replace the bottle.",
    eyebrow: "Shelf life",
    intro: `Vitamin C serums do not age like a bland moisturizer. Pure L-ascorbic acid is eager to oxidize once air and light reach the liquid, which is why color is often a better timer than the calendar alone. GlowGuide treats darkening, a metallic tang, and a sticky crystalline texture as replace cues — not a challenge to finish every drop. Log the first open in the [expiry checker](/tools/expiry-checker), buy a bottle you will finish in a few months, and keep the dropper out of the steamy shower niche. For shortlists and layering, see [best drugstore vitamin C serum](/guides/best-drugstore-vitamin-c-serum) and [how to layer niacinamide and vitamin C](/guides/how-to-layer-niacinamide-and-vitamin-c).`,
    quickPicks: [
      pick(
        "Serum",
        "CeraVe",
        "Skin Renewing Vitamin C Serum",
        "Drugstore morning brightener in protective packaging habits.",
        CERAVE_VITC,
      ),
      pick(
        "Serum",
        "The Ordinary",
        "Ascorbyl Glucoside Solution 12%",
        "Stable budget vitamin C derivative — still finish within a sensible open window.",
        TO_ASCORBYL_GLUC,
      ),
      pick(
        "Serum",
        "The Inkey List",
        "15% Vitamin C + EGF Serum",
        "Morning brightening option — confirm texture and packaging at retailer.",
        INKEY_VITC,
      ),
    ],
    sections: [
      {
        heading: "Opened windows for L-ascorbic acid vs derivatives",
        paragraphs: [
          "L-ascorbic acid formulas often lose punch within a few months after opening, even when the printed PAO looks generous. Plan on finishing a working bottle in roughly three to six months if the brand does not print a tighter window — and sooner if the liquid darkens. Giant multi-ounce bottles are a false economy when half the serum oxidizes on the shelf.",
          "Derivative forms such as ascorbyl glucoside or other stabilized vitamin C esters can feel more stable day to day, but they are not immortal. Follow any PAO on the pack, still watch for color and smell shifts, and replace anything that turns brown or metallic. Unopened backups want cool, dark storage until you crack them — see [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
          "Airless pumps and opaque tubes slow oxidation better than clear droppers left half-open on a sunny vanity. If you love a dropper formula, keep the tip wiped, never leave it resting in the bottle neck overnight, and close the cap the moment you finish dispensing.",
        ],
      },
      {
        heading: "Oxidation and color cues that mean replace",
        paragraphs: [
          "Fresh L-ascorbic acid serums are often water-clear to pale straw. Meaningful darkening toward deep orange, amber, or brown is the classic oxidation cue — treat it as a stop sign even if you have product left. A faint creaminess can appear with some emulsions; a sudden muddy brown is different.",
          "Smell matters alongside color. A sharp metallic, sour, or “old juice” note that was not there on day one usually means the antioxidant has broken down. Texture clues include unexpected crystals, stringy thickening, or a watery separation that will not remix after a gentle roll between your palms.",
          "Skip the “it still feels fine” experiment on your face. Oxidized vitamin C is more likely to irritate and less likely to deliver the brightening you bought it for. When in doubt, open a fresh bottle and log it in the [expiry checker](/tools/expiry-checker).",
        ],
      },
      {
        heading: "Where to keep the bottle so it ages slower",
        paragraphs: [
          "Heat and light speed oxidation. A cool, dark drawer beats a windowsill or a steamy shower cabinet. Amber or opaque packaging helps; clear glass on a lit vanity works against you. Fridge storage is optional for some formulas — useful if your bathroom runs hot — but avoid freezing, condensation in the neck, and dirty droppers going back into a cold bottle.",
          "Dispense onto clean fingertips or the back of your hand; do not touch the dropper to wet skin or a damp cotton pad and then return it to the bottle. Water and skin oils introduced into a low-pH serum invite mess and can nudge color change earlier than the calendar suggests.",
        ],
        table: {
          caption: "Vitamin C storage habits that slow oxidation",
          headers: ["Habit", "Why it helps", "Skip this"],
          rows: [
            [
              "Opaque or amber bottle, capped tight",
              "Limits light and air that drive L-ascorbic acid breakdown",
              "Leaving the dropper propped open on the vanity",
            ],
            [
              "Cool, dark drawer",
              "Slows heat-driven color darkening",
              "Windowsill, hot car, or shower niche",
            ],
            [
              "Wipe the tip before resealing",
              "Keeps residue from crusting and sealing poorly",
              "Dipping a used dropper back into the bottle",
            ],
            [
              "Smaller bottle you will finish",
              "Less half-used liquid sitting for months",
              "Bulk size you open once a week",
            ],
          ],
        },
      },
      {
        heading: "When to buy a fresh bottle",
        paragraphs: [
          `Replace when color darkens meaningfully, when PAO ends, or when smell or texture turns. Fresh picks: ${shopLine("CeraVe Skin Renewing Vitamin C Serum", CERAVE_VITC)}, ${shopLine("The Ordinary Ascorbyl Glucoside Solution 12%", TO_ASCORBYL_GLUC)}, or The Inkey List vitamin C ([Dermstore search](${INKEY_VITC})). Derivatives can buy you a calmer open window; pure L-ascorbic acid still wants a finish-fast mindset.`,
          "Morning vitamin C pairs with daily SPF — [how long does sunscreen last](/guides/how-long-does-sunscreen-last) covers the bottle that protects the serum’s work. If you also keep a hydrating serum in rotation, [how long does hyaluronic acid serum last](/guides/how-long-does-hyaluronic-acid-serum-last) uses different spoilage cues than oxidation color.",
          "Write the open date on masking tape under the bottle or in the [expiry checker](/tools/expiry-checker) the same morning you crack the seal. Future-you will not remember “sometime in spring.”",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Budget-friendly morning stack when you add vitamin C carefully.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-drugstore-vitamin-c-serum",
        label: "Best drugstore vitamin C serum",
      },
      {
        slug: "how-to-layer-niacinamide-and-vitamin-c",
        label: "How to layer niacinamide and vitamin C",
      },
      {
        slug: "vitamin-c-vs-niacinamide-for-dull-skin",
        label: "Vitamin C vs niacinamide for dull skin",
      },
      SIBLING_SUNSCREEN,
      SIBLING_HA,
      SIBLING_UNOPENED,
    ],
    faqs: [
      {
        question: "Is a dark orange vitamin C serum still okay?",
        answer:
          "Treat strong darkening as a cue to replace. Mild cream-to-straw shifts can happen with some formulas; deep orange, brown, or a metallic smell means open a new bottle rather than finishing the old one.",
      },
      {
        question: "Should I refrigerate vitamin C?",
        answer:
          "Cool, dark storage helps. Fridge storage is optional for heat-prone bathrooms — avoid freezing, keep the dropper clean, and do not store the bottle where condensation drips into the neck.",
      },
      {
        question: "How often should I open a new bottle?",
        answer:
          "Often within a few months for L-ascorbic acid. Smaller bottles you finish beat large ones that sit half-used. Derivatives may last longer after opening, but color and smell still win over wishful thinking.",
      },
      {
        question: "Does a pump packaging last longer than a dropper?",
        answer:
          "Airless pumps usually expose less oxygen per use than open droppers, which can slow visible oxidation. Packaging helps; it does not erase PAO or a bottle that already turned brown.",
      },
      {
        question: "Can I mix leftover vitamin C into moisturizer to use it up?",
        answer:
          "Better not. Mixing an oxidizing serum into cream contaminates both, muddies open dates, and can irritate. Finish or discard the serum on its own timeline.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. GlowGuide shares general product-care education. Persistent irritation or unexpected reactions need a clinician.",
      },
    ],
  },

  {
    slug: "how-long-does-retinol-last",
    title: "How long does retinol last?",
    description:
      "Conservative guidance on how long retinol and retinoid products last after opening, storage tips, spoilage cues, and when to replace.",
    eyebrow: "Shelf life",
    intro: `Retinol and related retinoids are light- and air-sensitive actives — the night cream that sits uncapped under a vanity lamp is working against itself. GlowGuide treats opened retinol as a months-long project, not a multi-year shelf ornament: log the first crack of the seal in the [expiry checker](/tools/expiry-checker), prefer opaque tubes or pumps over open jars when you can, and replace anything that smells, separates, or looks newly yellowed. For how to introduce it without torching your barrier, start with [retinol routine for beginners](/guides/retinol-routine-for-beginners) or [best retinol for beginners](/guides/best-retinol-for-beginners).`,
    quickPicks: [
      pick(
        "Treatment",
        "CeraVe",
        "Resurfacing Retinol Serum",
        "Beginner-friendly retinol serum many faces start with.",
        CERAVE_RET,
        CERAVE_RET_CA,
      ),
      pick(
        "Treatment",
        "The Ordinary",
        "Retinol 0.2% in Squalane",
        "Low-strength night option in an oil base.",
        TO_RET_02,
      ),
    ],
    sections: [
      {
        heading: "Typical open life for leave-on retinoids",
        paragraphs: [
          "Many over-the-counter leave-on retinols are finished within about six to twelve months after opening when no PAO symbol is printed. Prefer the printed PAO when it exists — that months-after-opening window starts the night you first pump or unscrew the pack, not the day you bought it.",
          "Slow, twice-weekly use still ages the formula. Open time counts even if the bottle feels “barely used.” Buy a smaller size if you are a cautious beginner; a half-full jar from two years ago is not a savings. Unopened backups still want cool, dark storage — see [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
          "Oil-based retinol serums and cream emulsions can age differently in texture, but both lose reliability when air and light get repeated access. Discard sooner if the formula separates oddly, shifts color, or smells off compared with week one.",
        ],
      },
      {
        heading: "Air and light sensitivity — why packaging matters",
        paragraphs: [
          "Retinol breaks down with oxygen and UV exposure. Clear jars left open while you do other steps invite both. Opaque tubes, airless pumps, and tightly capped droppers limit the dose of air that hits the remaining product after each use. If your favorite comes in a jar, scoop with a clean spatula, close the lid immediately, and keep the jar in a dark drawer — not on a lit counter.",
          "Bathroom steam is another quiet enemy. Heat softens emulsions and can nudge separation; light from vanity bulbs does the rest. A bedroom drawer or cool cabinet is kinder than the shower niche next to your cleanser.",
          "Do not “air out” a thick retinol cream by leaving the lid off. That habit belongs in cooking, not retinoid care. Cap, pump closed, tube rolled — every night.",
        ],
      },
      {
        heading: "Spoilage cues that are not normal adjustment",
        paragraphs: [
          "Unexpected yellowing or browning, oil separation that will not remix, or a strong off smell compared with day one are product problems — replace the bottle. More peeling than your usual ramp-up period without other routine changes can also mean a degraded formula; pause use, check smell and texture, and open a fresh pack if the old one looks wrong.",
          "Normal beginner dryness is not the same as a rancid or separated cream. For routine fixes when skin peels but the bottle still looks fine, see [why is my skin peeling after retinol](/guides/why-is-my-skin-peeling-after-retinol).",
        ],
        table: {
          caption: "Retinol packaging and storage that protect potency",
          headers: ["Choice", "Benefit", "Watch-out"],
          rows: [
            [
              "Opaque tube or airless pump",
              "Less air and light per use than a wide jar",
              "Clear jar left open under vanity lights",
            ],
            [
              "Cool, dark drawer",
              "Slows heat- and light-driven breakdown",
              "Steamy shower shelf or sunny windowsill",
            ],
            [
              "Cap closed between steps",
              "Limits oxygen hitting the remaining cream",
              "Leaving the lid off while you floss or scroll",
            ],
            [
              "Smaller beginner size",
              "You finish before the open window ends",
              "Giant jar used twice a week for years",
            ],
          ],
        },
      },
      {
        heading: "Replace timing and what to buy next",
        paragraphs: [
          `Replace at the end of PAO, around the six-to-twelve-month opened window when no PAO is printed, or immediately if smell or texture fails. Fresh starts: ${shopLine("CeraVe Resurfacing Retinol Serum", CERAVE_RET, CERAVE_RET_CA)} or ${shopLine("The Ordinary Retinol 0.2% in Squalane", TO_RET_02)}.`,
          "Morning SPF still matters on retinol nights — [how long does sunscreen last](/guides/how-long-does-sunscreen-last). If you also rotate acids, do not assume the same open rules; see [how long do exfoliating acids last](/guides/how-long-does-exfoliating-acids-last) and keep cream current via [how long does moisturizer last](/guides/how-long-does-moisturizer-last).",
          "Record the new open date in the [expiry checker](/tools/expiry-checker) the night you start the bottle so the next repurchase is not a guess.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Quiet basics before you add a retinoid night.",
      },
    ],
    relatedGuides: [
      { slug: "retinol-routine-for-beginners", label: "How to start a retinol routine" },
      { slug: "best-retinol-for-beginners", label: "Best retinol for beginners" },
      { slug: "retinol-vs-bakuchiol", label: "Retinol vs bakuchiol" },
      SIBLING_SUNSCREEN,
      SIBLING_ACIDS,
      SIBLING_MOIST,
    ],
    faqs: [
      {
        question: "Does retinol expire if I only use it twice a week?",
        answer:
          "Yes — open time still counts. Slow use is a reason to buy smaller bottles, not to keep one jar for years while air and light chip away at the formula.",
      },
      {
        question: "Can I keep retinol in the fridge?",
        answer:
          "Cool storage helps some formulas. Avoid freezing, follow any brand note on the pack, and keep lids sealed so condensation does not drip into a jar.",
      },
      {
        question: "Is peeling a sign the bottle is expired?",
        answer:
          "Not by itself. Peeling can be normal adjustment. Replace the bottle if smell, color, or separation look wrong, and see [why is my skin peeling after retinol](/guides/why-is-my-skin-peeling-after-retinol) for routine fixes.",
      },
      {
        question: "Are clear jars worse than opaque tubes for retinol?",
        answer:
          "Often yes for light exposure. If you prefer a jar, scoop cleanly, close immediately, and store it in the dark. Tubes and airless pumps are usually kinder to air- and light-sensitive retinoids.",
      },
      {
        question: "Can I decant retinol into a prettier bottle?",
        answer:
          "Skip it. Decanting adds air, light, and contamination risk. Keep the original opaque pack and track the open date instead.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. GlowGuide offers general product-care notes. Prescription retinoids and persistent irritation belong with a clinician.",
      },
    ],
  },

  {
    slug: "how-long-does-moisturizer-last",
    title: "How long does moisturizer last?",
    description:
      "How long face moisturizers typically last after opening, jar vs pump contamination, spoilage signs, storage tips, and when to replace cream.",
    eyebrow: "Shelf life",
    intro: `Face creams and lotions are everyday workhorses — and the pack format decides how much bathroom life they can take. Wide jars invite fingers (and whatever those fingers just touched); tubes and pumps keep more of the emulsion sealed. GlowGuide logs open dates in the [expiry checker](/tools/expiry-checker), scoops jars cleanly, and replaces cream when smell, water separation, or odd graininess shows up. For picks by skin type see [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin) or [best ceramide moisturizer for sensitive skin](/guides/best-ceramide-moisturizer-for-sensitive-skin).`,
    quickPicks: [
      pick(
        "Moisturizer",
        "CeraVe",
        "Moisturizing Cream",
        "Rich ceramide cream many dry faces finish before it ages out.",
        CERAVE_CREAM,
        CERAVE_CREAM_CA,
      ),
      pick(
        "Moisturizer",
        "CeraVe",
        "PM Facial Moisturizing Lotion",
        "Lighter lotion when a tub feels heavy.",
        CERAVE_PM,
      ),
      pick(
        "Moisturizer",
        "La Roche-Posay",
        "Toleriane Double Repair",
        "Barrier-minded lotion alternative.",
        LRP_TOLERIANE,
      ),
    ],
    sections: [
      {
        heading: "Opened cream timelines that actually hold up",
        paragraphs: [
          "Creams and lotions are commonly finished within about six to twelve months after opening when no PAO is listed. Prefer the printed PAO months-after-opening symbol when it appears on the tub or carton — that clock starts the day you break the seal, not the day the cream arrived in a tote bag.",
          "Rich barrier creams you use morning and night often empty before they age out. Lightweight lotions you dab on sparsely can linger past a sensible open window, which is when smell and texture checks matter more than the last smear at the bottom. Unopened tubs still follow printed expiry — [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
        ],
      },
      {
        heading: "Jar vs tube vs pump — contamination is the real difference",
        paragraphs: [
          "Jar moisturizers are not “bad,” but they ask for hygiene. Digging in after touching your face, phone, or a damp washcloth introduces microbes the preservative system was not designed to fight every night. Use washed hands or a clean spatula, take what you need, and close the lid before you spread cream — do not leave the jar open while you do other steps.",
          "Tubes and pumps keep most of the emulsion behind a smaller opening. Wipe the nozzle if residue builds, and do not suck cream back into a tube with wet fingers. If you love a tub for texture, treat the surface like a food jar: no double-dipping after facial contact, and no adding water “to loosen” a thick cream.",
          "Family-shared jars age faster in practice because more hands visit the surface. Personal tubs with a spatula habit last cleaner than a bathroom-counter free-for-all.",
        ],
      },
      {
        heading: "Smell, separation, and other stop signs",
        paragraphs: [
          "A watery layer that will not remix, newly grainy or curdled texture, mold spots, color streaks, or a rancid or yeasty smell compared with day one all mean replace — do not stir and hope. Mild settling that remixes with a clean spatula can be fine for some emulsions; permanent split or fuzz is not.",
          "Stinging that appears only with this cream, with no other routine changes, can also signal a spoiled or contaminated jar. Pause, inspect, and open a fresh pack if the old one looks wrong.",
        ],
        table: {
          caption: "Moisturizer pack formats and hygiene habits",
          headers: ["Format", "Hygiene upside", "Habit to keep"],
          rows: [
            [
              "Wide jar",
              "Easy to scoop rich cream",
              "Clean spatula or washed hands; lid closed between steps",
            ],
            [
              "Tube",
              "Less finger contact with the bulk formula",
              "Wipe the nozzle; do not introduce water into the opening",
            ],
            [
              "Pump bottle",
              "Metered dose with a sealed reservoir",
              "Rinse residue off the pump head; store upright",
            ],
            [
              "Travel mini",
              "Finish-fast size for trips",
              "Discard after heat-damaged travel or an uncapped toiletry bag",
            ],
          ],
        },
      },
      {
        heading: "When to replace and what to put on the shelf next",
        paragraphs: [
          `Replace at PAO end, within the general six-to-twelve-month opened window, or immediately if contamination shows. Reliable refills: ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)}, ${shopLine("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)}, or ${shopLine("La Roche-Posay Toleriane Double Repair", LRP_TOLERIANE)}.`,
          "Neighboring pages: [how long does cleanser last](/guides/how-long-does-cleanser-last) for the wash beside the cream, [how long does face oil last](/guides/how-long-does-face-oil-last) if you seal with oil, and [how long does eye cream last](/guides/how-long-does-eye-cream-last) for small orbital jars.",
          "Track the new tub in the [expiry checker](/tools/expiry-checker) so the next open date is not lost under the sink.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Cleanser-plus-cream basics that are easy to finish on time.",
      },
    ],
    relatedGuides: [
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
      {
        slug: "best-ceramide-moisturizer-for-sensitive-skin",
        label: "Best ceramide moisturizer for sensitive skin",
      },
      { slug: "best-moisturizer-for-oily-skin", label: "Best moisturizer for oily skin" },
      { slug: "skin-barrier-repair-routine", label: "Skin barrier repair routine" },
      SIBLING_CLEANSER,
      SIBLING_OIL,
      SIBLING_EYE,
    ],
    faqs: [
      {
        question: "Are jar moisturizers less safe than pumps?",
        answer:
          "Jars can pick up more contamination from fingers. Use a clean spatula or washed hands, close the lid between steps, and replace sooner if the cream looks or smells wrong. Tubes and pumps reduce finger contact with the bulk formula.",
      },
      {
        question: "Can I add water to stretch a thick cream?",
        answer:
          "No. Diluting the original jar or bottle can invite contamination and break the emulsion. Use less cream, warm it between clean hands, or switch to a lotion texture instead.",
      },
      {
        question: "Does a humidifier change how long cream lasts?",
        answer:
          "It changes how your skin feels, not the printed PAO. Still store cream cool and capped away from steam when you can.",
      },
      {
        question: "Is a watery layer on top always expired?",
        answer:
          "Gentle remixing can be fine for some emulsions. Permanent separation, graininess, mold, or a rancid smell means replace — do not keep stirring a spoiled tub.",
      },
      {
        question: "Should I keep moisturizer in the fridge?",
        answer:
          "Cool storage helps in a hot bathroom, but refrigeration is optional. Avoid freezing and condensation dripping into an open jar.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. GlowGuide shares general product-care education. Infected-looking rashes or mold contact on broken skin need clinical care.",
      },
    ],
  },

  {
    slug: "how-long-does-cleanser-last",
    title: "How long does cleanser last?",
    description:
      "How long facial cleansers typically last after opening, spoilage signs, storage tips, and when to replace a wash GlowGuide keeps claims cosmetic-safe.",
    eyebrow: "Shelf life",
    intro: `Rinse-off cleansers often outlast leave-on actives, but an open wash still ages — especially when shower water sits in the neck of a flip-top or when a jar balm meets wet fingers twice a day. GlowGuide logs the first crack of a new bottle in the [expiry checker](/tools/expiry-checker), prefers pumps over open jars for hygiene, and replaces anything that smells sour or separates for good. When you are ready to refill, see [best gentle cleanser for sensitive skin](/guides/best-gentle-cleanser-for-sensitive-skin) or [best cleanser for oily acne-prone skin](/guides/best-cleanser-for-oily-acne-prone-skin).`,
    quickPicks: [
      pick(
        "Cleanser",
        "CeraVe",
        "Hydrating Facial Cleanser",
        "Fragrance-aware wash that many skin types finish within a year.",
        CERAVE_HYDRATING,
        CERAVE_HYDRATING_CA,
      ),
      pick(
        "Cleanser",
        "CeraVe",
        "Foaming Facial Cleanser",
        "Clearer rinse for oilier faces.",
        CERAVE_FOAMING,
      ),
      pick(
        "Cleanser",
        "Vanicream",
        "Gentle Facial Cleanser",
        "Minimal formula when sensitivity is the priority.",
        VANICREAM,
      ),
    ],
    sections: [
      {
        heading: "How long an opened wash usually stays workable",
        paragraphs: [
          "Rinse-off cleansers are often fine for about twelve months after opening when sealed well and no PAO is listed. Follow the printed PAO when it appears — that months-after-opening window starts the day you first use the bottle, not the day it sat in a shopping bag.",
          "Large family bottles that sit half-full for years are not automatically better value. Once opened, the unopened rules stop applying — see [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last) for sealed backups you have not cracked yet.",
          "Gel cleansers, cream washes, and oil balms can spoil in different ways — sour smell for watery gels, rancid notes for oil balms — so learn the day-one scent of your specific formula.",
        ],
      },
      {
        heading: "Pump vs jar vs flip-top — hygiene at the sink",
        paragraphs: [
          "Pump bottles keep most of the formula sealed and meter a dose without wet hands diving into the bulk product. Wipe the pump head if residue builds, and store upright so the formula does not pool and dry in the mechanism. Flip-tops and squeeze tubes work well when you cap them tightly so shower spray does not dilute the neck.",
          "Jar cleansers and cleansing balms ask more of you. Scoop with dry, clean fingers or a spatula — never dig in after washing your face and go back for more with the same wet hands. Water introduced into a jar is a contamination shortcut. If your favorite balm only comes in a tub, keep a dedicated scoop nearby and close the lid between uses.",
          "Shared family washes age messier in practice. Personal bottles, or a pump everyone uses without dipping, stay cleaner than an open jar on a crowded shower ledge.",
        ],
      },
      {
        heading: "Sour smell, chunks, and other replace cues",
        paragraphs: [
          "Smell that turns sour or rancid, permanent separation, unexpected chunks, or a dramatic color shift from day one all mean replace. Mild gel settling that remixes can be fine; fuzzy growth or a newly chemical odor is not.",
          "A bottle that suddenly stings eyes or skin when it never did before — with no other routine change — deserves a pause and a fresh wash if the old one looks or smells wrong.",
        ],
        table: {
          caption: "Cleanser packaging and sink habits",
          headers: ["Pack", "Hygiene note", "Daily habit"],
          rows: [
            [
              "Pump bottle",
              "Least finger contact with the bulk formula",
              "Wipe the pump tip; store upright",
            ],
            [
              "Flip-top or tube",
              "Good seal if capped after every wash",
              "Keep shower water out of the neck",
            ],
            [
              "Jar balm or cream cleanser",
              "Highest contamination risk from wet fingers",
              "Dry scoop or spatula; lid closed between uses",
            ],
            [
              "Travel mini",
              "Finish-fast, but toiletry bags get hot",
              "Discard after heat damage or an uncapped trip",
            ],
          ],
        },
      },
      {
        heading: "When to replace and easy refills",
        paragraphs: [
          `Replace around a year after opening when no PAO is printed, sooner if smell or texture fails. Easy refills: ${shopLine("CeraVe Hydrating Facial Cleanser", CERAVE_HYDRATING, CERAVE_HYDRATING_CA)}, ${shopLine("CeraVe Foaming Facial Cleanser", CERAVE_FOAMING)}, or ${shopLine("Vanicream Gentle Facial Cleanser", VANICREAM)}.`,
          "Pair with [how long does moisturizer last](/guides/how-long-does-moisturizer-last) so the cream beside the wash stays current, and keep acid nights honest via [how long do exfoliating acids last](/guides/how-long-does-exfoliating-acids-last).",
          "Log the new bottle in the [expiry checker](/tools/expiry-checker) the morning you open it — sink products are easy to forget because they feel forever.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Cleanser-first budget stack that is easy to repurchase on time.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-gentle-cleanser-for-sensitive-skin",
        label: "Best gentle cleanser for sensitive skin",
      },
      {
        slug: "best-cleanser-for-oily-acne-prone-skin",
        label: "Best cleanser for oily acne-prone skin",
      },
      { slug: "skincare-routine-under-50", label: "Drugstore skincare routine" },
      SIBLING_MOIST,
      SIBLING_ACIDS,
      SIBLING_UNOPENED,
    ],
    faqs: [
      {
        question: "Can shower steam shorten cleanser shelf life?",
        answer:
          "Steam and standing water in the neck can encourage mess. Cap tightly, prefer a pump when you can, and store outside the wettest zone when space allows.",
      },
      {
        question: "Is a separated gel cleanser always expired?",
        answer:
          "Gentle remixing can be fine for some formulas. Permanent separation, chunks, or a sour smell means replace it.",
      },
      {
        question: "Do travel minis last as long as full sizes?",
        answer:
          "Open-date rules are similar. Discard after heat-damaged travel or if the mini sat uncapped in a toiletry bag.",
      },
      {
        question: "Are jar cleansing balms riskier than pump gels?",
        answer:
          "Often yes for contamination, because wet fingers visit the surface. Scoop dry, use a spatula, and close the lid — or switch to a tube or pump if jars keep going cloudy.",
      },
      {
        question: "Can I dilute a thick cleanser with water in the bottle?",
        answer:
          "No. Adding water invites contamination and can break preservative balance. Dispense less product or choose a lighter wash instead.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. GlowGuide shares general product-care notes. Eye exposure reactions or infected-looking rashes need a clinician.",
      },
    ],
  },

  {
    slug: "how-long-does-face-oil-last",
    title: "How long does face oil last?",
    description:
      "How long face oils typically last after opening, rancid smell cues, storage tips, and when to replace plant oils and squalane.",
    eyebrow: "Shelf life",
    intro: `Plant oils go rancid — your nose is often clearer than the calendar. GlowGuide tracks open dates in the [expiry checker](/tools/expiry-checker), keeps bottles cool and capped away from vanity lamps, and replaces oil when the scent turns like old crayons, paint, or stale nuts. A simple seal such as The Ordinary squalane sits well after cream for many dry faces, but even stable oils are not a forever stash once air and heat keep visiting the dropper.`,
    quickPicks: [
      pick(
        "Oil",
        "The Ordinary",
        "100% Plant-Derived Squalane",
        "Minimal oil seal that is easy to finish in a year.",
        TO_SQUALANE,
      ),
      pick(
        "Moisturizer",
        "CeraVe",
        "Moisturizing Cream",
        "Cream base before oil on the driest nights.",
        CERAVE_CREAM,
        CERAVE_CREAM_CA,
      ),
    ],
    sections: [
      {
        heading: "Opened timelines for seed oils vs squalane",
        paragraphs: [
          "Many face oils are finished within about six to twelve months after opening when no PAO is listed. Prefer printed PAO. Buy smaller bottles if you only use a few drops a week — slow use still ages the oil while oxygen and light work on what is left in the bottle.",
          "Unsaturated plant seed oils (rosehip, hemp, many blends with a nutty aroma) tend to go rancid faster than more stable options such as squalane. Stability is relative: squalane often lasts more gracefully, but open-date rules and smell checks still apply. Unopened oil likes cool, dark storage — [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
          "Blends with essential oils or fragrance can smell complex when fresh — learn the day-one scent so you can spot a rancid shift later, rather than assuming every strong aroma means spoil.",
        ],
      },
      {
        heading: "Rancidity — smell first, then look",
        paragraphs: [
          "Rancid oil smells sharp, crayon-like, paint-like, or like stale nuts compared with the fresh bottle. Trust that cue even if the liquid still looks pretty. Clouding, unexpected thickening, or odd separation that will not clear after a gentle warm-up in your hands are secondary stop signs.",
          "Skin that suddenly stings with an oil that used to feel comfortable can also mean the bottle aged out — especially if smell shifted. Do not blend leftover oils into one dropper to “use them up”; mixing ages and contaminates unpredictably.",
          "If you travel with oil, keep the dropper capped in a cool toiletry pocket — hot cars and beach bags accelerate rancidity the same way they ruin sunscreen emulsions.",
        ],
      },
      {
        heading: "Light, heat, and dropper habits",
        paragraphs: [
          "Keep oils away from heat and bright light. Close droppers tightly after each use, and wipe the tip so crusted oil does not prop the cap open. Do not leave the bottle open on a sunny vanity while you do other steps — every minute of air and light nudges oxidation.",
          "Amber glass helps; a clear bottle on a lit counter works against you. Skip the steamy shower niche. A cool drawer is kinder than a windowsill, and a fridge is optional for fragile seed oils if the brand allows it — avoid freezing and wet droppers going back into a cold bottle.",
        ],
        table: {
          caption: "Face oil storage that slows rancidity",
          headers: ["Factor", "Better habit", "Riskier habit"],
          rows: [
            [
              "Light",
              "Amber bottle in a dark drawer",
              "Clear glass under vanity bulbs",
            ],
            [
              "Heat",
              "Cool cabinet away from showers",
              "Hot car or sunny windowsill",
            ],
            [
              "Air",
              "Cap closed the moment you dispense",
              "Dropper left sitting in an open neck",
            ],
            [
              "Use rate",
              "Small bottle you finish in months",
              "Large blend used twice a month for years",
            ],
          ],
        },
      },
      {
        heading: "When to replace and simple refills",
        paragraphs: [
          `Replace at PAO end, within the general six-to-twelve-month opened window, or as soon as the smell turns. A simple refill: ${shopLine("The Ordinary 100% Plant-Derived Squalane", TO_SQUALANE)} after ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} on dry nights.`,
          "Related shelf life: [how long does moisturizer last](/guides/how-long-does-moisturizer-last) for the cream under the oil, and [how long does eye cream last](/guides/how-long-does-eye-cream-last) if you keep a separate orbital product.",
          "Log the new bottle in the [expiry checker](/tools/expiry-checker) so the next repurchase is not driven by a mystery scent alone.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Cream-first path; add oil only if dryness remains.",
      },
    ],
    relatedGuides: [
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
      { slug: "skin-barrier-repair-routine", label: "Skin barrier repair routine" },
      { slug: "winter-skincare-routine-for-dry-skin", label: "Winter skincare for dry skin" },
      SIBLING_MOIST,
      SIBLING_EYE,
      SIBLING_UNOPENED,
    ],
    faqs: [
      {
        question: "Does squalane go rancid like plant seed oils?",
        answer:
          "It is often more stable than many seed oils, but open-date and smell rules still apply. Replace if the scent turns crayon-like or sharp compared with day one.",
      },
      {
        question: "Can I mix leftover oils into one bottle?",
        answer:
          "Better not. Mixing ages and contaminates unpredictably. Finish or discard each bottle on its own timeline.",
      },
      {
        question: "Why does my oil smell fine but feel sticky?",
        answer:
          "You may be using too much, or the formula does not suit humidity. Stickiness alone is not always expiry — smell and clouding are clearer cues.",
      },
      {
        question: "Should I refrigerate rosehip or similar seed oils?",
        answer:
          "Cool, dark storage helps fragile seed oils. Fridge storage is optional if the brand allows it — avoid freezing and keep the dropper clean and dry.",
      },
      {
        question: "Can I keep using oil that smells faintly different but looks clear?",
        answer:
          "Smell is the primary rancidity cue. If the scent shifted toward crayons, paint, or stale nuts, replace even if the liquid still looks clear.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. GlowGuide shares general product-care education. Persistent dermatitis after an oil needs a clinician’s eye.",
      },
    ],
  },

  {
    slug: "how-long-does-eye-cream-last",
    title: "How long does eye cream last?",
    description:
      "How long eye creams typically last after opening, contamination tips, spoilage signs, and when to replace under-eye products.",
    eyebrow: "Shelf life",
    intro: `Eye-area leave-ons sit on thin skin and often live in tiny jars — a small surface area that still sees a lot of fingertip traffic. GlowGuide tracks open dates with the [expiry checker](/tools/expiry-checker), treats dirty digs into a petite pot as a contamination risk, and replaces cream that separates, smells off, or stings newly. See [best eye cream for dark circles](/guides/best-eye-cream-for-dark-circles) when you are choosing a refill. Many people can also use a gentle face moisturizer carefully around the orbital bone instead of keeping a second open jar.`,
    quickPicks: [
      pick(
        "Eye cream",
        "CeraVe",
        "Eye Repair Cream",
        "Drugstore peptide and caffeine cream for dry under-eyes.",
        CERAVE_EYE,
      ),
      pick(
        "Moisturizer",
        "CeraVe",
        "Moisturizing Cream",
        "Face cream many people carefully use near the eye area instead of a separate jar.",
        CERAVE_CREAM,
        CERAVE_CREAM_CA,
      ),
    ],
    sections: [
      {
        heading: "Opened windows for orbital leave-ons",
        paragraphs: [
          "Eye-area leave-ons are often replaced within about six to twelve months after opening when no PAO is listed. Prefer printed PAO. Discard sooner if contamination is possible — do not share eye products between people, and do not keep a jar that looks cloudy after months of fingertip dips.",
          "Small jars empty slowly if you use a rice-grain amount, which means open time can outlast the calendar you hoped for. That is a reason to buy travel sizes or tubes, not to stretch a contaminated pot. Sealed backups follow printed expiry — [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
        ],
      },
      {
        heading: "Small jars and contamination near the eyes",
        paragraphs: [
          "Petite jars concentrate the hygiene problem: every scoop visits a small surface, and fingers that just touched lashes, mascara, or the under-eye area can carry microbes back into the cream. Use a clean spatula or freshly washed fingertips, take what you need, and close the lid before you pat product on — never dip after contacting the eye area and go back into the jar.",
          "Tubes with narrow tips are usually cleaner for the same reason pumps beat wide moisturizer jars. Wipe the tip, keep it capped, and do not “warm” product by scraping it back into the tube with a used finger. If your eye cream includes a retinoid, also respect air and light habits from [how long does retinol last](/guides/how-long-does-retinol-last).",
          "Sharing eye cream is a hard no. Personal pots only — the orbital skin does not need someone else’s flora.",
        ],
      },
      {
        heading: "Texture and sting cues that mean stop",
        paragraphs: [
          "Separation, graininess, unexpected color change, or an off smell compared with day one are replace cues. New stinging without other product changes can also mean the cream aged or contaminated — pause and inspect before you push through.",
          "Do not keep stirring a jar that looks moldy or permanently split. Mild settling that remixes cleanly can be fine; fuzz, streaks, or a yeasty smell are not.",
        ],
        table: {
          caption: "Eye cream formats and cleaner habits",
          headers: ["Format", "Contamination risk", "Better habit"],
          rows: [
            [
              "Small wide jar",
              "High — many fingertip visits to a tiny surface",
              "Clean spatula; lid closed before you pat on skin",
            ],
            [
              "Narrow tube",
              "Lower if the tip stays clean",
              "Wipe tip; never scrape used cream back in",
            ],
            [
              "Pump or airless",
              "Lowest finger contact with the bulk cream",
              "Store upright; log the open date",
            ],
            [
              "Face cream used near eyes",
              "Depends on the parent jar or tube",
              "Wash hands; use a fresh scoop for the orbital bone",
            ],
          ],
        },
      },
      {
        heading: "When to replace and refill options",
        paragraphs: [
          `Replace within the general six-to-twelve-month opened window, at PAO end, or immediately if the cream looks contaminated. A drugstore refill: ${shopLine("CeraVe Eye Repair Cream", CERAVE_EYE)}, or use ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} carefully around the orbital bone if you prefer one tub.`,
          "Sibling pages: [how long does moisturizer last](/guides/how-long-does-moisturizer-last) for jar-vs-tube cream habits, and [how long does face oil last](/guides/how-long-does-face-oil-last) if you seal dryness with oil elsewhere on the face.",
          "Log the new open date in the [expiry checker](/tools/expiry-checker) — tiny jars are easy to forget at the back of a drawer.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Keep the routine short so eye products do not sit half-used for years.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-eye-cream-for-dark-circles",
        label: "Best eye cream for dark circles",
      },
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
      { slug: "best-retinol-for-beginners", label: "Best retinol for beginners" },
      SIBLING_MOIST,
      SIBLING_RETINOL,
      SIBLING_OIL,
    ],
    faqs: [
      {
        question: "Do I need a separate eye cream for shelf-life reasons?",
        answer:
          "Not necessarily. A gentle face moisturizer used carefully can replace a separate jar for many people — fewer open products to track and one less small pot to contaminate.",
      },
      {
        question: "Can mascara rules apply to eye cream?",
        answer:
          "Eye cream is not mascara, but sharing and dirty fingertips are still bad habits. Keep tips clean, never double-dip after touching the eye area, and replace if contaminated.",
      },
      {
        question: "My eye cream separated — can I stir it?",
        answer:
          "If separation will not remix cleanly or smell is off, replace it. Do not keep stirring a jar that looks moldy or grainy.",
      },
      {
        question: "Why do small jars seem to go bad faster?",
        answer:
          "You often use them slowly, so open time stretches, and every scoop visits a tiny surface. Tubes, pumps, or a shared face cream used cleanly can be easier to keep hygienic.",
      },
      {
        question: "Can I use retinol eye cream past a year if it looks fine?",
        answer:
          "Prefer PAO and a six-to-twelve-month opened ceiling when no PAO is printed. Retinoid eye creams also dislike air and light — replace sooner if color or smell shifts.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. GlowGuide offers general product-care notes. Eye pain, swelling, or vision changes need urgent clinical care — not a new cream.",
      },
    ],
  },

  {
    slug: "how-long-does-hyaluronic-acid-serum-last",
    title: "How long does hyaluronic acid serum last?",
    description:
      "How long hyaluronic acid serums typically last after opening, cloudiness cues, storage tips, and when to replace HA GlowGuide keeps claims.",
    eyebrow: "Shelf life",
    intro: `Water-based hyaluronic acid serums are workhorse hydrators — and because they are mostly water, preservative systems and clean droppers matter as much as the humectant itself. GlowGuide logs the open date in the [expiry checker](/tools/expiry-checker), applies HA on damp skin, seals with cream, and replaces bottles that cloud, sour, or grow unexpected particles. For product picks see [best hyaluronic acid serum](/guides/best-hyaluronic-acid-serum) and layering notes in [how to layer serums](/guides/how-to-layer-serums).`,
    quickPicks: [
      pick(
        "Serum",
        "The Ordinary",
        "Hyaluronic Acid 2% + B5 (with Ceramides)",
        "Budget HA many faces finish within a year.",
        TO_HA,
        TO_HA_CA,
      ),
      pick(
        "Serum",
        "The Ordinary",
        "Niacinamide 10% + Zinc 1%",
        "Optional companion treatment — track its open date too.",
        TO_NIAC,
        TO_NIAC_CA,
      ),
      pick(
        "Moisturizer",
        "CeraVe",
        "Moisturizing Cream",
        "Seal HA on damp skin so it does not sit sticky and unused.",
        CERAVE_CREAM,
        CERAVE_CREAM_CA,
      ),
    ],
    sections: [
      {
        heading: "Opened life for water-based HA",
        paragraphs: [
          "Water-based HA serums are commonly finished within about six to twelve months after opening when no PAO is listed. Follow PAO when printed. Cloudiness, particles, or a sour smell are earlier stop signs than “I still have half a bottle.”",
          "Because these formulas are watery, they rely on preservative systems to stay safe after repeated dropper dips. Introducing tap water, wet fingers, or a damp cotton pad into the bottle short-circuits that protection. Unopened HA still prefers cool storage — [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
          "Multi-molecular HA blends and simple single-weight serums follow the same open-date logic. The humectant percentage does not rewrite PAO; hygiene and preservative integrity do.",
        ],
      },
      {
        heading: "Preservatives, damp skin, and why dilution is a bad idea",
        paragraphs: [
          "Hyaluronic acid loves water on the skin — that is why GlowGuide suggests applying it on a damp face, then sealing with moisturizer so the humectant does not sit sticky in dry air. That damp-skin step is for your face, not for the bottle. Never add water to “stretch” a serum; dilution invites contamination and can overwhelm the preservative balance the lab designed.",
          "Keep droppers clean and bottles capped. Dispense onto clean fingertips or the back of your hand; do not touch the tip to wet skin and return it to the reservoir. Heat and steam are not ideal either — a cool drawer beats a steamy shower cabinet for a water-rich serum.",
          "If you mix HA into a moisturizer jar to “simplify,” you contaminate both products and erase clean open dates. Layer on skin instead, and track each bottle separately in the [expiry checker](/tools/expiry-checker).",
        ],
      },
      {
        heading: "Cloudiness and texture changes that mean replace",
        paragraphs: [
          "Cloudiness, unexpected particles, mold-like spots, a sour smell, thinning to plain water, or thickening into gel clumps that will not spread are replace cues. Sticky feel alone is often too much product on dry skin — use less on damp skin, then cream — but stickiness plus sour smell or particles means open a new bottle.",
          "Travel minis and refillable droppers still need an open date. A leaky tip that sits wet between uses is a contamination risk — wipe the tip, recap, and replace early if the liquid looks cloudy after a trip.",
        ],
        table: {
          caption: "HA serum habits that protect a water-based formula",
          headers: ["Habit", "Why it matters", "Avoid"],
          rows: [
            [
              "Apply on damp skin, then cream",
              "Helps humectants feel comfortable without watering down the bottle",
              "Adding tap water into the serum",
            ],
            [
              "Clean, capped dropper",
              "Limits microbes entering a water-rich formula",
              "Touching the tip to wet skin then resealing",
            ],
            [
              "Cool, capped storage",
              "Supports preservative performance away from steam",
              "Shower niche or hot windowsill",
            ],
            [
              "Finish within PAO / 6–12 months",
              "Preservatives are not a forever guarantee after opening",
              "Half-used bottles sitting for years",
            ],
          ],
        },
      },
      {
        heading: "When to replace and what to buy next",
        paragraphs: [
          `Replace within the general six-to-twelve-month opened window, at PAO end, or sooner if the serum clouds or smells sour. A straightforward refill: ${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)} under ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)}.`,
          "Sibling shelf life: [how long does vitamin C serum last](/guides/how-long-does-vitamin-c-serum-last) for oxidation color cues that HA usually does not share, and [how long does moisturizer last](/guides/how-long-does-moisturizer-last) for the cream that seals hydration.",
          "Track the new bottle in the [expiry checker](/tools/expiry-checker) the day you open it.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "HA-plus-cream hydration that is easy to finish on schedule.",
      },
    ],
    relatedGuides: [
      { slug: "best-hyaluronic-acid-serum", label: "Best hyaluronic acid serum" },
      { slug: "how-to-layer-serums", label: "How to layer serums" },
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
      SIBLING_VITC,
      SIBLING_MOIST,
      SIBLING_CLEANSER,
    ],
    faqs: [
      {
        question: "Does HA serum expire faster in humid bathrooms?",
        answer:
          "Heat and steam are not ideal for a water-based bottle. Cap tightly and store cooler when you can; humidity alone does not rewrite PAO, but a steamy niche is still a poor home.",
      },
      {
        question: "Why does my HA feel sticky?",
        answer:
          "Often too much product on dry skin. Use less on damp skin, then cream. Stickiness is not always a spoilage sign — sour smell or particles are clearer cues.",
      },
      {
        question: "Can I mix HA into my moisturizer jar?",
        answer:
          "Better to layer on skin. Mixing into a jar contaminates both products and muddies open dates.",
      },
      {
        question: "Is cloudy HA always expired?",
        answer:
          "Unexpected cloudiness, particles, or a sour smell mean replace. If a formula was lightly opalescent from day one and still smells fine within PAO, compare against how it looked when new.",
      },
      {
        question: "Do preservative-free HA gels last as long?",
        answer:
          "Water-rich formulas without a robust preservative system are riskier after opening. Prefer products designed for multi-use bottles, finish them faster, and replace at the first cloud or sour note.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. GlowGuide shares general product-care education. Persistent irritation after a hydrating serum needs a clinician if it will not settle.",
      },
    ],
  },

  {
    slug: "how-long-does-exfoliating-acids-last",
    title: "How long do exfoliating acids last?",
    description:
      "How long AHA and BHA exfoliants typically last after opening, contamination cues, storage tips, and when to replace acid toners and liquids.",
    eyebrow: "Shelf life",
    intro: `Leave-on AHA and BHA liquids are often a year-long project once opened — if the bottle stays clean and the applicator does not ferry bathroom life back into the formula. GlowGuide logs the first use in the [expiry checker](/tools/expiry-checker), wipes the neck so the cap seals, and treats dunked-back pads as a contamination risk that leave-on liquids do not share with sealed pumps. For gentler use, pair with [drugstore skincare routine](/guides/skincare-routine-under-50) and barrier care in [skin barrier repair routine](/guides/skin-barrier-repair-routine).`,
    quickPicks: [
      pick(
        "Exfoliant",
        "Paula's Choice",
        "Skin Perfecting 2% BHA Liquid",
        "Leave-on BHA many people finish within a year.",
        PC_BHA,
      ),
      pick(
        "Exfoliant",
        "The Ordinary",
        "Salicylic Acid 2% Anhydrous Solution",
        "Budget BHA option — track open date like any acid.",
        TO_BHA,
      ),
      pick(
        "Exfoliant",
        "The Ordinary",
        "Glycolic Acid 7% Toning Solution",
        "AHA toner — replace if pads or liquid look off.",
        TO_GLYCOLIC,
      ),
    ],
    sections: [
      {
        heading: "Opened timelines for leave-on AHA and BHA",
        paragraphs: [
          "Leave-on AHA and BHA liquids are often finished within about twelve months after opening when no PAO is listed. Prefer printed PAO. Replace contaminated applicators and bottles that no longer seal. Unopened acids still follow printed expiry — [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
          "Anhydrous (water-free) BHA solutions and classic watery toners can feel different on skin, but both still age after opening. Track the open date either way, and do not assume a stronger tingle means the bottle is “still potent” if the liquid has clouded.",
        ],
      },
      {
        heading: "Leave-on liquids vs pads — two contamination stories",
        paragraphs: [
          "Pour-on liquids and dropper exfoliants stay cleaner when you dispense onto a fresh cotton pad or clean fingertips and never return a used pad to the bottle. Wipe the neck so the cap seats cleanly; crusted acid around the rim can keep a bottle from sealing and invites air and dust.",
          "Jarred or tubbed pads are a different hygiene story. Each pad you pull is fine; dunking a used pad back into the reservoir, or fishing with wet fingers, seeds the whole pack. Prefer single-use pads from a sealed stack, or pour liquid onto a clean pad every time. If a pad pack dries out, smells newly vinegary in a wrong way, or shows unexpected particles in the liquid, replace the whole product.",
          "Do not dilute acids with water in the original bottle to “make them gentler.” That invites contamination and muddies strength. Use less product, buffer with moisturizer, or choose a lower percentage instead.",
        ],
      },
      {
        heading: "Clouding, dried caps, and smell shifts",
        paragraphs: [
          "Liquid that clouds, separates, or grows unexpected particles is a stop sign. A cap or pad that dries out so the formula no longer spreads evenly is another. Some acids smell sharp when fresh — replace if the scent turns newly vinegary or off in a way that was not there on day one, or if the liquid looks wrong.",
        ],
        table: {
          caption: "Acid formats and cleaner use habits",
          headers: ["Format", "Shelf-life note", "Cleaner habit"],
          rows: [
            [
              "Leave-on liquid / toner",
              "Often ~12 months after opening if sealed well",
              "Pour onto a clean pad; wipe the bottle neck",
            ],
            [
              "Dropper treatment",
              "Air and light still age the formula",
              "Cap tight; do not touch tip to used pads",
            ],
            [
              "Pad jar or tub",
              "Shared reservoir — higher contamination risk",
              "Never return a used pad; discard if liquid looks off",
            ],
            [
              "Travel decant",
              "Extra air and unknown clean containers",
              "Prefer original packaging; skip kitchen-sink transfers",
            ],
          ],
        },
      },
      {
        heading: "When to replace and what to open next",
        paragraphs: [
          `Replace around a year after opening when no PAO is printed, or sooner if the liquid looks contaminated. Fresh options: Paula's Choice 2% BHA ([Paula's Choice](${PC_BHA})), ${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)}, or ${shopLine("The Ordinary Glycolic Acid 7% Toning Solution", TO_GLYCOLIC)}.`,
          "Do not stack a new acid with a new retinoid the same week — see [how long does retinol last](/guides/how-long-does-retinol-last) and keep SPF current via [how long does sunscreen last](/guides/how-long-does-sunscreen-last). Keep the wash beside them honest with [how long does cleanser last](/guides/how-long-does-cleanser-last).",
          "Record the open date in the [expiry checker](/tools/expiry-checker) so pad jars and liquids do not quietly age past a year.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Basics first; add acids only a few nights a week.",
      },
    ],
    relatedGuides: [
      { slug: "skincare-routine-under-50", label: "Drugstore skincare routine" },
      { slug: "skin-barrier-repair-routine", label: "Skin barrier repair routine" },
      { slug: "is-paulas-choice-2-bha-worth-it", label: "Is Paula's Choice 2% BHA worth it?" },
      SIBLING_RETINOL,
      SIBLING_SUNSCREEN,
      SIBLING_CLEANSER,
    ],
    faqs: [
      {
        question: "Can I pour leftover acid into a spray bottle?",
        answer:
          "Better not. Transferring invites contamination and makes open dates harder to track. Keep acids in the original pack.",
      },
      {
        question: "Do cotton pads in the bottle shorten shelf life?",
        answer:
          "Dunking used pads back in is a contamination risk. Pour onto a clean pad instead, and treat pad jars as a shared reservoir you never re-dip into.",
      },
      {
        question: "Is a stronger smell a sign acids expired?",
        answer:
          "Some acids smell sharp when fresh. Replace if the scent is newly vinegary or the liquid clouds unexpectedly compared with day one.",
      },
      {
        question: "Do leave-on liquids last longer than pad jars?",
        answer:
          "Liquids you pour onto a fresh pad often stay cleaner because you are not returning used material to the bottle. Pad jars can be fine if you never re-dunk — replace at the first odd look or smell.",
      },
      {
        question: "Can I water down a strong AHA in the original bottle?",
        answer:
          "No. Diluting in-bottle invites contamination and unclear strength. Use less, buffer with moisturizer, or buy a lower percentage.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. GlowGuide shares general product-care education. Chemical burns, severe peeling, or infected-looking skin need a clinician.",
      },
    ],
  },

  {
    slug: "how-long-does-unopened-skincare-last",
    title: "How long does unopened skincare last?",
    description:
      "How long sealed skincare typically lasts before opening, storage tips, printed expiry vs PAO, and how opened rules take over once you break the seal.",
    eyebrow: "Shelf life",
    intro: `Sealed products usually last until the printed expiry when stored cool and dry — then opened-date rules take over the moment you crack the seal. Use the [expiry checker](/tools/expiry-checker) for both unopened printed dates and post-open PAO windows. For category specifics, jump to [sunscreen](/guides/how-long-does-sunscreen-last), [vitamin C](/guides/how-long-does-vitamin-c-serum-last), or [moisturizer](/guides/how-long-does-moisturizer-last).`,
    quickPicks: [
      pick(
        "SPF",
        "EltaMD",
        "UV Clear SPF 46",
        "Buy what you will open before expiry — SPF is not a forever stash.",
        ELTAMD,
      ),
      pick(
        "Cleanser",
        "CeraVe",
        "Hydrating Facial Cleanser",
        "Staple wash that rotates well FIFO on a cool shelf.",
        CERAVE_HYDRATING,
        CERAVE_HYDRATING_CA,
      ),
      pick(
        "Serum",
        "The Ordinary",
        "Hyaluronic Acid 2% + B5 (with Ceramides)",
        "Small bottles you will finish beat sealed backups that sit for years.",
        TO_HA,
        TO_HA_CA,
      ),
    ],
    sections: [
      {
        heading: "How long unopened skincare typically lasts",
        paragraphs: [
          "Follow the printed expiry on the carton or bottle whenever one exists — especially for sunscreen.",
          "When no date is listed, many brands still expect products to be used within a few years of purchase if stored well. Treat that as a gentle ceiling, not a guarantee.",
          "Once you break the seal, switch to opened guidance for that category (often about 6–12 months for many leave-ons, about 12 months for many cleansers and acids, and shorter for L-ascorbic acid vitamin C).",
        ],
      },
      {
        heading: "Signs a sealed product is no longer fine",
        paragraphs: [
          "Package is swollen, leaking, or badly heat-warped.",
          "Printed expiry has already passed.",
          "Product looks or smells wrong the moment you open it — do not force a finish.",
        ],
      },
      {
        heading: "Storage tips for backups",
        paragraphs: [
          "Store cool and dry, away from bathrooms that steam daily if you can.",
          "Keep boxes sealed until you need them.",
          "Rotate stock — open older backups first (first in, first out).",
        ],
      },
      {
        heading: "When to open vs replace",
        paragraphs: [
          `Open older SPF and actives first. If a sealed sunscreen is past printed expiry, replace rather than “save” it — ${shopLine("EltaMD UV Clear", ELTAMD)} or a drugstore mineral you will actually wear. For daily staples, keep ${shopLine("CeraVe Hydrating Facial Cleanser", CERAVE_HYDRATING, CERAVE_HYDRATING_CA)} and ${shopLine("The Ordinary HA 2% + B5", TO_HA, TO_HA_CA)} in sizes you finish.`,
          "After opening, use the matching shelf-life guides: [sunscreen](/guides/how-long-does-sunscreen-last), [retinol](/guides/how-long-does-retinol-last), [cleanser](/guides/how-long-does-cleanser-last), and the rest of this series.",
          "Log both printed expiry and open dates in the [expiry checker](/tools/expiry-checker).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "A short stack is easier to finish before anything expires.",
      },
    ],
    relatedGuides: [
      SIBLING_SUNSCREEN,
      SIBLING_VITC,
      SIBLING_RETINOL,
      SIBLING_MOIST,
      SIBLING_CLEANSER,
      SIBLING_HA,
      SIBLING_ACIDS,
      { slug: "skincare-routine-order", label: "What order to apply skincare" },
      { slug: "skincare-routine-under-50", label: "Drugstore skincare routine" },
    ],
    faqs: [
      {
        question: "Is unopened skincare good forever if sealed?",
        answer:
          "No. Follow printed expiry, store cool and dry, and replace heat-warped or past-date products even if never opened.",
      },
      {
        question: "Does PAO apply before I open the product?",
        answer:
          "PAO counts from first opening. Before that, rely on printed expiry and sensible storage.",
      },
      {
        question: "Should I stockpile sunscreen on sale?",
        answer:
          "Only what you will use before printed expiry. Heat-damaged or expired SPF is not a win — see [how long does sunscreen last](/guides/how-long-does-sunscreen-last).",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. This is general product-care education for GlowGuide readers.",
      },
    ],
  },
];
