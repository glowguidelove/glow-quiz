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
      "Conservative guidance on sunscreen expiry after opening, heat damage cues, storage tips, and when to replace — plus shoppable daily SPF picks.",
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
    intro: `Vitamin C — especially L-ascorbic acid — is one of the fastest actives to age once air and light get in. Track your open date in the [expiry checker](/tools/expiry-checker), and treat darkening as a replace cue rather than a challenge to finish the bottle. For product shortlists see [best drugstore vitamin C serum](/guides/best-drugstore-vitamin-c-serum) and [how to layer niacinamide and vitamin C](/guides/how-to-layer-niacinamide-and-vitamin-c).`,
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
        heading: "How long vitamin C typically lasts after opening",
        paragraphs: [
          "L-ascorbic acid formulas often oxidize within a few months after opening. Buy sizes you will finish, not giant backup bottles.",
          "Follow any PAO printed on the pack. Derivative forms can feel more stable, but still replace anything that darkens or smells off.",
          "Unopened vitamin C still prefers cool, dark storage — see [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
        ],
      },
      {
        heading: "Signs it's gone bad",
        paragraphs: [
          "Serum darkens from pale to deep orange or brown.",
          "Smell turns metallic or sour compared with day one.",
          "Texture thickens, crystallizes, or separates and will not remix.",
        ],
      },
      {
        heading: "Storage tips",
        paragraphs: [
          "Store opaque or amber bottles away from bright bathroom lights and heat.",
          "Keep the dropper clean and the bottle closed between uses.",
          "Do not leave the dropper sitting in a steamy shower cabinet if you can help it.",
        ],
      },
      {
        heading: "When to replace",
        paragraphs: [
          `Replace when color darkens meaningfully, when PAO ends, or when the texture smells wrong. Fresh picks: ${shopLine("CeraVe Skin Renewing Vitamin C Serum", CERAVE_VITC)}, ${shopLine("The Ordinary Ascorbyl Glucoside Solution 12%", TO_ASCORBYL_GLUC)}, or The Inkey List vitamin C ([Dermstore search](${INKEY_VITC})).`,
          "Pair morning vitamin C with daily SPF — [how long does sunscreen last](/guides/how-long-does-sunscreen-last) covers the bottle that protects the serum’s work.",
          "Log the new open date in the [expiry checker](/tools/expiry-checker).",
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
          "Treat strong darkening as a cue to replace. Mild shifts happen; deep brown or metallic smell means it is time for a new bottle.",
      },
      {
        question: "Should I refrigerate vitamin C?",
        answer:
          "Cool, dark storage helps. Fridge storage is optional — avoid freezing and keep the dropper clean either way.",
      },
      {
        question: "How often should I open a new bottle?",
        answer:
          "Often within a few months for L-ascorbic acid. Smaller bottles you finish beat large ones that sit half-used.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent irritation or unexpected reactions need a clinician.",
      },
    ],
  },

  {
    slug: "how-long-does-retinol-last",
    title: "How long does retinol last?",
    description:
      "Conservative guidance on how long retinol and retinoid products last after opening, storage tips, spoilage cues, and when to replace.",
    eyebrow: "Shelf life",
    intro: `Opened retinol is usually a months-long project, not a multi-year shelf ornament. Log the first open in the [expiry checker](/tools/expiry-checker), keep the formula cool and capped, and replace anything that smells or looks wrong. For how to use it safely, start with [retinol routine for beginners](/guides/retinol-routine-for-beginners) or [best retinol for beginners](/guides/best-retinol-for-beginners).`,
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
        heading: "How long retinol typically lasts after opening",
        paragraphs: [
          "Many leave-on retinoids are used within about 6–12 months after opening when no PAO is listed.",
          "Prefer the PAO symbol when printed. Discard sooner if the formula separates oddly, changes color, or smells off.",
          "Unopened backups still want cool, dark storage — see [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
        ],
      },
      {
        heading: "Signs it's gone bad",
        paragraphs: [
          "Unexpected color change or oil separation that will not mix back.",
          "Strong off smell compared with day one.",
          "More irritation than your usual adjustment period without other routine changes — pause use and replace if the product itself seems degraded.",
        ],
      },
      {
        heading: "Storage tips",
        paragraphs: [
          "Keep cool and out of direct light. Opaque tubes and pumps help.",
          "Avoid leaving a jar open while you do other steps.",
          "Skip the steamy shower cabinet when you have a cooler drawer or cabinet.",
        ],
      },
      {
        heading: "When to replace",
        paragraphs: [
          `Replace at the end of PAO, around the 6–12 month opened window when no PAO is printed, or immediately if smell or texture fails. Fresh starts: ${shopLine("CeraVe Resurfacing Retinol Serum", CERAVE_RET, CERAVE_RET_CA)} or ${shopLine("The Ordinary Retinol 0.2% in Squalane", TO_RET_02)}.`,
          "Morning SPF still matters on retinol nights — [how long does sunscreen last](/guides/how-long-does-sunscreen-last).",
          "Record the new open date in the [expiry checker](/tools/expiry-checker).",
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
          "Yes — open time still counts. Slow use is a reason to buy smaller bottles, not to keep one jar for years.",
      },
      {
        question: "Can I keep retinol in the fridge?",
        answer:
          "Cool storage helps some formulas. Avoid freezing, and follow any brand storage note on the pack.",
      },
      {
        question: "Is peeling a sign the bottle is expired?",
        answer:
          "Not by itself. Peeling can be normal adjustment. Replace the bottle if smell, color, or separation look wrong, and see [why is my skin peeling after retinol](/guides/why-is-my-skin-peeling-after-retinol) for routine fixes.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Prescription retinoids and persistent irritation belong with a clinician.",
      },
    ],
  },

  {
    slug: "how-long-does-moisturizer-last",
    title: "How long does moisturizer last?",
    description:
      "How long face moisturizers typically last after opening, jar vs pump contamination, spoilage signs, storage tips, and when to replace cream.",
    eyebrow: "Shelf life",
    intro: `Creams and lotions are everyday workhorses — and jar formats pick up more contamination than pumps. Log open dates in the [expiry checker](/tools/expiry-checker), scoop cleanly, and replace when smell or texture turns. For picks by skin type see [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin) or [best ceramide moisturizer for sensitive skin](/guides/best-ceramide-moisturizer-for-sensitive-skin).`,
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
        heading: "How long moisturizer typically lasts after opening",
        paragraphs: [
          "Creams and lotions are commonly used within about 6–12 months after opening when no PAO is listed.",
          "Follow printed PAO when present. Jar products deserve extra caution because fingers introduce more bacteria than sealed pumps.",
          "Unopened tubs still follow printed expiry — [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
        ],
      },
      {
        heading: "Signs it's gone bad",
        paragraphs: [
          "Watery layer that will not remix, or a newly grainy texture.",
          "Mold spots, unusual fuzz, or color streaks.",
          "Smell turns rancid or yeasty compared with day one.",
        ],
      },
      {
        heading: "Storage tips",
        paragraphs: [
          "For jars, scoop with clean fingers or a spatula — do not dig in after touching your face.",
          "Keep lids closed between uses.",
          "Avoid leaving cream on a hot windowsill or in a steamy shower niche.",
        ],
      },
      {
        heading: "When to replace",
        paragraphs: [
          `Replace at PAO end, within the general 6–12 month opened window, or immediately if contamination shows. Reliable refills: ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)}, ${shopLine("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)}, or ${shopLine("La Roche-Posay Toleriane Double Repair", LRP_TOLERIANE)}.`,
          "Neighboring pages: [how long does cleanser last](/guides/how-long-does-cleanser-last) and [how long does face oil last](/guides/how-long-does-face-oil-last).",
          "Track the new tub in the [expiry checker](/tools/expiry-checker).",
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
          "Jars can pick up more contamination from fingers. Use a clean spatula or washed hands, and replace sooner if the cream looks or smells wrong.",
      },
      {
        question: "Can I add water to stretch a thick cream?",
        answer:
          "No. Diluting the original bottle can invite contamination and break the formula.",
      },
      {
        question: "Does a humidifier change how long cream lasts?",
        answer:
          "It changes how your skin feels, not the printed PAO. Still store cream cool and capped.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Infected-looking rashes or mold contact on broken skin need clinical care.",
      },
    ],
  },

  {
    slug: "how-long-does-cleanser-last",
    title: "How long does cleanser last?",
    description:
      "How long facial cleansers typically last after opening, spoilage signs, storage tips, and when to replace a wash.",
    eyebrow: "Shelf life",
    intro: `Rinse-off cleansers often outlast leave-on actives, but open bottles still age — especially if water sits in the neck. Use the [expiry checker](/tools/expiry-checker) when you crack a new wash, and see [best gentle cleanser for sensitive skin](/guides/best-gentle-cleanser-for-sensitive-skin) or [best cleanser for oily acne-prone skin](/guides/best-cleanser-for-oily-acne-prone-skin) when you are ready to refill.`,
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
        heading: "How long cleanser typically lasts after opening",
        paragraphs: [
          "Rinse-off cleansers are often fine for about 12 months after opening when sealed well and no PAO is listed.",
          "Follow PAO when printed. Large family bottles that sit half-full for years are not automatically better value.",
          "Once opened, the unopened rules stop applying — see [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last) for sealed backups.",
        ],
      },
      {
        heading: "Signs it's gone bad",
        paragraphs: [
          "Smell turns sour or rancid.",
          "Texture separates permanently or grows unexpected chunks.",
          "Color changes dramatically from the day you opened it.",
        ],
      },
      {
        heading: "Storage tips",
        paragraphs: [
          "Keep the cap closed so shower water does not sit in the bottle.",
          "Rinse pump tips if residue builds up.",
          "Store upright so the formula does not pool in the cap.",
        ],
      },
      {
        heading: "When to replace",
        paragraphs: [
          `Replace around a year after opening when no PAO is printed, sooner if smell or texture fails. Easy refills: ${shopLine("CeraVe Hydrating Facial Cleanser", CERAVE_HYDRATING, CERAVE_HYDRATING_CA)}, ${shopLine("CeraVe Foaming Facial Cleanser", CERAVE_FOAMING)}, or ${shopLine("Vanicream Gentle Facial Cleanser", VANICREAM)}.`,
          "Pair with [how long does moisturizer last](/guides/how-long-does-moisturizer-last) so the rest of the sink shelf stays current.",
          "Log the new bottle in the [expiry checker](/tools/expiry-checker).",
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
      { slug: "drugstore-skincare-routine", label: "Drugstore skincare routine" },
      SIBLING_MOIST,
      SIBLING_ACIDS,
      SIBLING_UNOPENED,
    ],
    faqs: [
      {
        question: "Can shower steam shorten cleanser shelf life?",
        answer:
          "Steam and standing water in the neck can encourage mess. Cap tightly and store outside the wettest zone when you can.",
      },
      {
        question: "Is a separated gel cleanser always expired?",
        answer:
          "Gentle remixing can be fine for some formulas. Permanent separation, chunks, or a sour smell means replace it.",
      },
      {
        question: "Do travel minis last as long as full sizes?",
        answer:
          "Open-date rules are similar. Decant after heat-damaged travel or if the mini sat uncapped in a toiletry bag.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Eye exposure reactions or infected-looking rashes need a clinician.",
      },
    ],
  },

  {
    slug: "how-long-does-face-oil-last",
    title: "How long does face oil last?",
    description:
      "How long face oils typically last after opening, rancid smell cues, storage tips, and when to replace plant oils and squalane.",
    eyebrow: "Shelf life",
    intro: `Plant oils go rancid — smell is often clearer than the calendar. Track open dates in the [expiry checker](/tools/expiry-checker), keep bottles cool and capped, and replace when the scent turns like old crayons. A simple seal such as The Ordinary squalane sits well after cream for many dry faces.`,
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
        heading: "How long face oil typically lasts after opening",
        paragraphs: [
          "Many face oils are used within about 6–12 months after opening when no PAO is listed.",
          "Prefer printed PAO. Buy smaller bottles if you only use a few drops a week.",
          "Unopened oil still likes cool, dark storage — [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
        ],
      },
      {
        heading: "Signs it's gone bad",
        paragraphs: [
          "Smell turns rancid or like old crayons.",
          "Oil thickens, clouds, or separates oddly.",
          "Skin stings when the same oil used to feel comfortable.",
        ],
      },
      {
        heading: "Storage tips",
        paragraphs: [
          "Keep away from heat and bright light.",
          "Close droppers tightly after each use.",
          "Do not leave the bottle open on a sunny vanity while you do other steps.",
        ],
      },
      {
        heading: "When to replace",
        paragraphs: [
          `Replace at PAO end, within the general 6–12 month opened window, or as soon as the smell turns. A simple refill: ${shopLine("The Ordinary 100% Plant-Derived Squalane", TO_SQUALANE)} after ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} on dry nights.`,
          "Related shelf life: [how long does moisturizer last](/guides/how-long-does-moisturizer-last) and [how long does eye cream last](/guides/how-long-does-eye-cream-last).",
          "Log the new bottle in the [expiry checker](/tools/expiry-checker).",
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
          "It is often more stable than many seed oils, but open-date and smell rules still apply. Replace if the scent turns.",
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
        question: "Is this medical advice?",
        answer:
          "No. Persistent dermatitis after an oil needs a clinician’s eye.",
      },
    ],
  },

  {
    slug: "how-long-does-eye-cream-last",
    title: "How long does eye cream last?",
    description:
      "How long eye creams typically last after opening, contamination tips, spoilage signs, and when to replace under-eye products.",
    eyebrow: "Shelf life",
    intro: `Eye-area leave-ons sit on thin skin and often live in jars or narrow tubes — cleanliness matters. Track open dates with the [expiry checker](/tools/expiry-checker), and see [best eye cream for dark circles](/guides/best-eye-cream-for-dark-circles) when you are choosing a refill. Many people can also use a gentle face moisturizer around the orbital bone instead of a separate cream.`,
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
        heading: "How long eye cream typically lasts after opening",
        paragraphs: [
          "Eye-area leave-ons are often replaced within about 6–12 months after opening when no PAO is listed.",
          "Prefer printed PAO. Discard sooner if contamination is possible — do not share eye products.",
          "Sealed backups follow printed expiry — [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
        ],
      },
      {
        heading: "Signs it's gone bad",
        paragraphs: [
          "Separation, graininess, or unexpected color change.",
          "Off smell compared with day one.",
          "Stinging that is new for you without other product changes.",
        ],
      },
      {
        heading: "Storage tips",
        paragraphs: [
          "Use a clean spatula or washed fingertips — never dip after touching the eye area and go back into a jar.",
          "Keep tube tips clean and capped.",
          "Do not share eye creams between people.",
        ],
      },
      {
        heading: "When to replace",
        paragraphs: [
          `Replace within the general 6–12 month opened window, at PAO end, or immediately if the cream looks contaminated. A drugstore refill: ${shopLine("CeraVe Eye Repair Cream", CERAVE_EYE)}, or use ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} carefully around the orbital bone if you prefer one tub.`,
          "Sibling pages: [how long does moisturizer last](/guides/how-long-does-moisturizer-last) and [how long does retinol last](/guides/how-long-does-retinol-last) if your eye cream includes a retinoid.",
          "Log the new open date in the [expiry checker](/tools/expiry-checker).",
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
          "Not necessarily. A gentle face moisturizer used carefully can replace a separate jar for many people — fewer open products to track.",
      },
      {
        question: "Can mascara rules apply to eye cream?",
        answer:
          "Eye cream is not mascara, but sharing and dirty fingertips are still bad habits. Keep tips clean and replace if contaminated.",
      },
      {
        question: "My eye cream separated — can I stir it?",
        answer:
          "If separation will not remix cleanly or smell is off, replace it. Do not keep stirring a jar that looks moldy or grainy.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Eye pain, swelling, or vision changes need urgent clinical care — not a new cream.",
      },
    ],
  },

  {
    slug: "how-long-does-hyaluronic-acid-serum-last",
    title: "How long does hyaluronic acid serum last?",
    description:
      "How long hyaluronic acid serums typically last after opening, cloudiness cues, storage tips, and when to replace HA.",
    eyebrow: "Shelf life",
    intro: `Water-based HA serums are workhorse hydrators — and they still expire. Log the open date in the [expiry checker](/tools/expiry-checker), apply on damp skin, and seal with cream. For product picks see [best hyaluronic acid serum](/guides/best-hyaluronic-acid-serum) and layering notes in [how to layer serums](/guides/how-to-layer-serums).`,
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
        heading: "How long HA serum typically lasts after opening",
        paragraphs: [
          "Water-based HA serums are commonly finished within about 6–12 months after opening when no PAO is listed.",
          "Follow PAO when printed. Cloudiness, particles, or a sour smell are earlier stop signs.",
          "Unopened HA still prefers cool storage — [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
        ],
      },
      {
        heading: "Signs it's gone bad",
        paragraphs: [
          "Cloudiness, unexpected particles, or mold-like spots.",
          "Smell turns sour.",
          "Texture thins to water or thickens into gel clumps that will not spread.",
        ],
      },
      {
        heading: "Storage tips",
        paragraphs: [
          "Keep droppers clean and bottles capped.",
          "Store away from high heat.",
          "Do not add water to “stretch” the bottle — that invites contamination.",
        ],
      },
      {
        heading: "When to replace",
        paragraphs: [
          `Replace within the general 6–12 month opened window, at PAO end, or sooner if the serum clouds or smells sour. A straightforward refill: ${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)} under ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)}.`,
          "Sibling shelf life: [how long does vitamin C serum last](/guides/how-long-does-vitamin-c-serum-last) and [how long does moisturizer last](/guides/how-long-does-moisturizer-last).",
          "Track the new bottle in the [expiry checker](/tools/expiry-checker).",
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
          "Heat and steam are not ideal. Cap tightly and store cooler when you can; humidity alone does not rewrite PAO.",
      },
      {
        question: "Why does my HA feel sticky?",
        answer:
          "Often too much product on dry skin. Use less on damp skin, then cream. Stickiness is not always a spoilage sign.",
      },
      {
        question: "Can I mix HA into my moisturizer jar?",
        answer:
          "Better to layer on skin. Mixing into a jar contaminates both products and muddies open dates.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent irritation after a hydrating serum needs a clinician if it will not settle.",
      },
    ],
  },

  {
    slug: "how-long-does-exfoliating-acids-last",
    title: "How long do exfoliating acids last?",
    description:
      "How long AHA and BHA exfoliants typically last after opening, contamination cues, storage tips, and when to replace acid toners and liquids.",
    eyebrow: "Shelf life",
    intro: `Leave-on AHA and BHA liquids are often a year-long project once opened — if the bottle stays clean. Log the first use in the [expiry checker](/tools/expiry-checker), wipe the neck so the cap seals, and do not share pads dunked back into the bottle. For how to use acids gently, pair with [drugstore skincare routine](/guides/drugstore-skincare-routine) and barrier care in [skin barrier repair routine](/guides/skin-barrier-repair-routine).`,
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
        heading: "How long AHA/BHA typically lasts after opening",
        paragraphs: [
          "Leave-on AHA and BHA liquids are often finished within about 12 months after opening when no PAO is listed.",
          "Prefer printed PAO. Replace contaminated applicators and bottles that no longer seal.",
          "Unopened acids still follow printed expiry — [how long does unopened skincare last](/guides/how-long-does-unopened-skincare-last).",
        ],
      },
      {
        heading: "Signs it's gone bad",
        paragraphs: [
          "Liquid clouds, separates, or grows unexpected particles.",
          "Cap or pad dries out and the formula no longer spreads evenly.",
          "Smell turns vinegary or otherwise off from the original in a new way.",
        ],
      },
      {
        heading: "Storage tips",
        paragraphs: [
          "Wipe the bottle neck so the cap seals cleanly.",
          "Keep away from high heat.",
          "Do not dilute acids with water in the original bottle.",
        ],
      },
      {
        heading: "When to replace",
        paragraphs: [
          `Replace around a year after opening when no PAO is printed, or sooner if the liquid looks contaminated. Fresh options: Paula's Choice 2% BHA ([Paula's Choice](${PC_BHA})), ${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)}, or ${shopLine("The Ordinary Glycolic Acid 7% Toning Solution", TO_GLYCOLIC)}.`,
          "Do not stack a new acid with a new retinoid the same week — see [how long does retinol last](/guides/how-long-does-retinol-last) and keep SPF current via [how long does sunscreen last](/guides/how-long-does-sunscreen-last).",
          "Record the open date in the [expiry checker](/tools/expiry-checker).",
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
      { slug: "drugstore-skincare-routine", label: "Drugstore skincare routine" },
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
          "Better not. Transferring invites contamination and makes open dates harder to track.",
      },
      {
        question: "Do cotton pads in the bottle shorten shelf life?",
        answer:
          "Dunking used pads back in is a contamination risk. Pour onto a clean pad instead.",
      },
      {
        question: "Is a stronger smell a sign acids expired?",
        answer:
          "Some acids smell sharp when fresh. Replace if the scent is newly vinegary or the liquid clouds unexpectedly.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Chemical burns, severe peeling, or infected-looking skin need a clinician.",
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
      { slug: "drugstore-skincare-routine", label: "Drugstore skincare routine" },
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
