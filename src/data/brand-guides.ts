import type { Guide, GuideShopProduct } from "@/data/guides";
import {
  amazonCaUrl,
  amazonUrl,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const TO_NIAC = amazonUrl("B01MDTVZTZ");
const TO_NIAC_CA = amazonCaUrl("B01MDTVZTZ");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_HA_CA = amazonCaUrl("B01MYEZPC8");
const TO_AZE = amazonUrl("B06WD5J8KY");
const TO_BHA = amazonUrl("B09NGJ1PRP");
const TO_ARB = amazonUrl("B06XCZFCFZ");
const TO_NMF = amazonUrl("B07N74F8NP");
const TO_SQUALANE_CLEANSER = amazonUrl("B07PSKR85S");
const TO_SQUALANE_OIL = amazonUrl("B0719WNNK4");
const TO_ASCORBYL_GLUC = amazonUrl("B074NNVLCM");
const TO_GLYCOLIC = amazonUrl("B071914GGL");
const TO_RET_02 = amazonUrl("B077DWJ4H5");

const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_FOAMING = amazonUrl("B00NQ3463K");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_CREAM_CA = amazonCaUrl("B087GNBPXT");
const CERAVE_PM = amazonUrl("B00365DABC");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const CERAVE_VITC = amazonUrl("B07PNCCLD2");
const CERAVE_RET = amazonUrl("B09NM9TFF2");
const CERAVE_RET_CA = amazonCaUrl("B09NM9TFF2");

const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const LRP_EFFACLAR = amazonUrl("B002P3L99G");
const LRP_ANTH_MIN = amazonUrl("B007U54P36");
const LRP_CICAPLAST = amazonUrl("B0060OUV5Y");
const LRP_ANTHELIOS = amazonUrl("B0CM4JVK6H");
const LRP_TOLERIANE_CLEANSER = amazonUrl("B01N7T7JKJ");

const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const PC_BHA_AMZ = amazonUrl("B00949CTQQ");
const PC_CLEAR_CLEANSER = amazonUrl("B06ZYNQZKF");
const PC_CLEAR_MOIST = amazonUrl("B07HZWXGJ7");
const PC_AZE = amazonUrl("B00V4PNAI4");
const PC_AZE_CJ = cjPaulasChoiceUrl("/10pct-azelaic-acid-booster/775.html");
const PC_C15 = cjPaulasChoiceUrl("/c15-brightening-super-booster/808.html");

const COSRX_SNAIL = amazonUrl("B00PBX3L7K");
const COSRX_LOWPH = amazonUrl("B016NRXO06");

const INKEY_NIAC = amazonUrl("B09N9Z7NBS");
const INKEY_VITC = dermstoreSearchLink("The Inkey List Vitamin C");
const INKEY_HA = dermstoreSearchLink("The Inkey List Hyaluronic Acid Serum");
const INKEY_RET = dermstoreSearchLink("The Inkey List Retinol Eye Cream");

const VANICREAM = amazonUrl("B00QY1XZ4W");
const HYDRO_BOOST = amazonUrl("B00NR1YQHM");
const ELTAMD = amazonUrl("B002MSN3QQ");
const PANOXYL = amazonUrl("B081KL2QYJ");

const SUPERGOOP_UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const SUPERGOOP_GLOWSCREEN = rakutenSupergoopUrl("/products/glowscreen-spf-40");
const SUPERGOOP_MATTE = rakutenSupergoopUrl(
  "/products/smooth-and-poreless-mattescreen",
);
const SUPERGOOP_PROTECTINT = rakutenSupergoopUrl(
  "/products/protectint-skin-tint-spf-50",
);
const SUPERGOOP_PLAY = rakutenSupergoopUrl("/products/everyday-sunscreen");

const DISCLOSURE =
  "Affiliate disclosure: product links may earn us a commission through Amazon Associates (US tag glowguidelove-20; CA tag glowguidelo0a-20 where linked), Paula's Choice (CJ), Supergoop (Rakuten), and Dermstore (Rakuten). The price you pay stays the same. Affiliate links do not change our picks — see [how we pick](/how-we-pick). Check the retailer for live prices and availability.";

function pick(
  category: string,
  brand: string,
  name: string,
  reason: string,
  affiliateUrl: string,
): GuideShopProduct {
  return { category, brand, name, reason, affiliateUrl };
}

function shopLine(label: string, url: string, ca?: string): string {
  if (ca) return `${label} ([Amazon](${url}); [Amazon.ca](${ca}))`;
  return `${label} ([Amazon](${url}))`;
}

function shopSupergoop(label: string, url: string): string {
  return `${label} ([shop on Supergoop](${url}))`;
}

/** Brand best-products guides + drugstore sensitive overview. */
export const brandGuides: Guide[] = [
  {
    slug: "best-the-ordinary-products-for-acne",
    title: "Best The Ordinary products for acne",
    description:
      "The Ordinary for clogged pores and breakouts: leave-on BHA, niacinamide, optional azelaic, and a plain cream — plus what to pause while skin is angry.",
    eyebrow: "Brand guide",
    intro: `Active breakouts and blackheads need a leave-on plan, not a full Ordinary wall. This page is for congestion and blemishes — if midday shine without acne is the main issue, start with [Ordinary for oily skin](/guides/best-the-ordinary-products-for-oily-skin) instead. Pick one acid or azelaic, seal with a light cream, wear SPF, and confirm mixes in the [ingredient checker](/tools/ingredient-checker) before you add a retinoid.`,
    quickPicks: [
      pick("Treatment", "The Ordinary", "Salicylic Acid 2% Anhydrous Solution", "Primary leave-on for blackheads and congestion.", TO_BHA),
      pick("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Daytime support beside a night BHA habit.", TO_NIAC),
      pick("Treatment", "The Ordinary", "Azelaic Acid Suspension 10%", "Alternate-night option when bumps and leftover marks overlap.", TO_AZE),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "Plain cream so BHA nights do not strip.", TO_NMF),
    ],
    sections: [
      {
        heading: "Editor's picks for breakouts",
        paragraphs: [
          `${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)}. Oil-like leave-on for blackheads and congestion. Patch test; start a few nights a week.`,
          `${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)}. Morning or night support beside BHA — do not stack with strong acids the same night while you are learning tolerance.`,
          `${shopLine("The Ordinary Azelaic Acid Suspension 10%", TO_AZE)}. Thick texture; useful when bumps and leftover marks overlap. Some faces sting — stop if burning lasts.`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)}. Fragrance-free cream so BHA nights do not leave you tight.`,
        ],
      },
      {
        heading: "How to use them without overdoing it",
        paragraphs: [
          "Use one leave-on treatment at a time: BHA nights or azelaic nights, not both plus a retinoid in week one.",
          "Pair with a gentle cleanser you already tolerate — CeraVe Foaming is a common drugstore partner ([Amazon](" +
            CERAVE_FOAMING +
            ")).",
          "Morning SPF still matters on treatment days. Compare watery vs oil-like BHA in [Paula's Choice BHA vs The Ordinary salicylic acid](/guides/paulas-choice-bha-vs-ordinary-salicylic-acid).",
        ],
      },
      {
        heading: "What to skip for now",
        paragraphs: [
          "Do not add glycolic peels, strong retinoids, and BHA in the same week if your barrier already stings.",
          "Heavy oils and rich cream layers can sit over active breakouts — keep moisture light until skin calms.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Congestion-first path that pairs with a short Ordinary stack.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-anti-aging",
        label: "Best The Ordinary products for anti-aging",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-la-roche-posay-products-for-acne",
        label: "Best La Roche-Posay products for acne",
      },
      {
        slug: "paulas-choice-bha-vs-ordinary-salicylic-acid",
        label: "Paula's Choice BHA vs The Ordinary salicylic acid",
      },
      {
        slug: "is-the-ordinary-niacinamide-worth-it",
        label: "Is The Ordinary Niacinamide worth it?",
      },
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      { slug: "canadian-skincare-brands", label: "Canadian skincare brands" },
      { slug: "skincare-routine-under-50", label: "Skincare routine under $50" },
      { slug: "body-and-back-acne-routine", label: "Body and back acne routine" },
    ],
    faqs: [
      {
        question: "Can I use Ordinary niacinamide with BHA?",
        answer:
          "Many people do on alternate times of day. If you are new to either, separate them until your barrier feels steady.",
      },
      {
        question: "Is azelaic acid an acne cure?",
        answer:
          "It can help with leftover marks and bumpy texture for some people. Persistent cystic acne still belongs with a clinician.",
      },
      {
        question: "Do I need every Ordinary bottle for acne?",
        answer:
          "No. One treatment, moisturizer, cleanser, and SPF beat a crowded shelf.",
      },
    ],
  },
  {
    slug: "best-the-ordinary-products-for-beginners",
    title: "Best The Ordinary products for beginners",
    description:
      "First The Ordinary bottles for a new shelf: hyaluronic acid, niacinamide, NMF cream, and optional low-strength retinol — introduced one at a time.",
    eyebrow: "Brand guide",
    intro: `New to The Ordinary? Buy for a four-step shape — cleanse, one optional serum, moisturizer, SPF — before you chase every acid on the wall. This starter set is about order and pacing, not fixing acne or fading marks yet. When a specific concern takes over, jump to the matching Ordinary guide. Check combinations in the [ingredient checker](/tools/ingredient-checker) before acids meet retinoids.`,
    quickPicks: [
      pick("Hydrator", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "First damp-skin step under cream.", TO_HA),
      pick("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Common first leave-on when oil or uneven texture is the worry.", TO_NIAC),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "Plain daily cream before any retinol.", TO_NMF),
      pick("Optional", "The Ordinary", "Retinol 0.2% in Squalane", "Low-strength night add only after basics feel boring.", TO_RET_02),
    ],
    sections: [
      {
        heading: "Starter picks",
        paragraphs: [
          `${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)}. Apply on damp skin, then cream.`,
          `${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)}. A common first leave-on if oil or uneven tone is the concern.`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)}. Fragrance-free seal for morning and night.`,
          `${shopLine("The Ordinary 100% Plant-Derived Squalane", TO_SQUALANE_OIL)}. Optional last step when cheeks feel tight — not required for oily faces.`,
          `${shopLine("The Ordinary Retinol 0.2% in Squalane", TO_RET_02)}. Only after moisturizer and SPF habits are steady; a few nights a week to start.`,
        ],
      },
      {
        heading: "Beginner rules",
        paragraphs: [
          "Introduce one new product every one to two weeks.",
          "Check conflicts in the [ingredient checker](/tools/ingredient-checker) before mixing acids and retinoids.",
          "See [is The Ordinary Niacinamide worth it](/guides/is-the-ordinary-niacinamide-worth-it) for an honest single-bottle take.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "Balanced starter path",
        blurb: "First-shelf AM/PM shape before concern-specific guides.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-anti-aging",
        label: "Best The Ordinary products for anti-aging",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "is-the-ordinary-niacinamide-worth-it",
        label: "Is The Ordinary Niacinamide worth it?",
      },
      {
        slug: "minimalist-3-step-skincare-routine",
        label: "Minimalist 3-step skincare routine",
      },
    ],
    faqs: [
      {
        question: "Should beginners buy The Ordinary set kits?",
        answer:
          "Only if you will use each bottle. A hydrator, moisturizer, and one active is enough to start.",
      },
      {
        question: "Is 10% niacinamide too strong for beginners?",
        answer:
          "Many tolerate it, but start every other day if you flush easily. Buffer with moisturizer if needed.",
      },
    ],
  },
  {
    slug: "best-the-ordinary-products-for-hyperpigmentation",
    title: "Best The Ordinary products for hyperpigmentation",
    description:
      "The Ordinary shortlist for uneven tone and dark marks: Alpha Arbutin 2% + HA, Azelaic Acid Suspension 10%, Ascorbyl Glucoside 12%, and optional Glycolic Acid 7% — plus SPF habits, mark types, and a paced AM/PM plan.",
    eyebrow: "Brand guide",
    intro: `Uneven tone and dark marks ask for a short The Ordinary stack, not a crowded shelf. This page is for post-inflammatory marks, sun spots, and the blotchiness people try to quiet with budget serums — not a general beginners tour and not an anti-aging retinoid plan. Start with one pigment-focused leave-on, a calm moisturizer, and [daily sunscreen](/guides/best-sunscreen-for-dark-spots). Cross-check combinations in the [ingredient checker](/tools/ingredient-checker), build order in the [routine builder](/tools/routine-builder), and take the [quiz](/quiz) if you want a full matched routine. Mask-like cheek or upper-lip patches need different expectations — see [how to approach melasma at home](/guides/how-to-get-rid-of-melasma-at-home) and a clinician for stubborn facial pigment that keeps returning after careful SPF.`,
    quickPicks: [
      pick("Serum", "The Ordinary", "Alpha Arbutin 2% + HA", "Watery serum many people start with for uneven tone.", TO_ARB),
      pick("Treatment", "The Ordinary", "Azelaic Acid Suspension 10%", "Thick cream-gel when marks and leftover bumps overlap.", TO_AZE),
      pick("Serum", "The Ordinary", "Ascorbyl Glucoside Solution 12%", "Stable vitamin C derivative for morning tone support.", TO_ASCORBYL_GLUC),
      pick("Optional", "The Ordinary", "Glycolic Acid 7% Toning Solution", "Night AHA only after the barrier feels steady.", TO_GLYCOLIC),
    ],
    sections: [
      {
        heading: "Three kinds of marks — and which picks fit",
        paragraphs: [
          "Post-inflammatory hyperpigmentation (PIH) is the flat brown, purple, or gray mark left after a pimple, pick, burn, or rash. It is color sitting in the skin, not a pitted scar. Depth and how long the mark stays depend on how inflamed the original injury was and on skin tone — deeper tones often hold PIH longer, which is a reason to avoid picking and harsh scrubs. Azelaic Acid Suspension 10% is often the most useful Ordinary option when leftover bumps and marks show up together, because it can sit in a texture-and-tone role without requiring a separate acid toner on night one. Alpha Arbutin 2% + HA is a thinner daily serum when the skin is otherwise calm and you mainly want tone support under moisturizer. Ascorbyl Glucoside Solution 12% can live in the morning under cream and SPF once you tolerate it. For acne-mark context outside this brand page, see [how to fade acne dark spots](/guides/how-to-fade-acne-dark-spots) and [pitted acne scars vs dark marks](/guides/pitted-acne-scars-vs-dark-marks).",
          "Sun spots (solar lentigines) are discrete brown patches that show up after years of UV on cheeks, temples, hands, and chest. They respond slowly to leave-on care. Alpha arbutin or ascorbyl glucoside plus strict SPF is the realistic Ordinary path; glycolic toning can help surface dullness and texture for some people, but it is optional and easy to overdo on a face that already uses other actives. No serum replaces shade, hats, and reapplication outdoors. If a “sun spot” changes shape, develops an irregular border, or looks unlike your other freckles, get it checked before you try to fade it at home.",
          "Melasma tends to look like symmetric patches on cheeks, forehead, or upper lip and often flares with sun, heat, and hormones. Over-the-counter The Ordinary products may support tone around the edges of a plan, but they are not a melasma cure and they will not outpace UV if sunscreen is inconsistent. Prefer gentle daily options (arbutin or a well-tolerated vitamin C derivative) over aggressive glycolic stacking, and see a dermatologist for prescription options when patches are deep, spreading, or rebound every summer. Home pacing notes live in [how to get rid of melasma at home](/guides/how-to-get-rid-of-melasma-at-home). If you are unsure whether you have PIH, sun spots, or melasma, that uncertainty alone is a good reason for an in-person exam rather than buying three brightening bottles at once.",
        ],
      },
      {
        heading: "Comparison: four Ordinary products for uneven tone",
        paragraphs: [
          "Use this table to choose one primary treatment first. Adding every bottle at once is the fastest way to sting, flake, and quit — irritation can deepen PIH, which is the opposite of the goal. Price bands are drugstore / Amazon ranges; check the live listing on the day you buy because sale prices move.",
        ],
        table: {
          caption:
            "The Ordinary tone-focused options. Strengths are as labeled on product packaging; textures and fit are shopping guidance, not clinical rankings.",
          headers: [
            "Product",
            "Key ingredient + strength",
            "Texture",
            "Best for",
            "Watch-outs",
            "Price band",
          ],
          rows: [
            [
              "Alpha Arbutin 2% + HA",
              "Alpha arbutin 2% with hyaluronic acid",
              "Thin watery serum",
              "Everyday uneven tone; PIH when skin is calm",
              "Needs consistent SPF; slow visible change",
              "$",
            ],
            [
              "Azelaic Acid Suspension 10%",
              "Azelaic acid 10%",
              "Opaque cream-gel / suspension",
              "PIH with leftover bumps or uneven texture",
              "Can pill under makeup; may tingle; thick feel",
              "$",
            ],
            [
              "Ascorbyl Glucoside Solution 12%",
              "Ascorbyl glucoside 12% (vitamin C derivative)",
              "Light water-based serum",
              "Morning tone support under SPF",
              "Introduce slowly; not the same as L-ascorbic acid",
              "$",
            ],
            [
              "Glycolic Acid 7% Toning Solution",
              "Glycolic acid 7%",
              "Watery toner / leave-on liquid",
              "Optional night exfoliation for dull, uneven surface",
              "Skip on broken barriers; not same night as retinoids",
              "$",
            ],
          ],
        },
      },
      {
        heading: "How each product earns a place",
        paragraphs: [
          `${shopLine("The Ordinary Alpha Arbutin 2% + HA", TO_ARB)} is the simplest watery entry for uneven tone. Apply a few drops on clean skin, then moisturizer. Morning or night works; morning only makes sense if you will wear SPF afterward. Alpha arbutin is a long-game serum — think weeks of steady use, not a weekend glow-up. Compare ingredient forks in [tranexamic acid vs alpha arbutin](/guides/tranexamic-acid-vs-alpha-arbutin) and the wider [best serum for dark spots](/guides/best-serum-for-dark-spots) shortlist when you want options beyond Ordinary.`,
          `${shopLine("The Ordinary Azelaic Acid Suspension 10%", TO_AZE)} is thicker and more texture-forward. Many people use a thin layer at night when post-breakout marks linger and the skin still feels a little bumpy. Some faces tingle on the first applications; stop if burning lasts or the skin looks raw, shiny, or freshly inflamed. A pea-sized amount for the face is usually enough — more product does not equal faster fading. If you also want vitamin C in the mix, read [azelaic acid and vitamin C](/guides/azelaic-acid-and-vitamin-c) before stacking both on day one.`,
          `${shopLine("The Ordinary Ascorbyl Glucoside Solution 12%", TO_ASCORBYL_GLUC)} is a water-based vitamin C derivative — usually gentler-feeling than high-strength L-ascorbic acids, and a common morning partner under cream and sunscreen. It is still an active: patch test, then add a few mornings a week before daily use. Store and finish bottles within a reasonable window; oxidized or neglected vitamin C products are a poor investment. Drugstore vitamin C shopping outside Ordinary: [best drugstore vitamin C serum](/guides/best-drugstore-vitamin-c-serum).`,
          `${shopLine("The Ordinary Glycolic Acid 7% Toning Solution", TO_GLYCOLIC)} is optional. Use it as a leave-on liquid on intact skin a few nights a week only after your barrier feels boring and predictable. Do not combine it with retinoids or other strong acids the same night. Skip it entirely while skin is peeling, stinging, or freshly irritated after breakouts. Glycolic can help dullness and surface unevenness for some people; it is also one of the easiest ways to create new irritation marks if you rush frequency.`,
        ],
      },
      {
        heading: "What can make pigmentation worse",
        paragraphs: [
          "Skipping sunscreen undoes months of serum work. UV keeps melanin production busy while you try to quiet old marks, so new color can arrive faster than old color leaves. Broad-spectrum SPF 30 or higher every morning — cloudy days, work-from-home days, and short errands included — matters more than buying a second brightening bottle. Reapply when you are outdoors for hours, and remember that windows and outdoor commutes still count as exposure for many pigment plans.",
          "Picking at pimples, rubbing marks with harsh scrubs, and stacking glycolic, retinoids, and strong vitamin C in the same week can inflame skin and deepen PIH, especially on deeper skin tones. Irritation is not a sign the product is “working.” If the face burns, turns angrily red, or feels hot after a serum, strip back to cleanse, moisturizer, and SPF until calm returns. Then reintroduce one product at a lower frequency instead of rotating through new actives out of frustration.",
          "Heat and visible light can aggravate melasma for some people. Hats, shade, and a tinted or mineral SPF habit often help more than another acidic toner. Fragranced “brightening” kits, peel-every-night challenges, and lemon-juice folklore are common setbacks. At-home microneedling or aggressive devices on pigmented marks without clinical guidance can also backfire — when in doubt, leave procedures to professionals.",
        ],
      },
      {
        heading: "Realistic timelines — and when to see a dermatologist",
        paragraphs: [
          "Flat PIH often softens over weeks to a few months with consistent SPF and one well-tolerated treatment. Newer, shallow marks usually move faster than marks that have been present for years. Sun spots move slower still; some barely change with drugstore leave-ons and need clinician options if they bother you. Melasma can improve, stall, or rebound with seasons and hormones — judge progress in monthly photos under the same lighting, not daily mirror checks after one late night.",
          "See a dermatologist if a spot is new, irregular, changing shape or color, bleeding, itching persistently, or otherwise unlike your usual marks. Pigment products are not a substitute for checking lesions that might need medical evaluation. See a dermatologist for melasma that covers large facial areas, keeps returning after careful SPF, or sits alongside pregnancy, contraception changes, or other hormonal shifts you want supervised care for. Prescription topicals, chemical peels, and laser decisions belong in that visit — not in an affiliate shopping guide.",
          "If home care only stings and never softens color after a few months of patient use, that is another reason to get in-person advice rather than adding a fifth serum. GlowGuide pages are shopping and routine education for matching products to goals. They are not a diagnosis, a prescription, or a promise that every mark will clear.",
        ],
      },
      {
        heading: "AM / PM routine with these products",
        paragraphs: [
          "Keep the order watery to creamy. One primary pigment treatment is enough in the first month. Moisturizer seals; sunscreen finishes the morning. Niacinamide can support oil and tone for some people, but it is not required on this page — see [is The Ordinary Niacinamide worth it](/guides/is-the-ordinary-niacinamide-worth-it) if that is your next add after the barrier feels steady. If your skin runs dry, err on the side of a creamier moisturizer rather than adding more acids to “speed results.”",
        ],
        table: {
          caption:
            "Sample schedule. Adjust frequency down if you feel sting or tightness. Glycolic nights replace other strong actives — do not stack them.",
          headers: [
            "Step",
            "Morning",
            "Night (most days)",
            "Night (glycolic nights)",
            "How often",
          ],
          rows: [
            [
              "1. Cleanse",
              "Gentle cleanser",
              "Gentle cleanser",
              "Gentle cleanser",
              "Daily",
            ],
            [
              "2. Treatment",
              "Ascorbyl glucoside or alpha arbutin (pick one)",
              "Alpha arbutin or azelaic (pick one)",
              "Glycolic toning solution only",
              "Build to daily only if calm; glycolic 2–3 nights/week max at first",
            ],
            [
              "3. Moisturizer",
              "Light cream (e.g. NMF)",
              "Cream; thicker if dry",
              "Cream after toner absorbs",
              "Daily",
            ],
            [
              "4. SPF",
              "Broad-spectrum SPF 30+",
              "—",
              "—",
              "Every morning",
            ],
          ],
        },
      },
      {
        heading: "How to introduce actives without a setback",
        paragraphs: [
          "Week one: patch test your first pick on the jaw for a few nights. Use only cleanser, moisturizer, and SPF on the rest of the face. If the patch site stays quiet, you have permission to expand — not a mandate to go daily immediately.",
          "Week two: apply the first treatment on the full face every other day (or every other morning for ascorbyl glucoside). Keep moisturizer generous if you feel tight. Photograph your face once in consistent light so you are not judging progress by bathroom lighting alone.",
          "Weeks three and four: move toward daily use only if the skin stays quiet. Then — and only then — consider a second product on opposite times of day (for example, ascorbyl glucoside in the morning and azelaic at night), not both at full strength on night one. If you need a buffer, apply moisturizer first, then a thinner layer of the treatment on top.",
          "Glycolic waits until the first treatment is boring. Never use glycolic on the same night as a retinoid or another strong acid. If you peel or sting, drop back to moisturizer and SPF for several days before retrying at a lower frequency. A setback week is normal; quitting SPF during that week is not.",
        ],
      },
      {
        heading: "Moisturizer and SPF partners",
        paragraphs: [
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)} is a fragrance-free cream seal that keeps treatment nights from feeling stripped. If cheeks need more cushion in dry weather, ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} is a common richer drugstore option. Hydration under cream can help when skin feels tight but not inflamed — ${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)} on damp skin, then moisturizer, is a simple add.`,
          `Morning sunscreen is non-negotiable on a pigment plan. ${shopLine("EltaMD UV Clear Broad-Spectrum SPF 46", ELTAMD)} is a frequent face SPF many oily or breakout-prone shoppers finish. For mineral preferences, see La Roche-Posay options on the [sensitive-skin LRP guide](/guides/best-la-roche-posay-products-for-sensitive-skin). Match finish with the [sunscreen finder](/tools/sunscreen-finder), and treat SPF as the step that protects your serum investment rather than an optional fifth product.`,
          "Wider Ordinary shortlists if your concern shifts: [beginners](/guides/best-the-ordinary-products-for-beginners), [dry](/guides/best-the-ordinary-products-for-dry-skin), [oily](/guides/best-the-ordinary-products-for-oily-skin), [sensitive](/guides/best-the-ordinary-products-for-sensitive-skin), [acne](/guides/best-the-ordinary-products-for-acne), [anti-aging](/guides/best-the-ordinary-products-for-anti-aging). Full habit shape beyond this brand page: [dark spots routine](/guides/dark-spots-routine).",
        ],
      },
      {
        heading: "Keep the plan short — and watch irritation",
        paragraphs: [
          "A useful Ordinary pigment plan is one leave-on treatment, one moisturizer, and one sunscreen you will reapply. Cheap bottles make it easy to buy four serums at once; finish or abandon one before the next so you can tell what changed. If breakouts are still active, calm congestion with the [Ordinary acne shortlist](/guides/best-the-ordinary-products-for-acne) rather than glycolic every night on picked marks.",
          "Deeper skin tones often hold PIH longer after acne, waxing, or harsh exfoliation — irritation control is part of pigment control. Lower frequency, generous moisturizer, and strict SPF beat chasing higher acid percentages. Heat from workouts and saunas can aggravate melasma-prone skin; cool down, blot sweat gently, and reapply sunscreen outdoors.",
          "Common traps: stacking glycolic, azelaic, and a retinoid in week one; using brighteners without SPF; treating melasma like a freckle while skipping a dermatologist; judging progress in different bathroom bulbs every night. Monthly photos in the same light tell a clearer story.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-darkspots-clinical",
        title: "Tone-focused path",
        blurb: "When dark marks and uneven tone are the main goal.",
      },
    ],
    relatedGuides: [
      { slug: "dark-spots-routine", label: "Dark spots routine" },
      {
        slug: "tranexamic-acid-vs-alpha-arbutin",
        label: "Tranexamic acid vs alpha arbutin",
      },
      {
        slug: "best-serum-for-dark-spots",
        label: "Best serum for dark spots",
      },
      {
        slug: "how-to-fade-acne-dark-spots",
        label: "How to fade acne dark spots",
      },
      {
        slug: "how-to-get-rid-of-melasma-at-home",
        label: "How to get rid of melasma at home",
      },
      {
        slug: "azelaic-acid-and-vitamin-c",
        label: "Azelaic acid and vitamin C",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-drugstore-vitamin-c-serum",
        label: "Best drugstore vitamin C serum",
      },
    ],
    faqs: [
      {
        question: "What Ordinary products are good for hyperpigmentation?",
        answer:
          "The most useful options are Alpha Arbutin 2% + HA, Azelaic Acid Suspension 10%, and Ascorbyl Glucoside Solution 12%. Glycolic Acid 7% Toning Solution is optional only after your barrier feels steady. Pair any pick with daily broad-spectrum SPF and start with one leave-on, not all four. Azelaic acid fits post-breakout marks with leftover bumps; arbutin or ascorbyl glucoside fit calmer skin that mainly wants tone support.",
      },
      {
        question: "What is The Ordinary's best serum for dark spots?",
        answer:
          "There is no single winner. Alpha Arbutin 2% + HA is the simplest watery start. Ascorbyl Glucoside Solution 12% is a strong morning alternative under SPF. Azelaic Acid Suspension 10% is thicker when marks sit next to texture or mild breakouts. Give your pick several weeks with consistent sunscreen before switching — “best” without SPF is usually a wasted bottle.",
      },
      {
        question: "What's the best skincare routine for hyperpigmentation?",
        answer:
          "Gentle cleanse, one pigment-focused treatment (arbutin, azelaic, or ascorbyl glucoside), moisturizer, and broad-spectrum SPF every morning. At night, use treatment and moisturizer; add glycolic only on separate nights once basics are tolerated. Do not pick at marks or stack strong acids in week one. Melasma and changing spots deserve a dermatologist visit beside any drugstore plan.",
      },
      {
        question: "Can I use vitamin C and arbutin together?",
        answer:
          "Some people use ascorbyl glucoside in the morning and alpha arbutin at night once each is tolerated alone. Introduce one at a time. If you sting or flake, separate them or drop back to a single serum. Ascorbyl glucoside is a vitamin C derivative, not pure L-ascorbic acid, so tolerance still varies.",
      },
      {
        question: "Will Ordinary alpha arbutin erase melasma?",
        answer:
          "No. Treat it as support for uneven tone, not a melasma erase button. Melasma often needs clinician-guided care, strict UV habits, and realistic expectations about seasonal rebound. Aggressive glycolic use can make irritation — and the pigment story — worse.",
      },
    ],
  },
  {
    slug: "best-the-ordinary-products-for-dry-skin",
    title: "Best The Ordinary products for dry skin",
    description:
      "The Ordinary for tight, flaky skin: squalane cleanse, hyaluronic acid on damp skin, NMF cream, and optional low-strength retinol only after dryness settles.",
    eyebrow: "Brand guide",
    intro: `Tight, flaky cheeks ask for water-plus-cream sealing before any retinoid or toner. This page is moisture-first Ordinary — not the reactive-sting plan on [sensitive](/guides/best-the-ordinary-products-for-sensitive-skin) and not the oil-control stack. Apply hyaluronic acid on damp skin, lock it with NMF, and pause glycolic or strong BHA until tightness eases. Barrier rebuild habits also live in [skin barrier repair](/guides/skin-barrier-repair-routine).`,
    quickPicks: [
      pick("Cleanser", "The Ordinary", "Squalane Cleanser", "Non-foaming cleanse that does not squeak dry cheeks.", TO_SQUALANE_CLEANSER),
      pick("Hydrator", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Damp-skin water step that needs a cream seal.", TO_HA),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "Daily cream lock for tight, thirsty skin.", TO_NMF),
      pick("Optional", "The Ordinary", "100% Plant-Derived Squalane", "Last-step oil when cheeks still feel tight after cream.", TO_SQUALANE_OIL),
    ],
    sections: [
      {
        heading: "Editor's picks for dry skin",
        paragraphs: [
          `${shopLine("The Ordinary Squalane Cleanser", TO_SQUALANE_CLEANSER)}. Melty cleanse for makeup and SPF nights without a stripped afterfeel.`,
          `${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)}. Apply on damp skin, then cream — HA alone on a dry face can feel tight.`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)}. Fragrance-free cream that seals hydration morning and night.`,
          `${shopLine("The Ordinary 100% Plant-Derived Squalane", TO_SQUALANE_OIL)}. Optional last step on cheeks when cream alone is not enough.`,
          `${shopLine("The Ordinary Retinol 0.2% in Squalane", TO_RET_02)}. Only after tightness settles; a few nights a week with morning SPF. Skip while skin is flaking or stinging.`,
          `If NMF is not enough on cheeks, layer a richer drugstore cream such as ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)}.`,
        ],
      },
      {
        heading: "Dry-skin rules",
        paragraphs: [
          "Pause glycolic toners and strong BHA while the barrier feels raw — see [skin barrier repair](/guides/skin-barrier-repair-routine).",
          "Use the [ingredient checker](/tools/ingredient-checker) before combining retinol with acids.",
          "Sibling Ordinary pages: [oily](/guides/best-the-ordinary-products-for-oily-skin), [sensitive](/guides/best-the-ordinary-products-for-sensitive-skin), [anti-aging](/guides/best-the-ordinary-products-for-anti-aging), [hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation), [beginners](/guides/best-the-ordinary-products-for-beginners).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Moisture-seal path for tight, flaky Ordinary shelves.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-anti-aging",
        label: "Best The Ordinary products for anti-aging",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay products for dry skin",
      },
      { slug: "dry-skin-routine", label: "Dry skin routine" },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
    ],
    faqs: [
      {
        question: "Can dry skin use The Ordinary niacinamide?",
        answer:
          "Some dry faces tolerate it, but start slow if you flush easily. Hydration and cream come first — niacinamide is optional, not required for dryness.",
      },
      {
        question: "Should I skip moisturizer if I use HA serum?",
        answer:
          "No. Hyaluronic acid needs a cream or oil seal, especially in dry air, or it can leave skin feeling tighter.",
      },
      {
        question: "Is retinol okay on dry skin?",
        answer:
          "Low-strength retinol can fit after the barrier feels calm. Buffer with moisturizer and keep morning SPF non-negotiable.",
      },
    ],
  },
  {
    slug: "best-the-ordinary-products-for-oily-skin",
    title: "Best The Ordinary products for oily skin",
    description:
      "The Ordinary for shiny, oil-prone skin: niacinamide first, light NMF cream, optional leave-on BHA, and gel-cleanse partners — without stacking every acid on day one.",
    eyebrow: "Brand guide",
    intro: `Midday shine and enlarged-looking pores are the focus here — not active cystic acne. Lead with niacinamide and a thin cream so you do not strip the barrier into making more oil. Add leave-on BHA only if pores stay clogged; for angry breakouts as the main story, use [Ordinary for acne](/guides/best-the-ordinary-products-for-acne). Cross-check new mixes in the [ingredient checker](/tools/ingredient-checker).`,
    quickPicks: [
      pick("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Lead pick for shine and pore appearance at a refill price.", TO_NIAC),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "Thin cream so you do not skip moisture after gel cleanses.", TO_NMF),
      pick("Treatment", "The Ordinary", "Salicylic Acid 2% Anhydrous Solution", "Add only if congestion stays after niacinamide + cream.", TO_BHA),
      pick("Cleanser partner", "La Roche-Posay", "Effaclar Purifying Foaming Gel", "Common gel wash for oily mornings — swap if it leaves you tight.", LRP_EFFACLAR),
    ],
    sections: [
      {
        heading: "Editor's picks for oily skin",
        paragraphs: [
          `${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)}. Morning or night support for shine and pores. See [is The Ordinary Niacinamide worth it](/guides/is-the-ordinary-niacinamide-worth-it).`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)}. Thin cream seal — skipping moisturizer often worsens midday shine.`,
          `${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)}. Oil-like leave-on for congestion; start a few nights a week once the cream habit sticks.`,
          `${shopLine("The Ordinary Azelaic Acid Suspension 10%", TO_AZE)}. Optional on nights you are not using BHA, when bumps linger — not a day-one add for shine alone.`,
          `Gel cleanse partners many oily faces like: ${shopLine("CeraVe Foaming Facial Cleanser", CERAVE_FOAMING)} or ${shopLine("La Roche-Posay Effaclar Purifying Foaming Gel", LRP_EFFACLAR)}.`,
        ],
      },
      {
        heading: "Oily-skin pacing",
        paragraphs: [
          "Niacinamide + cream first. Add BHA or azelaic on separate nights — not both plus a retinoid in week one.",
          "Morning SPF still matters; EltaMD UV Clear is a frequent oily-skin pick ([Amazon](" +
            ELTAMD +
            ")).",
          "Sibling Ordinary pages: [acne](/guides/best-the-ordinary-products-for-acne), [dry](/guides/best-the-ordinary-products-for-dry-skin), [sensitive](/guides/best-the-ordinary-products-for-sensitive-skin), [anti-aging](/guides/best-the-ordinary-products-for-anti-aging), [hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Shine-control path with niacinamide and a light cream seal.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-anti-aging",
        label: "Best The Ordinary products for anti-aging",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-la-roche-posay-products-for-oily-skin",
        label: "Best La Roche-Posay products for oily skin",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      { slug: "oily-skin-routine", label: "Oily skin routine" },
      {
        slug: "niacinamide-for-oily-skin-and-pores",
        label: "Niacinamide for oily skin and pores",
      },
    ],
    faqs: [
      {
        question: "Should oily skin skip moisturizer?",
        answer:
          "No. A light cream after treatments usually looks less shiny by midday than a stripped barrier that overproduces oil.",
      },
      {
        question: "Can I use niacinamide and BHA the same day?",
        answer:
          "Many people do at different times of day. If you are new to either, separate them until your skin stays calm.",
      },
      {
        question: "Is glycolic toner good for oily skin?",
        answer:
          "Optional later — not a day-one add while you are still learning BHA tolerance. Skip if you sting or peel.",
      },
    ],
  },
  {
    slug: "best-the-ordinary-products-for-sensitive-skin",
    title: "Best The Ordinary products for sensitive skin",
    description:
      "The Ordinary when skin stings: hyaluronic acid, plain NMF cream, a minimal cleanser partner, and cautious azelaic only after calm weeks.",
    eyebrow: "Brand guide",
    intro: `If products burn, flush, or leave you red after a normal wash, shrink the Ordinary shelf to hydration and a boring cream. Pause BHA, glycolic, and retinol until stinging stops for two calm weeks — this is a recovery list, not an anti-aging or acne plan. For pharmacy fragrance-aware bases outside Ordinary, see [La Roche-Posay for sensitive skin](/guides/best-la-roche-posay-products-for-sensitive-skin). Patch-test anything new before it goes on the whole face.`,
    quickPicks: [
      pick("Hydrator", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Damp-skin hydration without fragrance extras.", TO_HA),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "Boring cream seal while the barrier recovers.", TO_NMF),
      pick("Cleanser partner", "Vanicream", "Gentle Facial Cleanser", "Ultra-minimal wash when even mild cleansers sting.", VANICREAM),
      pick("Optional later", "The Ordinary", "Azelaic Acid Suspension 10%", "Only after two calm weeks if marks or uneven texture linger.", TO_AZE),
    ],
    sections: [
      {
        heading: "Sensitive-skin picks",
        paragraphs: [
          `${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)}. Apply on damp skin, then cream. Stop if it stings on a compromised barrier.`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)}. Fragrance-free daily seal — keep this boring while you heal.`,
          `Ultra-gentle wash partner: ${shopLine("Vanicream Gentle Facial Cleanser", VANICREAM)}.`,
          `${shopLine("The Ordinary Azelaic Acid Suspension 10%", TO_AZE)}. Optional later for leftover marks and uneven texture; patch test and start a few nights a week. Some faces sting — stop if burning lasts.`,
          `For a pharmacy sensitive stack outside Ordinary, see [best La Roche-Posay for sensitive skin](/guides/best-la-roche-posay-products-for-sensitive-skin). Persistent flushing and rosacea triggers belong on [LRP for rosacea](/guides/best-la-roche-posay-products-for-rosacea), not this recovery list alone.`,
        ],
      },
      {
        heading: "What to skip for now",
        paragraphs: [
          "Skip glycolic toners, leave-on BHA, and retinol until stinging stops for at least two calm weeks.",
          "10% niacinamide can flush reactive barriers — buffer or pause if you turn red quickly.",
          "Sibling Ordinary pages: [dry](/guides/best-the-ordinary-products-for-dry-skin), [oily](/guides/best-the-ordinary-products-for-oily-skin), [anti-aging](/guides/best-the-ordinary-products-for-anti-aging), [hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation), [beginners](/guides/best-the-ordinary-products-for-beginners).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Calm sensitive path",
        blurb: "Sting-and-recovery path — pause actives first.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-anti-aging",
        label: "Best The Ordinary products for anti-aging",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-la-roche-posay-products-for-rosacea",
        label: "Best La Roche-Posay products for rosacea",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free routine for sensitive skin",
      },
      {
        slug: "best-drugstore-brands-for-sensitive-skin",
        label: "Best drugstore brands for sensitive skin",
      },
    ],
    faqs: [
      {
        question: "Is The Ordinary good for sensitive skin?",
        answer:
          "The simple hydrators and NMF cream can fit. Many Ordinary acids and retinoids are poor first picks while skin is reactive.",
      },
      {
        question: "Can sensitive skin use azelaic acid?",
        answer:
          "Some people do after the barrier calms. Patch test, start slowly, and stop if burning lasts. It is not a rosacea cure.",
      },
      {
        question: "What Ordinary products should sensitive skin avoid first?",
        answer:
          "Strong exfoliating toners, leave-on BHA, and retinoids until cleanse + moisturizer + SPF feel boring for two weeks.",
      },
    ],
  },
  {
    slug: "best-the-ordinary-products-for-anti-aging",
    title: "Best The Ordinary products for anti-aging",
    description:
      "The Ordinary for fine lines and firmness habits: low-strength retinol, hydration, NMF cream, optional ascorbyl glucoside, and morning SPF.",
    eyebrow: "Brand guide",
    intro: `Fine lines respond better to a retinoid you finish than to a ten-serum shelf. This page paces Retinol 0.2% in Squalane with moisturizer and non-negotiable morning SPF — vitamin C is optional, not required on day one. Uneven tone and dark marks have their own Ordinary plan on [hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation). Confirm acid-and-retinoid conflicts in the [ingredient checker](/tools/ingredient-checker).`,
    quickPicks: [
      pick("Treatment", "The Ordinary", "Retinol 0.2% in Squalane", "Lead night retinoid in a conditioning base.", TO_RET_02),
      pick("Hydrator", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Comfort support under cream on retinol nights.", TO_HA),
      pick("Moisturizer", "The Ordinary", "Natural Moisturizing Factors + HA", "Daily cream so retinol nights stay comfortable.", TO_NMF),
      pick("Optional AM", "The Ordinary", "Ascorbyl Glucoside Solution 12%", "Budget vitamin C derivative once mornings tolerate it.", TO_ASCORBYL_GLUC),
    ],
    sections: [
      {
        heading: "Editor's anti-aging picks",
        paragraphs: [
          `${shopLine("The Ordinary Retinol 0.2% in Squalane", TO_RET_02)}. Start a few nights a week; refrigerate after opening; pair with morning SPF. See [retinol routine for beginners](/guides/retinol-routine-for-beginners).`,
          `${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)}. Damp-skin hydration that supports a comfortable retinol month.`,
          `${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)}. Fragrance-free cream — buffer retinol over moisturizer if you peel easily.`,
          `${shopLine("The Ordinary Ascorbyl Glucoside Solution 12%", TO_ASCORBYL_GLUC)}. Optional morning brightener; a water-based vitamin C derivative that is often gentler than high-strength L-ascorbic acid.`,
          `${shopLine("The Ordinary Glycolic Acid 7% Toning Solution", TO_GLYCOLIC)}. Optional texture nights only after retinol tolerance is boring — never the same night as retinol.`,
        ],
      },
      {
        heading: "Anti-aging non-negotiables",
        paragraphs: [
          "Daily broad-spectrum SPF matters more than stacking peptide bottles. EltaMD UV Clear is a frequent pick ([Amazon](" +
            ELTAMD +
            ")).",
          "Check conflicts in the [ingredient checker](/tools/ingredient-checker) before mixing acids and retinoids.",
          "Sibling Ordinary pages: [hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation), [dry](/guides/best-the-ordinary-products-for-dry-skin), [sensitive](/guides/best-the-ordinary-products-for-sensitive-skin), [beginners](/guides/best-the-ordinary-products-for-beginners).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clinical-premium",
        title: "Tone and firmness path",
        blurb: "Retinol-paced path for fine lines — SPF every morning.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      { slug: "anti-aging-skincare-routine", label: "Anti-aging skincare routine" },
      { slug: "best-retinol-for-beginners", label: "Best retinol for beginners" },
      {
        slug: "retinol-routine-for-beginners",
        label: "Retinol routine for beginners",
      },
    ],
    faqs: [
      {
        question: "Is 0.2% retinol strong enough for anti-aging?",
        answer:
          "It is a sensible starting strength for many beginners. Consistency plus SPF usually beats jumping to the strongest bottle on night one.",
      },
      {
        question: "Can I use Ordinary vitamin C with retinol?",
        answer:
          "A common pattern is vitamin C in the morning and retinol at night. Introduce one at a time if your barrier is reactive.",
      },
      {
        question: "Do I need peptides if I use retinol?",
        answer:
          "Not required. Retinol, moisturizer, and daily SPF are the core. Extra bottles only help if you will actually finish them.",
      },
    ],
  },
  {
    slug: "best-cerave-products-for-dry-skin",
    title: "Best CeraVe products for dry skin",
    description:
      "CeraVe picks for dry, tight skin: hydrating cleanser, cream seal, optional PM lotion, and mineral SPF.",
    eyebrow: "Brand guide",
    intro: `CeraVe works for dry skin when you prioritize ceramides and a real cream seal. Keep actives secondary until tightness settles. Cross-link with [skin barrier repair](/guides/skin-barrier-repair-routine) and the [quiz](/quiz).`,
    quickPicks: [
      pick("Cleanser", "CeraVe", "Hydrating Facial Cleanser", "Low-foam wash that does not squeak dry cheeks.", CERAVE_HYDRATING),
      pick("Moisturizer", "CeraVe", "Moisturizing Cream", "Ceramide tub for face and dry patches.", CERAVE_CREAM),
      pick("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Lighter night lotion when cream feels heavy.", CERAVE_PM),
      pick("SPF", "CeraVe", "Hydrating Mineral Sunscreen SPF 30", "Mineral option for dry or sensitive mornings.", CERAVE_MINERAL),
    ],
    sections: [
      {
        heading: "Dry-skin shortlist",
        paragraphs: [
          `${shopLine("CeraVe Hydrating Facial Cleanser", CERAVE_HYDRATING)}. Non-foaming cleanse for dry or normal skin.`,
          `${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)}. Rich seal for face and body dry patches.`,
          `${shopLine("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)}. Lighter ceramide lotion if the tub feels greasy on your T-zone.`,
          `${shopLine("CeraVe Hydrating Mineral Sunscreen SPF 30", CERAVE_MINERAL)}. Morning mineral SPF; expect a mild cast on deeper skin tones.`,
          `${shopLine("CeraVe Skin Renewing Vitamin C Serum", CERAVE_VITC)}. Optional morning brightener after the barrier feels calm.`,
        ],
      },
      {
        heading: "How to layer",
        paragraphs: [
          "Cleanse, optional serum on damp skin, cream, then SPF in the morning.",
          "Compare cream vs lighter lotion in [CeraVe vs La Roche-Posay moisturizer](/guides/cerave-vs-la-roche-posay-moisturizer).",
          "Use the [routine builder](/tools/routine-builder) if you add retinol later (" +
            shopLine("CeraVe Resurfacing Retinol", CERAVE_RET, CERAVE_RET_CA) +
            ").",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Dry-skin path that fits CeraVe cream textures.",
      },
    ],
    relatedGuides: [
      {
        slug: "is-cerave-moisturizing-cream-worth-it",
        label: "Is CeraVe Moisturizing Cream worth it?",
      },
      {
        slug: "cerave-vs-la-roche-posay-moisturizer",
        label: "CeraVe vs La Roche-Posay moisturizer",
      },
      { slug: "dry-skin-routine", label: "Dry skin routine" },
      {
        slug: "best-ceramide-moisturizer-for-sensitive-skin",
        label: "Best ceramide moisturizer for sensitive skin",
      },
    ],
    faqs: [
      {
        question: "Can I use CeraVe cream on my face?",
        answer:
          "Yes for many dry faces. If it feels heavy, use a thinner layer or switch to CeraVe PM on the T-zone.",
      },
      {
        question: "Is CeraVe enough without serums?",
        answer:
          "For dry comfort, cleanser + cream + SPF is a complete base. Add serums only for a clear goal.",
      },
    ],
  },
  {
    slug: "best-cerave-products-for-oily-acne-prone-skin",
    title: "Best CeraVe products for oily, acne-prone skin",
    description:
      "CeraVe options that respect oil and congestion: foaming cleanser, PM lotion, resurfacing retinol, and when to add a separate BHA.",
    eyebrow: "Brand guide",
    intro: `Oily, acne-prone skin still needs a barrier. CeraVe's lighter textures help when you refuse heavy cream. Pair with a leave-on BHA if congestion is the main issue — see [Paula's Choice 2% BHA](/guides/is-paulas-choice-2-bha-worth-it).`,
    quickPicks: [
      pick("Cleanser", "CeraVe", "Foaming Facial Cleanser", "Oil-aware wash with ceramides.", CERAVE_FOAMING),
      pick("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Lightweight night seal.", CERAVE_PM),
      pick("Treatment", "CeraVe", "Resurfacing Retinol Serum", "Beginner-friendly retinol serum.", CERAVE_RET),
      pick("SPF", "CeraVe", "Hydrating Mineral Sunscreen SPF 30", "Mineral SPF when chemical filters bother you.", CERAVE_MINERAL),
    ],
    sections: [
      {
        heading: "Oil-aware CeraVe picks",
        paragraphs: [
          `${shopLine("CeraVe Foaming Facial Cleanser", CERAVE_FOAMING)}. Morning and night wash that rinses clean without a ten-ingredient acid cocktail.`,
          `${shopLine("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)}. Oil-free lotion so you do not skip moisturizer after treatments.`,
          `${shopLine("CeraVe Resurfacing Retinol Serum", CERAVE_RET, CERAVE_RET_CA)}. A few nights a week after cleanser, before lotion — not with strong acids the same night at first.`,
          "For clogged pores, add a separate BHA such as Paula's Choice 2% Liquid ([Paula's Choice](" +
            PC_BHA +
            "); [Amazon](" +
            PC_BHA_AMZ +
            ")).",
          `${shopLine("PanOxyl Acne Foaming Wash", PANOXYL)}. Optional short-contact BP wash for stubborn spots — note fabric bleaching.`,
        ],
      },
      {
        heading: "Keep the stack short",
        paragraphs: [
          "Foaming cleanse → one treatment → PM lotion → SPF is enough.",
          "Check mixes in the [ingredient checker](/tools/ingredient-checker) and order in the [routine builder](/tools/routine-builder).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Oil and congestion path.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-cleanser-for-oily-acne-prone-skin",
        label: "Best cleanser for oily acne-prone skin",
      },
      {
        slug: "cerave-resurfacing-retinol-vs-paulas-choice-1-retinol",
        label: "CeraVe Retinol vs Paula's Choice 1% Retinol",
      },
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
    ],
    faqs: [
      {
        question: "Should oily skin skip CeraVe moisturizer?",
        answer:
          "No. Skipping lotion often increases oil rebound. Use a thin layer of PM lotion instead.",
      },
      {
        question: "Can I use CeraVe retinol with BHA?",
        answer:
          "Alternate nights until you know your tolerance. Same-night stacking is a common irritation trap.",
      },
    ],
  },
  {
    slug: "best-la-roche-posay-products-for-sensitive-skin",
    title: "Best La Roche-Posay products for sensitive skin",
    description:
      "La Roche-Posay shortlist for reactive and barrier-stressed skin: Toleriane Hydrating Gentle Cleanser, Toleriane Double Repair, Cicaplast Balm B5, and Anthelios Mineral SPF 50 — plus patch testing, fragrance notes, and how LRP compares with CeraVe.",
    eyebrow: "Brand guide",
    intro: `Sensitive skin wants a short, fragrance-aware routine — not a foaming acne cleanse by default. This page is for reactive faces and barrier-damaged stretches (tightness, sting, flaking after too many actives), not a rosacea-only plan. If flushing, persistent central redness, or rosacea triggers are your main story, use [best La Roche-Posay products for rosacea](/guides/best-la-roche-posay-products-for-rosacea) instead. Here the Toleriane cleanser and moisturizer, Cicaplast for angry dry patches, and a mineral Anthelios SPF do the heavy lifting. Confirm fit with the [quiz](/quiz), keep new actives out until stinging stops, and browse more brand pages on [/brands](/brands).`,
    quickPicks: [
      pick(
        "Cleanser",
        "La Roche-Posay",
        "Toleriane Hydrating Gentle Facial Cleanser",
        "Creamy wash that cleans without a stripped afterfeel.",
        LRP_TOLERIANE_CLEANSER,
      ),
      pick(
        "Moisturizer",
        "La Roche-Posay",
        "Toleriane Double Repair Face Moisturizer",
        "Ceramide lotion many sensitive faces finish morning and night.",
        LRP_TOLERIANE,
      ),
      pick(
        "Balm",
        "La Roche-Posay",
        "Cicaplast Balm B5",
        "Rich soothe for dry, irritated patches.",
        LRP_CICAPLAST,
      ),
      pick(
        "SPF",
        "La Roche-Posay",
        "Anthelios Mineral SPF 50",
        "Mineral face SPF option for cautious mornings.",
        LRP_ANTH_MIN,
      ),
    ],
    sections: [
      {
        heading: "What “sensitive” means on this page",
        paragraphs: [
          "Reactive skin flares with sting, heat, or redness after products, weather, fabric, or friction — even when the barrier is not fully broken. You may tolerate a formula one week and reject it the next after travel, hard water, or a stressful stretch. The goal is fewer variables: a gentle cleanse, one moisturizer, SPF, and patience before actives return. “Sensitive” on a marketing label is not the same as your personal trigger list, so patch testing still beats brand loyalty.",
          "Barrier-damaged skin feels tight, rough, or flaky after over-exfoliation, retinoid stacking, harsh gels, or weather extremes. It often burns when watery serums or toners go on. Pause acids and retinoids. Rebuild with cleanser, moisturizer, and sunscreen until the face feels boring again — boring is the win. Patch testing still matters when you reintroduce anything new — see [how to patch test skincare](/guides/how-to-patch-test-skincare). If skin is cracked, oozing, or rapidly worsening, that is clinic territory, not a longer product haul.",
          "Rosacea-prone skin can overlap with sensitivity, but it is not the same checklist. Persistent facial redness, flushing triggers, visible vessels, and bumpy rosacea patterns deserve the dedicated [La Roche-Posay rosacea guide](/guides/best-la-roche-posay-products-for-rosacea) and, when symptoms disrupt life, a clinician. This page stays on reactive and barrier sensitivity so the product shortlist stays coherent and does not pretend a drugstore cleanser treats a medical diagnosis.",
        ],
      },
      {
        heading: "Comparison: four LRP anchors for sensitive routines",
        paragraphs: [
          "These four cover cleanse, daily moisture, spot comfort, and morning SPF. Effaclar Purifying Foaming Gel is intentionally not the lead cleanser here — foaming acne washes can leave reactive faces tight even when the brand is familiar. Save Effaclar for oilier, breakout-led routines on the [LRP acne](/guides/best-la-roche-posay-products-for-acne) and [LRP oily](/guides/best-la-roche-posay-products-for-oily-skin) pages once the barrier is no longer angry.",
        ],
        table: {
          caption:
            "La Roche-Posay sensitive-leaning staples. Read the carton you buy — Anthelios and Toleriane have multiple formulas.",
          headers: [
            "Product",
            "Key ingredient + strength",
            "Texture",
            "Best for",
            "Watch-outs",
            "Price band",
          ],
          rows: [
            [
              "Toleriane Hydrating Gentle Facial Cleanser",
              "Gentle surfactants; ceramide-3; niacinamide (formula-dependent labeling)",
              "Creamy cleanser",
              "Daily wash for reactive or dry-leaning sensitive skin",
              "May feel too rich for very oily faces; rinse fully",
              "$$",
            ],
            [
              "Toleriane Double Repair Face Moisturizer",
              "Ceramide-3, niacinamide, glycerin, thermal water",
              "Light cream-lotion",
              "Morning and night seal under SPF or alone",
              "Very dry winter cheeks may want a richer cream on top",
              "$$",
            ],
            [
              "Cicaplast Balm B5",
              "Panthenol (B5), madecassoside, shea; soothing balm base",
              "Rich opaque balm",
              "Dry, chapped, or irritated patches",
              "Heavy for full-face oily skin; avoid eyes; not a steroid",
              "$$",
            ],
            [
              "Anthelios Mineral SPF 50",
              "Mineral (zinc/titanium) filters; SPF 50",
              "Fluid / tinted mineral finish (variant-dependent)",
              "Sensitive mornings that prefer mineral UV filters",
              "Can leave a cast on deeper skin; patch test near eyes",
              "$$",
            ],
          ],
        },
      },
      {
        heading: "How each product fits a calm routine",
        paragraphs: [
          `${shopLine("La Roche-Posay Toleriane Hydrating Gentle Facial Cleanser", LRP_TOLERIANE_CLEANSER)} is the preferred wash on this page. It cleans without the squeaky finish many people get from foaming acne gels. Use lukewarm water, keep contact time short, and follow with moisturizer while skin is slightly damp. If you only cleanse once daily, make night the non-negotiable wash and rinse with water in the morning while skin is healing.`,
          `${shopLine("La Roche-Posay Toleriane Double Repair Face Moisturizer", LRP_TOLERIANE)} is a ceramide lotion many sensitive and combination faces wear morning and night. It absorbs faster than a heavy tub cream, which helps under sunscreen and makeup. Worth-it context: [is La Roche-Posay Toleriane worth it](/guides/is-la-roche-posay-toleriane-worth-it). If winter air still leaves cheeks tight, layer a richer cream on dry zones at night rather than switching cleansers every week.`,
          `${shopLine("La Roche-Posay Cicaplast Balm B5", LRP_CICAPLAST)} is a multi-purpose balm for dry, irritated patches — lips, cheeks, post-procedure dryness when your clinician allows bland care. It is not a steroid and not a cure for infection. Use a thin layer on hotspots rather than as a greasy full-face default if you run oily. Keep it away from the eyes, and stop if redness worsens after application.`,
          `${shopLine("La Roche-Posay Anthelios Mineral SPF 50", LRP_ANTH_MIN)} covers the morning UV step with a mineral filter option many reactive shoppers prefer while the barrier settles. Patch test along the hairline and near the eyes. If you prefer a lighter lotion once skin is calm, ${shopLine("La Roche-Posay Anthelios UV Hydra Sunscreen SPF 50", LRP_ANTHELIOS)} is a related drugstore face SPF — still patch test, because “Anthelios” is a family of formulas, not one universal texture.`,
        ],
      },
      {
        heading: "Patch testing and fragrance-free habits",
        paragraphs: [
          "Patch test on the side of the jaw or inner forearm for a few nights before a full-face debut. Sensitive routines fail when three new products launch on the same evening and you cannot tell which one stung. Add one SKU per week while the rest of the shelf stays fixed. Write down the open date so you are not guessing later.",
          "Fragrance is a common trigger, but “fragrance-free” on a carton still needs a personal trial — preservatives, surfactants, and botanical extracts can bother some faces too. Essential-oil “natural” products are not automatically safer for reactive skin. If a product stings on unbroken skin, stop. Burning that worsens over hours is a reason to rinse, moisturize, and pause experimentation rather than layering another balm on top of a bad reaction.",
          "Keep acids, retinoids, and strong vitamin C out until cleanse + moisturizer + SPF feel uneventful for at least a week or two. Reintroduce one active at a low frequency. The [ingredient checker](/tools/ingredient-checker) helps you spot overlap before you stack. A fuller fragrance-aware plan: [fragrance-free skincare routine for sensitive skin](/guides/fragrance-free-skincare-routine-for-sensitive-skin).",
        ],
      },
      {
        heading: "La Roche-Posay vs CeraVe for sensitive skin",
        paragraphs: [
          "Both brands show up constantly in drugstore sensitive shopping. CeraVe leans hard into ceramides and hyaluronic acid across cleansers and creams; La Roche-Posay Toleriane pairs ceramides with a lighter face-lotion feel and a long Anthelios SPF catalog. Neither brand is universally gentler — tolerance is individual, and both have fans who cannot wear the other. The useful question is texture and rinse feel, not which logo “wins.”",
          `${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} is often the richer, higher-value seal for very dry or barrier-stressed cheeks and for face-and-body use from one tub. ${shopLine("CeraVe Hydrating Facial Cleanser", CERAVE_HYDRATING)} is a common creamy wash alternative if Toleriane cleanser is unavailable or feels wrong on your face. Toleriane Double Repair usually wins when you want a faster-absorbing face lotion under makeup. Side-by-side detail: [CeraVe vs La Roche-Posay moisturizer](/guides/cerave-vs-la-roche-posay-moisturizer).`,
          `${shopLine("Vanicream Gentle Facial Cleanser", VANICREAM)} remains a minimal backup when even popular “sensitive” cleansers feel like too much. For a wider drugstore map, see [best drugstore brands for sensitive skin](/guides/best-drugstore-brands-for-sensitive-skin). Pick one cleanser and one moisturizer first; buying both brands’ entire lines at once makes it impossible to tell what helped and wastes money on half-used bottles.`,
        ],
      },
      {
        heading: "AM / PM routine for reactive or barrier-stressed skin",
        paragraphs: [
          "Keep mornings and nights nearly identical until sting stops. SPF is the only major morning-only step. Cicaplast is a patch product, not a mandatory fourth step on calm skin. If you wear makeup, simplify that too while healing — fewer new primers and fragranced setting sprays means fewer variables.",
        ],
        table: {
          caption:
            "Baseline sensitive schedule. Add actives only after this feels uneventful. Cicaplast is as-needed on dry patches.",
          headers: [
            "Step",
            "Morning",
            "Night",
            "How often",
            "Notes",
          ],
          rows: [
            [
              "1. Cleanse",
              "Toleriane Hydrating Gentle Cleanser",
              "Toleriane Hydrating Gentle Cleanser",
              "Daily (once at night is enough for some)",
              "Lukewarm water; short contact time",
            ],
            [
              "2. Moisturizer",
              "Toleriane Double Repair",
              "Toleriane Double Repair",
              "Daily",
              "Apply on slightly damp skin",
            ],
            [
              "3. Patch balm",
              "Cicaplast on dry spots if needed",
              "Cicaplast on dry spots if needed",
              "As needed",
              "Thin layer; avoid eyes",
            ],
            [
              "4. SPF",
              "Anthelios Mineral SPF 50",
              "—",
              "Every morning",
              "Reapply outdoors; patch test near eyes",
            ],
          ],
        },
      },
      {
        heading: "How to reintroduce actives later",
        paragraphs: [
          "When the baseline routine is quiet for a steady stretch, add one active at a low frequency — for example, a mild azelaic product a few nights a week, or a low-strength retinoid after moisturizer. Do not restart glycolic peels, strong BHA every night, and a retinoid in the same week. The point of waiting is to re-enter with information: you will know the new sting came from the new product, not from a chaotic shelf.",
          "If redness returns, drop the active and keep Toleriane + SPF until calm. Oily-sensitive faces sometimes tolerate a gel cleanse later; that is still not a reason to lead with Effaclar while the barrier is angry. Breakout-led shopping belongs on the [LRP acne guide](/guides/best-la-roche-posay-products-for-acne) once you can wash without tightness.",
          "Sibling LRP pages when your goal shifts: [dry](/guides/best-la-roche-posay-products-for-dry-skin), [oily](/guides/best-la-roche-posay-products-for-oily-skin), [acne](/guides/best-la-roche-posay-products-for-acne), [rosacea](/guides/best-la-roche-posay-products-for-rosacea). Ordinary tone support after the barrier settles: [best The Ordinary for hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation). Sensitive Ordinary basics: [best The Ordinary for sensitive skin](/guides/best-the-ordinary-products-for-sensitive-skin).",
        ],
      },
      {
        heading: "Quiet triggers outside the bottle",
        paragraphs: [
          "Hard water, hot showers, wool scarves, and mask friction can mimic “product sensitivity” even when the cleanser is mild. If your face only burns after long scarf days or post-workout heat, adjust the environment before you abandon a moisturizer that was working. Rinse with lukewarm water, pat dry, and moisturize within a minute so damp skin does not sit bare in dry air.",
          "Makeup and sunscreen removers matter as much as the leave-on cream. A harsh double-cleanse with fragrant balms can undo a careful Toleriane routine. If evenings sting, simplify removal: a gentle cleanse, or a wipe you already tolerate, then moisturizer. New primers, setting sprays, and “skin tints” count as leave-on products — patch test them like serums.",
          "Travel, hotel soap, and airplane air are classic barrier stressors. Pack the short stack you already know (cleanser, Double Repair, SPF, travel-size Cicaplast) instead of sampling every amenity bottle. Consistency across a week away often prevents the Monday morning sting that people blame on “random sensitivity.”",
        ],
      },
      {
        heading: "When to stop self-experimenting",
        paragraphs: [
          "Pause the product carousel if you have swelling, oozing, honey-colored crusts, pain that wakes you up, or a rash that spreads past the face. Those signs need clinical care, not a different Amazon moisturizer. Moisturizer and mineral SPF can support comfort while you wait for an appointment; they do not replace evaluation for infection or severe dermatitis.",
          "If you have a known diagnosis — rosacea, eczema, perioral dermatitis, contact allergy — follow the plan from your clinician first. GlowGuide brand pages help you shop bland drugstore textures that often fit sensitive goals; they do not reinterpret a prescription regimen. Bring ingredient lists to appointments when a product repeatedly fails so you are not guessing in the aisle alone.",
          "Pregnancy, nursing, and medication changes can shift what your skin tolerates. When hormones or drugs change, shrink the routine back to cleanse, moisturize, and SPF before you add brightening or anti-aging actives again. Ask a qualified clinician about specific ingredients if you are unsure — affiliate guides are not prenatal medical advice.",
        ],
      },
      {
        heading: "Common sensitive-skin shopping mistakes",
        paragraphs: [
          "Leading with Effaclar foaming gel because it is a popular La Roche-Posay cleanser, then wondering why reactive cheeks feel tighter by noon. Match the cleanser to the barrier you have today, not to last year’s oily-skin routine.",
          "Buying Cicaplast, Double Repair, a rich night cream, and a face oil in one order “just in case.” Start with cleanser + moisturizer + SPF; add the balm only where patches demand it.",
          "Assuming mineral SPF will feel identical across skin tones and climates. White cast, flashback, and dryness vary — patch test and give yourself permission to try a different Anthelios texture once the face is calm.",
          "Returning to a seven-step acid routine the moment redness fades for two days. Give the calm week a real chance before you celebrate with peels.",
          "Reading every Toleriane or Anthelios review as a personal guarantee. Formulas and batches differ, and your water, climate, and other products change the result. A short patch test on your own jaw beats a hundred conflicting comments.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Calm sensitive path",
        blurb: "When reactivity and barrier stress lead the routine.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-la-roche-posay-products-for-rosacea",
        label: "Best La Roche-Posay products for rosacea",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay products for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-acne",
        label: "Best La Roche-Posay products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-oily-skin",
        label: "Best La Roche-Posay products for oily skin",
      },
      {
        slug: "is-la-roche-posay-toleriane-worth-it",
        label: "Is La Roche-Posay Toleriane worth it?",
      },
      {
        slug: "cerave-vs-la-roche-posay-moisturizer",
        label: "CeraVe vs La Roche-Posay moisturizer",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free routine for sensitive skin",
      },
      {
        slug: "best-drugstore-brands-for-sensitive-skin",
        label: "Best drugstore brands for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "how-to-patch-test-skincare",
        label: "How to patch test skincare",
      },
    ],
    faqs: [
      {
        question: "What La Roche-Posay products are best for sensitive skin?",
        answer:
          "For reactive or barrier-stressed skin, start with Toleriane Hydrating Gentle Facial Cleanser, Toleriane Double Repair Face Moisturizer, Cicaplast Balm B5 on dry irritated patches, and Anthelios Mineral SPF 50 in the morning. That set covers cleanse, moisture, spot comfort, and UV without leading on a foaming acne wash. Skip stacking new actives until those habits feel calm. If rosacea is the main diagnosis or pattern, use the La Roche-Posay rosacea guide instead of this shortlist alone. Effaclar foaming gel can wait until oil and breakouts are the priority and the barrier is steady.",
      },
      {
        question: "Are La Roche-Posay products good for sensitive skin?",
        answer:
          "Many people with sensitive skin do well with Toleriane and Cicaplast formulas because they are widely available, often fragrance-aware relative to scented prestige lines, and built around barrier-supporting moisturizers and gentle cleansing. “Good for sensitive skin” is still personal: patch test, introduce one product at a time, and stop if burning persists. No brand is automatically safe for every reactive face, and Anthelios textures vary enough that one SPF success does not guarantee the next variant will feel identical. A calm week on cleanser, moisturizer, and SPF is a better proof point than a long ingredient story on the carton.",
      },
      {
        question: "Do dermatologists recommend La Roche-Posay?",
        answer:
          "La Roche-Posay is commonly mentioned in dermatology-adjacent drugstore advice for gentle cleansing, ceramide moisturizers, mineral or Anthelios sunscreens, and bland balms — especially Toleriane and Cicaplast styles. Recommendations vary by clinician and by your exact diagnosis. A brand appearing often in sensitive-skin shopping is not a personal medical endorsement for your face. Follow your own dermatologist when you have one, especially for rosacea, eczema flares, or infections that need prescription care.",
      },
      {
        question: "Is La Roche-Posay or CeraVe better for sensitive skin?",
        answer:
          "Neither wins for everyone. Choose CeraVe Moisturizing Cream when you want a richer, usually cheaper-per-ounce seal for very dry or barrier-damaged skin. Choose Toleriane Double Repair when you want a lighter face lotion that settles faster under SPF and makeup. Cleansers follow the same logic: creamy hydrating washes beat foaming acne gels while skin is reactive. Compare textures on your jaw for a week each rather than buying both full lines at once. See the CeraVe vs La Roche-Posay moisturizer guide for a focused cream-versus-lotion breakdown, and keep Vanicream in mind if both still feel like too many ingredients.",
      },
      {
        question: "Can sensitive skin use Effaclar cleanser?",
        answer:
          "Some oily-sensitive faces tolerate Effaclar Purifying Foaming Gel once the barrier is steady, but it is a poor first cleanser while skin is stinging or tight. Prefer Toleriane Hydrating Gentle Facial Cleanser (or another non-foaming wash) until calm returns. If Effaclar leaves you red or squeaky, switch back without finishing the bottle out of stubbornness. Breakout care can resume after the wash step stops being the painful part of the day.",
      },
    ],
  },
  {
    slug: "best-la-roche-posay-products-for-acne",
    title: "Best La Roche-Posay products for acne",
    description:
      "La Roche-Posay for breakout-prone skin: Effaclar gel cleanse, Toleriane moisture, Anthelios SPF, Cicaplast for treatment dryness, and one leave-on BHA partner.",
    eyebrow: "Brand guide",
    intro: `Breakouts need a steady pharmacy base — cleanse, moisturize, SPF — before you pile on acids. This page is for blemish-prone routines that start with Effaclar and Toleriane, then add one leave-on BHA. If shine without acne is the issue, see [LRP for oily skin](/guides/best-la-roche-posay-products-for-oily-skin). Full leave-on detail lives on [Ordinary for acne](/guides/best-the-ordinary-products-for-acne).`,
    quickPicks: [
      pick("Cleanser", "La Roche-Posay", "Effaclar Purifying Foaming Gel", "Lead gel cleanse for oily, blemish-prone mornings.", LRP_EFFACLAR),
      pick("Moisturizer", "La Roche-Posay", "Toleriane Double Repair Face Moisturizer", "Ceramide lotion under leave-on treatments.", LRP_TOLERIANE),
      pick("SPF", "La Roche-Posay", "Anthelios UV Hydra Sunscreen SPF 50", "Daily face SPF acne routines still need every morning.", LRP_ANTHELIOS),
      pick("Balm", "La Roche-Posay", "Cicaplast Balm B5", "Spot soothe for dry patches from washes and treatments.", LRP_CICAPLAST),
    ],
    sections: [
      {
        heading: "Editor's picks for breakouts",
        paragraphs: [
          `${shopLine("La Roche-Posay Effaclar Purifying Foaming Gel", LRP_EFFACLAR)}. Gel cleanse for oily, congested skin — switch to a cream cleanser if you feel stripped.`,
          `${shopLine("La Roche-Posay Toleriane Double Repair Face Moisturizer", LRP_TOLERIANE)}. Light ceramide lotion under treatments; see [is Toleriane worth it](/guides/is-la-roche-posay-toleriane-worth-it).`,
          `${shopLine("La Roche-Posay Anthelios UV Hydra Sunscreen SPF 50", LRP_ANTHELIOS)}. Daily face SPF with lotion slip — acne routines still need morning sunscreen.`,
          `${shopLine("La Roche-Posay Cicaplast Balm B5", LRP_CICAPLAST)}. Spot-soothe dry, irritated patches; not a spot treatment for deep cysts.`,
          `Add one leave-on when cleanse + moisture are steady: ${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)} or Paula's Choice 2% BHA ([Paula's Choice](${PC_BHA})). Full Ordinary acne picks: [best The Ordinary for acne](/guides/best-the-ordinary-products-for-acne).`,
        ],
      },
      {
        heading: "Acne pacing",
        paragraphs: [
          "Do not stack Effaclar wash, a strong BHA, and a retinoid on night one.",
          "See [acne skincare routine](/guides/acne-skincare-routine) for the full shape, and sibling LRP pages for [oily](/guides/best-la-roche-posay-products-for-oily-skin), [dry](/guides/best-la-roche-posay-products-for-dry-skin), [rosacea](/guides/best-la-roche-posay-products-for-rosacea), and [sensitive](/guides/best-la-roche-posay-products-for-sensitive-skin).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Pharmacy cleanse-moisture-SPF base before one leave-on BHA.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-la-roche-posay-products-for-oily-skin",
        label: "Best La Roche-Posay products for oily skin",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay products for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-rosacea",
        label: "Best La Roche-Posay products for rosacea",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      {
        slug: "best-cerave-products-for-oily-acne-prone-skin",
        label: "Best CeraVe for oily acne-prone skin",
      },
    ],
    faqs: [
      {
        question: "Is Effaclar a full acne treatment?",
        answer:
          "It is a cleanser. Most breakout routines still need a leave-on treatment (BHA, benzoyl peroxide, or a clinician plan) plus moisturizer and SPF.",
      },
      {
        question: "Can I moisturize if I have acne?",
        answer:
          "Yes. Skipping lotion often worsens irritation from cleansers and treatments. Toleriane is a common light seal.",
      },
      {
        question: "Should I use Cicaplast on active pimples?",
        answer:
          "Use it on dry, irritated patches — not as a cure for cystic acne. Persistent painful cysts belong with a clinician.",
      },
    ],
  },
  {
    slug: "best-la-roche-posay-products-for-dry-skin",
    title: "Best La Roche-Posay products for dry skin",
    description:
      "La Roche-Posay for dry, thirsty skin: Toleriane cream cleanse and lotion, Cicaplast for rough patches, and Anthelios with lotion slip — not a foaming Effaclar habit.",
    eyebrow: "Brand guide",
    intro: `Dry, tight skin wants creamy cleanse and a lotion you will reapply — not a foaming Effaclar habit. This page is thirst and flaking first; if sting and fragrance reactivity lead instead, use [LRP for sensitive skin](/guides/best-la-roche-posay-products-for-sensitive-skin). Cicaplast covers rough patches; Anthelios UV Hydra is the wear-it-daily SPF when matte gels feel chalky.`,
    quickPicks: [
      pick("Cleanser", "La Roche-Posay", "Toleriane Hydrating Gentle Facial Cleanser", "Creamy wash for tight, thirsty mornings.", LRP_TOLERIANE_CLEANSER),
      pick("Moisturizer", "La Roche-Posay", "Toleriane Double Repair Face Moisturizer", "Daily ceramide lotion for depleted cheeks.", LRP_TOLERIANE),
      pick("Balm", "La Roche-Posay", "Cicaplast Balm B5", "Thicker seal for rough patches and chapped areas.", LRP_CICAPLAST),
      pick("SPF", "La Roche-Posay", "Anthelios UV Hydra Sunscreen SPF 50", "Lotion-feel face SPF when matte gels feel chalky.", LRP_ANTHELIOS),
    ],
    sections: [
      {
        heading: "Dry-skin picks",
        paragraphs: [
          `${shopLine("La Roche-Posay Toleriane Hydrating Gentle Facial Cleanser", LRP_TOLERIANE_CLEANSER)}. Cream cleanser with a soft finish — better default than foaming gels on tight cheeks.`,
          `${shopLine("La Roche-Posay Toleriane Double Repair Face Moisturizer", LRP_TOLERIANE)}. Daily ceramide lotion; compare with CeraVe in [CeraVe vs La Roche-Posay moisturizer](/guides/cerave-vs-la-roche-posay-moisturizer).`,
          `${shopLine("La Roche-Posay Cicaplast Balm B5", LRP_CICAPLAST)}. Rich balm for dry, irritated patches — not a steroid.`,
          `${shopLine("La Roche-Posay Anthelios UV Hydra Sunscreen SPF 50", LRP_ANTHELIOS)}. Lotion slip for dry-leaning mornings; mineral alternative: ${shopLine("Anthelios Mineral SPF 50", LRP_ANTH_MIN)}.`,
          `If Toleriane feels too light, seal with ${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} — see [best CeraVe for dry skin](/guides/best-cerave-products-for-dry-skin).`,
        ],
      },
      {
        heading: "Dry-skin rules",
        paragraphs: [
          "Pause strong acids and retinoids while skin flakes or stings — see [skin barrier repair](/guides/skin-barrier-repair-routine).",
          "Sibling LRP pages: [sensitive](/guides/best-la-roche-posay-products-for-sensitive-skin), [oily](/guides/best-la-roche-posay-products-for-oily-skin), [acne](/guides/best-la-roche-posay-products-for-acne), [rosacea](/guides/best-la-roche-posay-products-for-rosacea). For Ordinary dry picks, see [best The Ordinary for dry skin](/guides/best-the-ordinary-products-for-dry-skin).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Thirst-first path with creamy Toleriane and lotion SPF.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-la-roche-posay-products-for-oily-skin",
        label: "Best La Roche-Posay products for oily skin",
      },
      {
        slug: "best-la-roche-posay-products-for-acne",
        label: "Best La Roche-Posay products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-rosacea",
        label: "Best La Roche-Posay products for rosacea",
      },
      {
        slug: "best-the-ordinary-products-for-dry-skin",
        label: "Best The Ordinary products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
      { slug: "dry-skin-routine", label: "Dry skin routine" },
    ],
    faqs: [
      {
        question: "Is Toleriane rich enough for very dry skin?",
        answer:
          "Many dry faces like it as a daily lotion. Very tight cheeks may need a richer cream on top or at night — CeraVe Moisturizing Cream is a common add.",
      },
      {
        question: "Can I use Cicaplast as my only moisturizer?",
        answer:
          "It can work on small dry patches. All-over face use feels heavy for some people; Toleriane is usually the daily lotion and Cicaplast the spot balm.",
      },
      {
        question: "Should dry skin use Effaclar cleanser?",
        answer:
          "Usually no. Prefer Toleriane Hydrating Gentle Cleanser or another non-foaming wash while skin is tight.",
      },
    ],
  },
  {
    slug: "best-la-roche-posay-products-for-oily-skin",
    title: "Best La Roche-Posay products for oily skin",
    description:
      "La Roche-Posay for oily, shiny skin: Effaclar gel cleanse, light Toleriane lotion, Anthelios UV Hydra SPF, and when to soften the wash — shine first, not breakout treatment.",
    eyebrow: "Brand guide",
    intro: `Oil and midday shine call for a gel cleanse and a thin lotion — skipping moisturizer usually backfires by afternoon. This page is texture and shine control with La Roche-Posay base products; active breakout treatment lives on [LRP for acne](/guides/best-la-roche-posay-products-for-acne). Keep one optional leave-on if pores stay clogged, and swap to Toleriane cleanser if foaming gels leave you tight.`,
    quickPicks: [
      pick("Cleanser", "La Roche-Posay", "Effaclar Purifying Foaming Gel", "Gel cleanse for oily, shiny mornings.", LRP_EFFACLAR),
      pick("Moisturizer", "La Roche-Posay", "Toleriane Double Repair Face Moisturizer", "Thin ceramide lotion so gel cleanses do not strip.", LRP_TOLERIANE),
      pick("SPF", "La Roche-Posay", "Anthelios UV Hydra Sunscreen SPF 50", "Drugstore face SPF oily users often finish without chalk.", LRP_ANTHELIOS),
      pick("Optional cleanse", "La Roche-Posay", "Toleriane Hydrating Gentle Facial Cleanser", "Swap here if Effaclar leaves you tight or red.", LRP_TOLERIANE_CLEANSER),
    ],
    sections: [
      {
        heading: "Oily-skin picks",
        paragraphs: [
          `${shopLine("La Roche-Posay Effaclar Purifying Foaming Gel", LRP_EFFACLAR)}. Morning gel cleanse for oil — rinse well and stop if you feel squeaky-tight.`,
          `${shopLine("La Roche-Posay Toleriane Double Repair Face Moisturizer", LRP_TOLERIANE)}. Thin lotion seal so you do not skip moisturizer after gel cleanses.`,
          `${shopLine("La Roche-Posay Anthelios UV Hydra Sunscreen SPF 50", LRP_ANTHELIOS)}. Daily SPF; blot midday if needed. Compare finishes in [Supergoop Unseen vs Anthelios](/guides/supergoop-unseen-vs-la-roche-posay-anthelios).`,
          `${shopLine("La Roche-Posay Toleriane Hydrating Gentle Facial Cleanser", LRP_TOLERIANE_CLEANSER)}. Backup if foaming gels strip a combination-oily face.`,
          `Leave-on partners when pores stay clogged: ${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)} first for shine, or ${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)} if congestion leads. See [best The Ordinary for oily skin](/guides/best-the-ordinary-products-for-oily-skin).`,
        ],
      },
      {
        heading: "Oily-skin pacing",
        paragraphs: [
          "Get cleanse + lotion + SPF steady before adding a leave-on. One treatment at a time.",
          "Sibling LRP pages: [acne](/guides/best-la-roche-posay-products-for-acne), [sensitive](/guides/best-la-roche-posay-products-for-sensitive-skin), [dry](/guides/best-la-roche-posay-products-for-dry-skin), [rosacea](/guides/best-la-roche-posay-products-for-rosacea).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Shine-control path with gel cleanse and light lotion.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-la-roche-posay-products-for-acne",
        label: "Best La Roche-Posay products for acne",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay products for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-rosacea",
        label: "Best La Roche-Posay products for rosacea",
      },
      {
        slug: "best-the-ordinary-products-for-oily-skin",
        label: "Best The Ordinary products for oily skin",
      },
      {
        slug: "best-the-ordinary-products-for-hyperpigmentation",
        label: "Best The Ordinary products for hyperpigmentation",
      },
      { slug: "oily-skin-routine", label: "Oily skin routine" },
      {
        slug: "best-sunscreen-for-oily-skin",
        label: "Best sunscreen for oily skin",
      },
    ],
    faqs: [
      {
        question: "Will Toleriane make oily skin greasier?",
        answer:
          "Most oily faces do better with a thin lotion than with no moisturizer. Use a pea-size layer and adjust if shine increases.",
      },
      {
        question: "Is Anthelios UV Hydra too heavy for oily skin?",
        answer:
          "Many oily users wear it fine. If it pills or feels greasy, try a clearer gel SPF such as Supergoop Unseen and keep blotting papers handy.",
      },
      {
        question: "Do I need Effaclar every night?",
        answer:
          "Not if evenings feel stripped. Some people foam cleanse in the morning and use a milder wash at night.",
      },
    ],
  },
  {
    slug: "best-la-roche-posay-products-for-rosacea",
    title: "Best La Roche-Posay products for rosacea",
    description:
      "La Roche-Posay for rosacea-prone facial redness: Toleriane cleanse and lotion, Cicaplast during dry flares, mineral Anthelios SPF, trigger habits, and when azelaic or niacinamide may enter later — supportive care, not a cure.",
    eyebrow: "Brand guide",
    intro: `Rosacea-prone skin is about patterned facial redness, flushing, and trigger management — not the same project as a general “sensitive” shelf that only stings after new products. If your main issue is barrier sting or fragrance reactions without flush patterns, use [LRP for sensitive skin](/guides/best-la-roche-posay-products-for-sensitive-skin) instead. Here the job is calm basics (Toleriane, Cicaplast, mineral Anthelios), fewer actives during flares, and a clear line to a dermatologist when redness is persistent, spreading, or involves the eyes. Drugstore balms support comfort. They do not diagnose or treat rosacea.`,
    quickPicks: [
      pick("Cleanser", "La Roche-Posay", "Toleriane Hydrating Gentle Facial Cleanser", "Creamy wash when foaming gels trigger flush.", LRP_TOLERIANE_CLEANSER),
      pick("Moisturizer", "La Roche-Posay", "Toleriane Double Repair Face Moisturizer", "Quiet ceramide lotion for redness-prone days.", LRP_TOLERIANE),
      pick("Balm", "La Roche-Posay", "Cicaplast Balm B5", "Rich soothe for dry patches during flares.", LRP_CICAPLAST),
      pick("SPF", "La Roche-Posay", "Anthelios Mineral SPF 50", "Mineral daytime protection when heat and sun are triggers.", LRP_ANTH_MIN),
    ],
    sections: [
      {
        heading: "Rosacea-prone vs general sensitive skin",
        paragraphs: [
          "Rosacea-prone patterns often include central-face redness, flushing after heat, spicy food, alcohol, exercise, or sun, and sometimes bumps that look acne-like but do not behave like ordinary breakouts. General sensitive skin may sting from a new serum without that flush-and-trigger story. Keep this page for redness and triggers; keep the [sensitive LRP guide](/guides/best-la-roche-posay-products-for-sensitive-skin) for reactive or barrier-damaged routines without a rosacea frame.",
          "Self-labeling “rosacea” from a phone photo is risky. Persistent facial redness, eye symptoms (gritty eyes, lid irritation), sudden painful flares, or redness that does not settle with bland care deserve a clinician visit. Pharmacy routines can sit beside medical care; they should not delay it.",
        ],
      },
      {
        heading: "Triggers to watch while you shop",
        paragraphs: [
          "Common everyday triggers include hot showers, saunas, intense workouts without cool-down, alcohol, spicy meals, wind, and midday sun. Skincare triggers include foaming acne washes, fragrance, menthol, strong acids, retinoids during a flare, and physical scrubs. You do not need to avoid every possible trigger forever — map what reliably flushes your face and protect those edges first.",
          "Sunscreen is part of trigger control for many people, not an optional “anti-aging” add. Mineral Anthelios is a frequent starting texture when chemical filters sting; the goal is daily SPF you will wear without finishing the morning already red. Hats and shade still matter on outdoor days.",
        ],
      },
      {
        heading: "Rosacea-prone product shortlist",
        paragraphs: [
          `${shopLine("La Roche-Posay Toleriane Hydrating Gentle Facial Cleanser", LRP_TOLERIANE_CLEANSER)}. Prefer this over Effaclar foaming gels while redness is active — foaming acne cleansers are a classic flush trigger even when the brand is familiar.`,
          `${shopLine("La Roche-Posay Toleriane Double Repair Face Moisturizer", LRP_TOLERIANE)}. Daily lotion; see [best moisturizer for rosacea-prone skin](/guides/best-moisturizer-for-rosacea-prone-skin) and [is Toleriane worth it](/guides/is-la-roche-posay-toleriane-worth-it).`,
          `${shopLine("La Roche-Posay Cicaplast Balm B5", LRP_CICAPLAST)}. Patch balm for dry, angry areas during flares — not a prescription rosacea therapy and not a steroid.`,
          `${shopLine("La Roche-Posay Anthelios Mineral SPF 50", LRP_ANTH_MIN)}. Mineral SPF many redness-prone faces start with; patch test around the eyes and give white cast a fair trial before abandoning daytime protection.`,
        ],
      },
      {
        heading: "Azelaic acid and niacinamide — later, not day one",
        paragraphs: [
          `After cleanse + moisturizer + SPF feel uneventful and a flare has settled, some people add a low-frequency leave-on that clinicians often discuss for redness-adjacent texture: ${shopLine("The Ordinary Azelaic Acid Suspension 10%", TO_AZE)}. Use a thin layer, a few nights a week, and stop if burning lasts. Azelaic acid is not a stand-in for medical rosacea care.`,
          `${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)} can support oil and uneven tone for some faces, but 10% is a poor first experiment during an active flush. If you try it, wait until the baseline LRP routine is calm, patch test, and consider buffering with moisturizer. Neither serum replaces prescription options your dermatologist may recommend.`,
          "Do not stack azelaic, niacinamide, glycolic, and a retinoid in the same week while chasing redness. Irritation can look like a worse flush. For Ordinary recovery basics without a rosacea frame, see [Ordinary for sensitive skin](/guides/best-the-ordinary-products-for-sensitive-skin).",
        ],
      },
      {
        heading: "When to see a dermatologist",
        paragraphs: [
          "See a dermatologist for persistent central-face redness, flushing that disrupts life, bumps that do not behave like ordinary acne, eye involvement, or flares that keep returning despite a bland routine. Ask about prescription topicals, oral options when appropriate, and trigger counseling tailored to your pattern.",
          "Urgent or same-week care is wiser for sudden painful swelling, spreading rash, vision changes, or open sores. Cicaplast and Toleriane can comfort dry patches while you wait for an appointment; they are not emergency treatment.",
          "Sibling LRP pages when the goal is different: [sensitive](/guides/best-la-roche-posay-products-for-sensitive-skin) for reactive/barrier sting, [dry](/guides/best-la-roche-posay-products-for-dry-skin) for thirst without flush patterns, [oily](/guides/best-la-roche-posay-products-for-oily-skin) and [acne](/guides/best-la-roche-posay-products-for-acne) when oil or breakouts lead. Tone support outside LRP: [Ordinary for hyperpigmentation](/guides/best-the-ordinary-products-for-hyperpigmentation).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Calm redness path",
        blurb: "When flushing and rosacea-prone redness lead — not a general sensitive haul.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-moisturizer-for-rosacea-prone-skin",
        label: "Best moisturizer for rosacea-prone skin",
      },
      {
        slug: "how-to-calm-irritated-red-skin",
        label: "How to calm irritated red skin",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay products for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-oily-skin",
        label: "Best La Roche-Posay products for oily skin",
      },
      {
        slug: "best-la-roche-posay-products-for-acne",
        label: "Best La Roche-Posay products for acne",
      },
      {
        slug: "best-the-ordinary-products-for-sensitive-skin",
        label: "Best The Ordinary products for sensitive skin",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free routine for sensitive skin",
      },
    ],
    faqs: [
      {
        question: "Can La Roche-Posay cure rosacea?",
        answer:
          "No. Toleriane, Cicaplast, and Anthelios support comfort and daily SPF habits. Persistent facial redness needs a clinician — sometimes prescription care.",
      },
      {
        question: "How is this different from the LRP sensitive guide?",
        answer:
          "This page targets rosacea-prone redness, flushing, and triggers. The sensitive guide is for reactive or barrier-damaged skin that stings from products without that flush pattern. Overlap in bottles is normal; the angle and when to see a dermatologist are not.",
      },
      {
        question: "Should rosacea-prone skin use Effaclar?",
        answer:
          "Usually skip foaming acne cleansers during redness flares. Prefer Toleriane Hydrating Gentle Cleanser unless your clinician says otherwise.",
      },
      {
        question: "When can I add azelaic acid or niacinamide?",
        answer:
          "Only after cleanse, moisturizer, and SPF feel calm and a flare has settled. Introduce one product at a low frequency, patch test, and stop if burning lasts. Neither replaces medical treatment for rosacea.",
      },
      {
        question: "Is mineral SPF required for rosacea?",
        answer:
          "Not always, but many redness-prone faces tolerate mineral filters better — especially when sun and heat are triggers. The goal is daily SPF you will actually wear without sting.",
      },
    ],
  },
  {
    slug: "best-paulas-choice-products-for-beginners",
    title: "Best Paula's Choice products for beginners",
    description:
      "Paula's Choice beginner shortlist: CLEAR Pore Normalizing Cleanser, Skin Perfecting 2% BHA Liquid, CLEAR Oil-Free Moisturizer, and optional azelaic — paced so you do not buy the whole Clear line on day one.",
    eyebrow: "Brand guide",
    intro: `Paula's Choice works for beginners when the first cart is three products, not a Clear-line bundle. Congestion-prone skin usually needs a gel cleanse, an oil-free moisturizer, morning SPF you already own or will buy separately, and then the famous 2% BHA liquid a few nights a week — not every Clear serum, booster, and peel in one checkout. This GlowGuide page is for people who want blackheads and clogged pores addressed without guessing which PC bottle to open first. Azelaic and C15 wait until the liquid feels boring. Map order in the [routine builder](/tools/routine-builder), check mixes in the [ingredient checker](/tools/ingredient-checker), and take the [quiz](/quiz) if you want a full matched routine beyond one brand.`,
    quickPicks: [
      pick("Cleanser", "Paula's Choice", "CLEAR Pore Normalizing Cleanser", "Gel cleanse for congestion-prone beginners.", PC_CLEAR_CLEANSER),
      pick("Treatment", "Paula's Choice", "Skin Perfecting 2% BHA Liquid Exfoliant", "Leave-on for clogged pores.", PC_BHA),
      pick("Moisturizer", "Paula's Choice", "CLEAR Oil-Free Moisturizer", "Light seal after BHA nights.", PC_CLEAR_MOIST),
      pick("Optional", "Paula's Choice", "10% Azelaic Acid Booster", "When marks join congestion.", PC_AZE_CJ),
    ],
    sections: [
      {
        heading: "What “beginner” means on this page",
        paragraphs: [
          "A beginner Paula's Choice shelf is cleanser, moisturizer, SPF, and one leave-on BHA introduced slowly. It is not a challenge to empty the Clear category, and it is not a peel kit for night one. If your face is currently stinging, peeling, or recovering from too many acids, pause new BHA and rebuild with a gentle wash plus cream until the barrier feels uneventful — then return here.",
          "This shortlist assumes congestion, blackheads, or mild breakouts are the main reason you opened a Paula's Choice tab. Pure dryness without clogged pores may prefer a creamier cleanser and a different moisturizer; reactive redness without acne belongs on sensitive-skin shopping elsewhere. Ordinary starters who want water-serum textures first can compare [best The Ordinary products for beginners](/guides/best-the-ordinary-products-for-beginners).",
          "GlowGuide is shopping and routine education — not a clinic, dermatology degree, or promise that every pore will clear. If cysts, scarring, or sudden adult acne disrupt sleep or confidence, a clinician visit beats another booster. Product links may earn a commission; picks still follow [how we pick](/how-we-pick).",
        ],
      },
      {
        heading: "Comparison: four Paula's Choice beginner anchors",
        paragraphs: [
          "Use the table to choose a cleanse–treat–seal path before you add optional boosters. The 2% BHA liquid is the leave-on that earns the brand its congestion reputation; peels and multi-acid kits are intentionally off this first table. Price bands move with sales — check the live Paula's Choice or Amazon listing the day you buy.",
        ],
        table: {
          caption:
            "Paula's Choice beginner staples. Strengths are as labeled on packaging; textures and fit are shopping guidance.",
          headers: [
            "Product",
            "Key ingredient + strength",
            "Texture",
            "Best for",
            "Watch-outs",
            "Price band",
          ],
          rows: [
            [
              "CLEAR Pore Normalizing Cleanser",
              "Salicylic acid in a rinse-off gel cleanse (formula-dependent labeling)",
              "Gel cleanser",
              "Daily wash for oily or congested beginners",
              "Rinse-off only — not a leave-on treatment substitute",
              "$$",
            ],
            [
              "Skin Perfecting 2% BHA Liquid Exfoliant",
              "Salicylic acid 2%",
              "Thin leave-on liquid",
              "Blackheads, clogged pores, texture with consistent use",
              "Start a few nights/week; can dry or sting if overused",
              "$$",
            ],
            [
              "CLEAR Oil-Free Moisturizer",
              "Oil-free gel-cream seal (humectants + light emollients)",
              "Lightweight gel-cream",
              "Morning and night moisture after BHA",
              "Very dry cheeks may want a richer cream on top in winter",
              "$$",
            ],
            [
              "10% Azelaic Acid Booster",
              "Azelaic acid 10%",
              "Creamy booster / treatment",
              "Optional after BHA when leftover marks join congestion",
              "Introduce alone; do not stack with peels on night one",
              "$$",
            ],
          ],
        },
      },
      {
        heading: "How each product earns a place",
        paragraphs: [
          `${shopLine("Paula's Choice CLEAR Pore Normalizing Cleanser", PC_CLEAR_CLEANSER)} is the gel wash on this page. It cleans without asking you to buy a leave-on on day one. Use lukewarm water, keep contact time short, and follow with moisturizer. A cleanser with salicylic acid still rinses off — it does not replace the 2% BHA liquid for clogged pores.`,
          `Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant ([Paula's Choice](${PC_BHA}); [Amazon](${PC_BHA_AMZ})) is the leave-on most beginners actually came for. Apply with clean hands or a cotton pad after cleansing; start two or three nights a week, then build only if the skin stays calm. Worth-it context: [is Paula's Choice 2% BHA worth it](/guides/is-paulas-choice-2-bha-worth-it). Texture comparison with a drugstore Ordinary option: [Paula's Choice BHA vs The Ordinary salicylic acid](/guides/paulas-choice-bha-vs-ordinary-salicylic-acid). Wider BHA shopping: [best BHA exfoliant for beginners](/guides/best-bha-exfoliant-for-beginners).`,
          `${shopLine("Paula's Choice CLEAR Oil-Free Moisturizer", PC_CLEAR_MOIST)} seals so BHA nights do not leave you tight and shiny-tight at once. Oil-free does not mean skip moisturizer — dehydrated congestion-prone skin often worsens when people chase “matte” by skipping cream. If winter air still leaves cheeks flaky, layer a richer cream on dry zones at night rather than adding a peel.`,
          `Paula's Choice 10% Azelaic Acid Booster ([Paula's Choice](${PC_AZE_CJ}); [Amazon](${PC_AZE})) is optional. Wait until the 2% liquid is tolerated for a few calm weeks, then add azelaic on alternate nights or opposite times of day — not both at full strength on night one. C15 Super Booster ([Paula's Choice](${PC_C15})) is a morning brightening option only after SPF habits are consistent; it is not part of the day-one cart.`,
        ],
      },
      {
        heading: "Why the whole Clear line waits",
        paragraphs: [
          "Clear branding makes it easy to assume every bottle in the family belongs in week one. That is how beginners end up with a rinse-off BHA cleanser, leave-on liquid, gel moisturizer, spot treatment, toner, and a peel — then cannot tell which product caused the sting. Finish or abandon one leave-on before the next so you have information, not a pile of half-used bottles.",
          "Peels and multi-acid kits wait until the 2% liquid feels boring on a predictable schedule. A peel is not a faster beginner shortcut; it is a higher-intensity step for people who already tolerate leave-on BHA and still want occasional deeper exfoliation. If you peel while the barrier is angry, you often create new redness and flaking that look like “the product failed.”",
          "Buying cleanser + moisturizer + SPF first, then the liquid, is still a Paula's Choice routine. Brand loyalty does not require owning every Clear SKU. Sibling shopping when goals shift: Ordinary [acne](/guides/best-the-ordinary-products-for-acne) or [beginners](/guides/best-the-ordinary-products-for-beginners) if you prefer water-serum textures and drugstore pricing.",
        ],
      },
      {
        heading: "AM / PM beginner schedule",
        paragraphs: [
          "Keep mornings simple: cleanse (or rinse), moisturizer, SPF. At night, add BHA on scheduled nights only. Azelaic and C15 stay off the table until the baseline is quiet. If skin runs dry, moisturize before BHA as a buffer rather than quitting moisture to “feel the acid working.”",
        ],
        table: {
          caption:
            "Sample beginner schedule. Drop BHA frequency if you sting, flake, or look freshly inflamed. Peels are not on this calendar.",
          headers: [
            "Step",
            "Morning",
            "Night (BHA nights)",
            "Night (rest nights)",
            "How often",
          ],
          rows: [
            [
              "1. Cleanse",
              "CLEAR Pore Normalizing Cleanser (or water rinse)",
              "CLEAR Pore Normalizing Cleanser",
              "CLEAR Pore Normalizing Cleanser",
              "Daily",
            ],
            [
              "2. Treatment",
              "— (optional C15 much later)",
              "2% BHA Liquid",
              "— or azelaic only after BHA is tolerated",
              "BHA 2–3 nights/week at first; build only if calm",
            ],
            [
              "3. Moisturizer",
              "CLEAR Oil-Free Moisturizer",
              "CLEAR Oil-Free Moisturizer",
              "CLEAR Oil-Free Moisturizer",
              "Daily",
            ],
            [
              "4. SPF",
              "Broad-spectrum SPF 30+",
              "—",
              "—",
              "Every morning",
            ],
          ],
        },
      },
      {
        heading: "How to introduce the 2% BHA without a setback",
        paragraphs: [
          "Week one: patch test the liquid on the jaw for a few nights while the rest of the face stays on cleanser, moisturizer, and SPF. If the patch site stays quiet, expand — not a mandate to go nightly immediately.",
          "Week two: full-face BHA two or three nights a week. Photograph once in consistent light so you are not judging pores by bathroom bulbs alone. Keep moisturizer generous if you feel tight.",
          "Weeks three and four: move toward more frequent use only if the skin stays calm. Then consider azelaic on opposite nights, or C15 in the morning under SPF — one new product at a time. If you peel or burn, drop back to cleanse + moisturize + SPF for several days before retrying at a lower frequency.",
          "Never debut a PC peel, a retinoid, and nightly BHA in the same week. Confirm conflicts in the [ingredient checker](/tools/ingredient-checker) before acids meet retinoids. A setback week is normal; quitting moisturizer during that week is not.",
        ],
      },
      {
        heading: "SPF, partners, and common shopping mistakes",
        paragraphs: [
          `Morning sunscreen is non-negotiable on a BHA plan. ${shopLine("EltaMD UV Clear Broad-Spectrum SPF 46", ELTAMD)} is a frequent face SPF many oily or breakout-prone shoppers finish; match finish with the [sunscreen finder](/tools/sunscreen-finder). Paula's Choice does not replace the UV step.`,
          "Common traps: buying the whole Clear line because the names match; using the cleanser as if it were leave-on treatment; skipping moisturizer to chase a matte finish; adding a peel when the liquid already stings; judging progress after four days. Congestion plans take weeks of paced use, not a weekend reset.",
          "If cystic acne, scarring, or sudden painful breakouts are the story, see a clinician. GlowGuide brand pages help you shop a short PC starter set; they do not reinterpret a prescription regimen or diagnose hormonal acne.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Pairs well with a BHA-first shelf.",
      },
    ],
    relatedGuides: [
      {
        slug: "is-paulas-choice-2-bha-worth-it",
        label: "Is Paula's Choice 2% BHA worth it?",
      },
      {
        slug: "paulas-choice-bha-vs-ordinary-salicylic-acid",
        label: "Paula's Choice BHA vs The Ordinary salicylic acid",
      },
      {
        slug: "best-bha-exfoliant-for-beginners",
        label: "Best BHA exfoliant for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "acne-skincare-routine",
        label: "Acne skincare routine",
      },
    ],
    faqs: [
      {
        question: "Do beginners need the BHA peel too?",
        answer:
          "No. The Skin Perfecting 2% BHA Liquid is enough to learn tolerance and address clogged pores for most beginners. Peels wait until the liquid feels boring on a steady schedule and the barrier is not stinging or flaking. Adding a peel in week one is a common way to create irritation that looks like the routine failed.",
      },
      {
        question: "Can I use Paula's Choice BHA every night immediately?",
        answer:
          "Start slower. Two or three nights a week is a safer debut than nightly use on day one. Nightly application is a goal after your skin stays calm for a stretch — not a requirement to “get results faster.” If you sting or peel, drop frequency and keep moisturizer and SPF steady.",
      },
      {
        question: "Should beginners buy the whole Clear line?",
        answer:
          "No. Start with CLEAR Pore Normalizing Cleanser, CLEAR Oil-Free Moisturizer, morning SPF, and then the 2% BHA liquid. Optional azelaic or C15 comes later, one product at a time. Matching Clear names on the shelf does not mean every bottle belongs in the first cart.",
      },
      {
        question: "Is the CLEAR cleanser enough for blackheads?",
        answer:
          "Usually not by itself. Rinse-off cleansers spend limited time on the face. For clogged pores, plan on a leave-on like the 2% BHA liquid, plus moisturizer and daily SPF. The cleanser supports the routine; it does not replace the treatment step.",
      },
      {
        question: "When should I add the 10% azelaic booster?",
        answer:
          "After the 2% BHA liquid is tolerated for a few calm weeks and leftover marks or uneven texture still bother you. Introduce azelaic alone at a low frequency — not on the same night you debut a peel or a retinoid. If you flush or burn, separate actives or pause and return to cleanser, moisturizer, and SPF.",
      },
    ],
  },
  {
    slug: "best-cosrx-products-for-acne",
    title: "Best COSRX products for acne",
    description:
      "COSRX for acne-prone support: Low pH Good Morning Gel Cleanser and Advanced Snail 96 Mucin Power Essence — plus how to pair them with a real leave-on BHA or benzoyl peroxide and daily SPF.",
    eyebrow: "Brand guide",
    intro: `COSRX is excellent at the soft middle of an acne routine — a low-pH gel cleanse and a slippery snail essence that keep skin from feeling stripped — but it is not a full acne pharmacy by itself. Congestion and breakouts still need a leave-on treatment such as a 2% BHA liquid or benzoyl peroxide, plus morning SPF. This GlowGuide page shows how to use COSRX as support around those actives, not as a substitute for them. Snail mucin is hydration, not a spot treatment. Worth-it context for the essence: [is COSRX Snail Mucin worth it](/guides/is-cosrx-snail-mucin-worth-it). Build order in the [routine builder](/tools/routine-builder), confirm mixes in the [ingredient checker](/tools/ingredient-checker), and take the [quiz](/quiz) if face and body acne both show up.`,
    quickPicks: [
      pick("Cleanser", "COSRX", "Low pH Good Morning Gel Cleanser", "Mild gel cleanse with a low-pH story.", COSRX_LOWPH),
      pick("Essence", "COSRX", "Advanced Snail 96 Mucin Power Essence", "Slippery hydrator under cream.", COSRX_SNAIL),
      pick("Treatment partner", "Paula's Choice", "2% BHA Liquid Exfoliant", "Leave-on for clogged pores beside COSRX basics.", PC_BHA),
      pick("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Light seal after essence.", CERAVE_PM),
    ],
    sections: [
      {
        heading: "What COSRX can — and cannot — do for acne",
        paragraphs: [
          "Acne-prone skin often fails when cleansing is harsh and moisturizers feel greasy, so people bounce between stripping gels and heavy creams. COSRX Low pH Good Morning Gel Cleanser and Advanced Snail 96 Mucin Power Essence sit in the support role: clean without a squeaky finish, then add water-like slip before a lighter cream. That support matters because leave-on BHA and benzoyl peroxide are easier to stick with when the face is not tight and shiny at once.",
          "What COSRX does not replace: a leave-on salicylic acid or benzoyl peroxide that stays on the skin, and daily broad-spectrum SPF. Viral snail content sometimes implies the essence “clears” acne on its own. Treat that claim as marketing noise. Mucin can help comfort and hydration for many people; it does not dissolve comedones the way a leave-on BHA can, and it does not kill acne-related bacteria the way benzoyl peroxide is used for.",
          "If your main issue is midday shine without breakouts, an oil-control page may fit better than an acne stack. If cysts, scarring, or sudden painful flares dominate, see a clinician — GlowGuide brand pages are shopping education, not a diagnosis or prescription plan.",
        ],
      },
      {
        heading: "Comparison: COSRX anchors and treatment partners",
        paragraphs: [
          "The first two rows are COSRX. The next rows are leave-on partners from products already used across GlowGuide — pick one primary treatment, not both BHA and strong BP every night on day one. Price bands are drugstore / Amazon ranges and move with sales.",
        ],
        table: {
          caption:
            "COSRX support products plus leave-on partners. Snail essence is hydration; BHA/BP are the treatment steps.",
          headers: [
            "Product",
            "Key ingredient + strength",
            "Texture",
            "Best for",
            "Watch-outs",
            "Price band",
          ],
          rows: [
            [
              "COSRX Low pH Good Morning Gel Cleanser",
              "Mild surfactants; low-pH gel cleanse; tea tree noted on many cartons",
              "Gel cleanser",
              "Daily wash for oily or acne-prone faces that hate stripping foams",
              "Fragrance/tea tree may bother reactive noses; rinse fully",
              "$",
            ],
            [
              "COSRX Advanced Snail 96 Mucin Power Essence",
              "Snail secretion filtrate (high % mucin essence)",
              "Stretchy, slippery essence",
              "Hydration layer under cream and treatments",
              "Not a spot treatment; patch-test if you avoid snail ingredients",
              "$",
            ],
            [
              "Paula's Choice 2% BHA Liquid (partner)",
              "Salicylic acid 2%",
              "Thin leave-on liquid",
              "Clogged pores and blackheads beside COSRX basics",
              "Start a few nights/week; can dry if overused",
              "$$",
            ],
            [
              "The Ordinary Salicylic Acid 2% (partner)",
              "Salicylic acid 2% anhydrous solution",
              "Oil-like leave-on",
              "Budget BHA alternative for congestion",
              "Different feel than PC liquid; patch test",
              "$",
            ],
          ],
        },
      },
      {
        heading: "How each piece fits",
        paragraphs: [
          `${shopLine("COSRX Low pH Good Morning Gel Cleanser", COSRX_LOWPH)} is the wash many acne-prone shoppers like when drugstore foaming gels leave them tight by noon. Use lukewarm water and short contact time. If tea tree scent bothers you, rinse thoroughly or switch cleansers — scent preference is personal, not a loyalty test. A cleanser still rinses off; it is not your leave-on treatment.`,
          `${shopLine("COSRX Advanced Snail 96 Mucin Power Essence", COSRX_SNAIL)} goes on clean skin as a hydration layer. The stretchy texture is normal. Patch-test if you prefer to avoid snail-derived ingredients. Worth-it detail: [is COSRX Snail Mucin worth it](/guides/is-cosrx-snail-mucin-worth-it). Apply a thin layer, then treatment and moisturizer — piling on half the bottle does not turn mucin into a spot treatment.`,
          `Leave-on BHA partners: Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant ([Paula's Choice](${PC_BHA}); [Amazon](${PC_BHA_AMZ})) or ${shopLine("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)}. Start a few nights a week. Full Ordinary acne context: [best The Ordinary products for acne](/guides/best-the-ordinary-products-for-acne).`,
          `${shopLine("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)} is a light, oil-aware seal after essence and treatment. Skipping moisturizer to “dry out” acne often backfires into more oil and irritation. For inflammatory bumps where benzoyl peroxide fits better than BHA alone, ${shopLine("PanOxyl Acne Foaming Wash", PANOXYL)} is a rinse-off BP option some routines use — still follow with moisture, and do not stack harsh wash + strong leave-on acids every night without a plan.`,
        ],
      },
      {
        heading: "Snail mucin myths that waste money",
        paragraphs: [
          "Myth: snail essence clears active pimples like a benzoyl peroxide spot treatment. Reality: use it for slip and hydration while a real leave-on does the congestion or bacteria-facing work. Dabbing mucin only on a whitehead and expecting overnight flatness is a common disappointment loop.",
          "Myth: if snail did not “fix acne,” the product failed. Reality: you may still want the essence for comfort under BHA — judge it as a hydrator, not as monotherapy. If the texture pills under makeup or feels too sticky in humid weather, thin the layer or skip it on makeup days rather than abandoning your whole treatment plan.",
          "Myth: low-pH cleanser plus snail is a complete acne routine. Reality: cleanse → optional snail → leave-on BHA or BP → moisturizer → SPF is the shape. Habit detail beyond this brand page: [acne skincare routine](/guides/acne-skincare-routine). Body and back breakouts need their own wash-and-treatment habits: [body and back acne routine](/guides/body-and-back-acne-routine).",
        ],
      },
      {
        heading: "AM / PM routine with COSRX support",
        paragraphs: [
          "Keep the order watery to creamy. Snail essence is optional every day if humidity or makeup makes it pill — the non-negotiables are cleanse, leave-on treatment on scheduled nights, moisturizer, and morning SPF.",
        ],
        table: {
          caption:
            "Sample acne-support schedule. Adjust BHA/BP frequency down if you sting or flake. Snail is hydration, not the treatment column.",
          headers: [
            "Step",
            "Morning",
            "Night (treatment nights)",
            "Night (rest nights)",
            "How often",
          ],
          rows: [
            [
              "1. Cleanse",
              "COSRX Low pH Good Morning Gel",
              "COSRX Low pH Good Morning Gel",
              "COSRX Low pH Good Morning Gel",
              "Daily",
            ],
            [
              "2. Essence",
              "Optional thin snail layer",
              "Optional thin snail layer",
              "Optional thin snail layer",
              "As tolerated; skip if pilling",
            ],
            [
              "3. Treatment",
              "—",
              "2% BHA liquid or BP plan (pick one primary)",
              "—",
              "BHA 2–3 nights/week at first; BP per product directions",
            ],
            [
              "4. Moisturizer",
              "CeraVe PM or light cream",
              "CeraVe PM or light cream",
              "CeraVe PM or light cream",
              "Daily",
            ],
            [
              "5. SPF",
              "Broad-spectrum SPF 30+",
              "—",
              "—",
              "Every morning",
            ],
          ],
        },
      },
      {
        heading: "How to introduce pieces without chaos",
        paragraphs: [
          "Week one: use only the low-pH cleanser, a moisturizer you already tolerate, and SPF. Confirm the wash does not sting or leave you tight all day.",
          "Week two: add snail essence on damp skin under moisturizer if you want the hydration layer. Patch-test first. Do not add a new BHA the same week you debut mucin if you want clear cause-and-effect.",
          "Week three: introduce one leave-on treatment (PC or Ordinary BHA, or a BP product you chose with clear directions). Keep frequency modest. Photograph monthly under the same light.",
          "If the face becomes raw, shiny-tight, or freshly inflamed, strip back to cleanse, moisturizer, and SPF until calm. Then restart the leave-on at a lower frequency. Teen-friendly pacing notes also live in [teen skincare routine](/guides/teen-skincare-routine).",
        ],
      },
      {
        heading: "Partners, SPF, and when to get help",
        paragraphs: [
          `Morning sunscreen still matters on an acne plan — UV worsens leftover marks and many people skip SPF when they fear grease. Match finish with the [sunscreen finder](/tools/sunscreen-finder). ${shopLine("EltaMD UV Clear Broad-Spectrum SPF 46", ELTAMD)} is a frequent option for oily or breakout-prone mornings.`,
          "Sibling brand pages when the shelf shifts: [Paula's Choice for beginners](/guides/best-paulas-choice-products-for-beginners) if BHA pacing is the main question, [Ordinary for acne](/guides/best-the-ordinary-products-for-acne) for a fuller acid shortlist. COSRX remains the cleanse-and-hydrate support story on this page.",
          "See a clinician for scarring acne, nodules, sudden widespread flares, or routines that only worsen after patient leave-on use. Affiliate guides help you shop support textures; they do not replace medical care for moderate-to-severe acne.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clean-budget",
        title: "The Gentle Clarifier",
        blurb: "Gentler acne-leaning path.",
      },
    ],
    relatedGuides: [
      {
        slug: "is-cosrx-snail-mucin-worth-it",
        label: "Is COSRX Snail Mucin worth it?",
      },
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      {
        slug: "best-the-ordinary-products-for-acne",
        label: "Best The Ordinary products for acne",
      },
      {
        slug: "best-paulas-choice-products-for-beginners",
        label: "Best Paula's Choice products for beginners",
      },
      {
        slug: "body-and-back-acne-routine",
        label: "Body and back acne routine",
      },
      { slug: "teen-skincare-routine", label: "Teen skincare routine" },
    ],
    faqs: [
      {
        question: "Does snail mucin clear acne?",
        answer:
          "Treat Advanced Snail 96 Mucin Power Essence as hydration and slip, not as a spot treatment or monotherapy for breakouts. Congestion still needs a leave-on such as a 2% BHA liquid or a benzoyl peroxide plan, plus moisturizer and daily SPF. Mucin can make those treatments more comfortable; it does not replace them.",
      },
      {
        question: "Is the COSRX low-pH cleanser enough treatment?",
        answer:
          "No. Cleansers rinse off and spend limited time on the face. Keep a leave-on BHA or BP in the routine if clogged pores or inflammatory bumps are the goal. The Low pH Good Morning Gel Cleanser supports an acne routine by washing without a harsh afterfeel — that is valuable, and it is still not the treatment step.",
      },
      {
        question: "Can I use snail mucin with BHA?",
        answer:
          "Many people apply a thin snail layer after cleansing, then BHA, then moisturizer — or snail after BHA if that feels better on their skin. Introduce one new product at a time so you can tell what stung. If everything pills or burns, drop back to cleanser, moisturizer, and SPF before retrying.",
      },
      {
        question: "Should I skip moisturizer if I use COSRX for acne?",
        answer:
          "Usually no. Dehydrated acne-prone skin often looks oilier and tolerates leave-on acids worse. A light lotion such as CeraVe PM after snail essence is a common seal. Skip heavy occlusives you personally clog with, not moisture entirely.",
      },
      {
        question: "COSRX or Paula's Choice for acne?",
        answer:
          "Different jobs. COSRX covers gentle cleanse and hydration support; Paula's Choice 2% BHA Liquid is a leave-on for clogged pores. Many routines use both — COSRX wash and optional snail, then PC BHA on treatment nights. Choose by the gap in your shelf, not by which brand is trending this week.",
      },
    ],
  },
  {
    slug: "best-inkey-list-products-for-beginners",
    title: "Best The Inkey List products for beginners",
    description:
      "The Inkey List beginner shortlist: 10% Niacinamide, Hyaluronic Acid Serum, 15% Vitamin C + EGF, and a cautious Retinol Eye Cream — one goal at a time, with Dermstore shopping links and SPF habits.",
    eyebrow: "Brand guide",
    intro: `The Inkey List is built for ingredient-first beginners who want one clear job per bottle — not a ten-serum wall. Pick a single goal (oil control, hydration, morning brightening, or later eye-area retinol), finish or abandon that product, then add the next. This GlowGuide page is a paced starter set, not a mandate to own every Inkey SKU. Textures and finishes differ from The Ordinary’s water-serum style even when ingredient names overlap, so treat the brands as cousins, not clones — see [best The Ordinary products for beginners](/guides/best-the-ordinary-products-for-beginners) if you prefer that shelf. Verify stock and feel via Dermstore search links when Amazon inventory shifts, keep daily SPF, and map order in the [routine builder](/tools/routine-builder).`,
    quickPicks: [
      pick("Serum", "The Inkey List", "10% Niacinamide Serum", "Oil and texture support for a first leave-on.", INKEY_NIAC),
      pick("Serum", "The Inkey List", "Hyaluronic Acid Serum", "Damp-skin hydration layer.", INKEY_HA),
      pick("Serum", "The Inkey List", "15% Vitamin C + EGF Serum", "Morning brightening option after SPF habits exist.", INKEY_VITC),
      pick("Eye", "The Inkey List", "Retinol Eye Cream", "Optional eye-area retinol — go slow.", INKEY_RET),
    ],
    sections: [
      {
        heading: "One goal at a time — how Inkey beginners succeed",
        paragraphs: [
          "Inkey packaging makes the hero ingredient obvious, which helps beginners shop with a purpose. The trap is buying niacinamide, hyaluronic acid, vitamin C, and retinol eye cream in one order because each label sounds useful. Four new leave-ons in week one erase the advantage of clear labeling — you will not know what helped or what stung.",
          "Choose the first bottle from your actual complaint: midday oil and uneven texture often start with 10% niacinamide; tight, thirsty skin often starts with hyaluronic acid under a cream; dull mornings that already wear SPF can add vitamin C later; eye-area retinol waits until the face basics feel boring. A minimal shape still wins: cleanse, one optional serum, moisturizer, SPF — detail in [minimalist 3-step skincare routine](/guides/minimalist-3-step-skincare-routine).",
          "GlowGuide is shopping and routine education, not a clinic credential. Patch-test new products, stop if burning persists, and see a clinician for rashes, infections, or concerns that need prescription care. Affiliate links may earn a commission; picks follow [how we pick](/how-we-pick).",
        ],
      },
      {
        heading: "Inkey vs The Ordinary for beginners",
        paragraphs: [
          "Both brands sell accessible single-ingredient stories. The Ordinary often leans watery or anhydrous textures with a clinical dropper aesthetic; Inkey formulas can feel creamier, gel-cream, or differently finished even when the ingredient name matches. “Niacinamide” on two cartons is not a promise of identical feel, scent, or pill under makeup.",
          "Choose Inkey when you like clearer retail labeling, Dermstore or drugstore discovery, and a texture you have already sampled or can return easily. Choose Ordinary when you already know you prefer thin water serums and Amazon-first shopping for those SKUs. Mixing one Inkey serum with an Ordinary cream (or the reverse) is normal — brand purity is not a skin requirement.",
          "Neither brand replaces sunscreen, and neither brand’s beginner page is an acne or melasma treatment plan. If breakouts lead, jump to concern guides after basics are steady. If you only want a first niacinamide comparison across the category, see [best niacinamide serum for beginners](/guides/best-niacinamide-serum-for-beginners) and [is The Ordinary Niacinamide worth it](/guides/is-the-ordinary-niacinamide-worth-it).",
        ],
      },
      {
        heading: "Comparison: four Inkey beginner options",
        paragraphs: [
          "Use the table to pick one primary leave-on first. Retinol eye cream is last on purpose. Price bands move with retailer sales — check the live listing the day you buy.",
        ],
        table: {
          caption:
            "The Inkey List beginner-friendly options. Strengths are as labeled on packaging; textures and fit are shopping guidance.",
          headers: [
            "Product",
            "Key ingredient + strength",
            "Texture",
            "Best for",
            "Watch-outs",
            "Price band",
          ],
          rows: [
            [
              "10% Niacinamide Serum",
              "Niacinamide 10%",
              "Lightweight serum",
              "First leave-on for oil and texture goals",
              "Can flush some faces — start every other day if reactive",
              "$",
            ],
            [
              "Hyaluronic Acid Serum",
              "Hyaluronic acid (multi-weight formulas vary by carton)",
              "Hydrating serum",
              "Damp-skin water step under cream",
              "Needs a moisturizer seal; alone can feel tight in dry air",
              "$",
            ],
            [
              "15% Vitamin C + EGF Serum",
              "Vitamin C 15% with EGF (as labeled)",
              "Serum (finish varies)",
              "Morning brightening after SPF habits exist",
              "Patch test; not a day-one cart with retinol",
              "$",
            ],
            [
              "Retinol Eye Cream",
              "Retinol (eye-area formula)",
              "Eye cream",
              "Optional later add for eye-area retinoid pacing",
              "Tiny amount; a few nights/week; keep away from lash line if it stings",
              "$",
            ],
          ],
        },
      },
      {
        heading: "How each product earns a place",
        paragraphs: [
          `${shopLine("The Inkey List 10% Niacinamide Serum", INKEY_NIAC)} is a common first leave-on when oil or uneven texture is the worry. Start every other day if you flush easily, and buffer with moisturizer if needed. Category context: [best niacinamide serum for beginners](/guides/best-niacinamide-serum-for-beginners).`,
          `The Inkey List Hyaluronic Acid Serum ([Dermstore search](${INKEY_HA})) belongs on damp skin, then a cream seal. In dry climates, hyaluronic acid without moisturizer can leave cheeks feeling tighter — that is a sealing problem, not a reason to fear the ingredient forever. Pair with ${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)} or ${shopLine("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)}.`,
          `The Inkey List 15% Vitamin C + EGF Serum ([Dermstore search](${INKEY_VITC})) is a morning option once you already wear SPF most days. Patch test, then a few mornings a week before daily use. Beginner vitamin C shopping beyond Inkey: [best vitamin C serum for beginners](/guides/best-vitamin-c-serum-for-beginners). Vitamin C without sunscreen is a weak investment.`,
          `The Inkey List Retinol Eye Cream ([Dermstore search](${INKEY_RET})) waits until face basics are boring. Use a grain-of-rice amount a few nights a week, moisturize around the orbital bone, and stop if persistent sting or peeling shows up. Eye-area retinol is still a retinoid — treat it with the same respect as a face retinol, not as a harmless eye moisturizer.`,
        ],
      },
      {
        heading: "AM / PM beginner schedule",
        paragraphs: [
          "Keep mornings and nights short. One serum at a time in the first month is enough. SPF finishes every morning whether or not vitamin C is in the stack.",
        ],
        table: {
          caption:
            "Sample Inkey beginner schedule. Add only one new leave-on per one to two weeks. Retinol eye cream stays off until basics are quiet.",
          headers: [
            "Step",
            "Morning",
            "Night (most days)",
            "Night (retinol-eye nights later)",
            "How often",
          ],
          rows: [
            [
              "1. Cleanse",
              "Gentle cleanser",
              "Gentle cleanser",
              "Gentle cleanser",
              "Daily",
            ],
            [
              "2. Serum",
              "Vitamin C (later) or hyaluronic on damp skin",
              "Niacinamide or hyaluronic (pick one first)",
              "Skip strong face acids if eye retinol is new",
              "One primary serum until tolerated",
            ],
            [
              "3. Eye (optional later)",
              "—",
              "—",
              "Retinol Eye Cream, tiny amount",
              "2–3 nights/week at first",
            ],
            [
              "4. Moisturizer",
              "NMF, CeraVe PM, or cream you tolerate",
              "Same",
              "Same; buffer if dry",
              "Daily",
            ],
            [
              "5. SPF",
              "Broad-spectrum SPF 30+",
              "—",
              "—",
              "Every morning",
            ],
          ],
        },
      },
      {
        heading: "Introduction rules that prevent a wasted shelf",
        paragraphs: [
          "Introduce one new Inkey bottle every one to two weeks. Write the open date on the carton so you are not guessing later. Patch test on the jaw before a full-face debut.",
          "Check combinations in the [ingredient checker](/tools/ingredient-checker) before vitamin C, niacinamide, and retinoids all land in the same week. Many people eventually wear vitamin C in the morning and niacinamide at night — that still works better after each product is tolerated alone.",
          "If you sting, flush hard, or peel, strip back to cleanser, moisturizer, and SPF until calm. Then restart the last new product at a lower frequency instead of rotating through three replacements out of frustration.",
          "Stock note: some Inkey formulas are easier to find via Dermstore search than a single Amazon ASIN. Use the Dermstore links on this page when the bottle you want is out of stock elsewhere, and still read the carton you receive — formulas can update.",
        ],
      },
      {
        heading: "Moisturizer, SPF, and common mistakes",
        paragraphs: [
          `Seal serums with a plain cream. ${shopLine("The Ordinary Natural Moisturizing Factors + HA", TO_NMF)} and ${shopLine("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)} are frequent, fragrance-aware partners already used across GlowGuide. Match sunscreen finish with the [sunscreen finder](/tools/sunscreen-finder) — ${shopLine("EltaMD UV Clear Broad-Spectrum SPF 46", ELTAMD)} is one option many oily or combination beginners finish.`,
          "Common mistakes: buying four Inkey serums because the ingredients sound smart; using hyaluronic acid without a cream in dry air; adding retinol eye cream in the same week as a new vitamin C; treating Inkey and Ordinary as interchangeable textures; skipping SPF on “indoor” days.",
          "Take the [quiz](/quiz) if you want a full matched routine beyond an ingredient-first starter shelf. When a specific concern takes over — acne, dryness, dark marks — jump to the matching concern guide rather than stacking every Inkey active at once.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "Balanced starter path",
        blurb: "Fits an ingredient-first beginner shelf.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "best-niacinamide-serum-for-beginners",
        label: "Best niacinamide serum for beginners",
      },
      {
        slug: "best-vitamin-c-serum-for-beginners",
        label: "Best vitamin C serum for beginners",
      },
      {
        slug: "is-the-ordinary-niacinamide-worth-it",
        label: "Is The Ordinary Niacinamide worth it?",
      },
      {
        slug: "minimalist-3-step-skincare-routine",
        label: "Minimalist 3-step skincare routine",
      },
      {
        slug: "best-paulas-choice-products-for-beginners",
        label: "Best Paula's Choice products for beginners",
      },
    ],
    faqs: [
      {
        question: "Is Inkey better than The Ordinary for beginners?",
        answer:
          "Neither wins for everyone. Both can work as ingredient-first starter brands. Choose based on texture preference, where you can buy and return easily, and what you will actually finish — not brand loyalty. Inkey and Ordinary formulas with the same hero ingredient can still feel different on the face, so sample or patch-test rather than assuming a perfect swap.",
      },
      {
        question: "Can I use Inkey vitamin C and niacinamide together?",
        answer:
          "Many people do once each is tolerated alone. If you flush easily, use vitamin C in the morning and niacinamide at night until you know your tolerance. Do not debut both at full daily strength in the same week as a new retinol eye cream. Stop or separate them if stinging lasts.",
      },
      {
        question: "What Inkey product should a beginner buy first?",
        answer:
          "Match the first bottle to one goal: 10% Niacinamide Serum for oil and texture, Hyaluronic Acid Serum for a damp-skin hydration layer under cream, or wait on vitamin C until morning SPF is already a habit. Retinol Eye Cream is a later optional add. Cleanser, moisturizer, and SPF still matter more than owning every serum.",
      },
      {
        question: "Do I need a moisturizer with Inkey hyaluronic acid?",
        answer:
          "Yes for most beginners. Apply hyaluronic acid on damp skin, then seal with a cream such as The Ordinary NMF or CeraVe PM. In dry air, hyaluronic acid without a seal can leave skin feeling tighter. The serum is a water step, not a complete moisturizer replacement.",
      },
      {
        question: "When should beginners use Inkey Retinol Eye Cream?",
        answer:
          "After face basics (cleanse, one optional serum, moisturizer, SPF) feel uneventful for a stretch. Use a tiny amount a few nights a week, not a thick ring around the eyes every night on day one. If the area peels or stings persistently, pause and keep the orbital bone moisturized until calm returns.",
      },
    ],
  },
  {
    slug: "best-drugstore-brands-for-sensitive-skin",
    title: "Best drugstore brands for sensitive skin",
    description:
      "A practical drugstore map for sensitive skin: CeraVe, La Roche-Posay, Vanicream, and Neutrogena — what each brand is for, with product examples.",
    eyebrow: "Brand guide",
    intro: `Sensitive skin usually needs fragrance-free basics from a few reliable drugstore brands — not twelve new serums. Here is how CeraVe, La Roche-Posay, Vanicream, and Neutrogena typically fit, with links to deeper brand pages and the [quiz](/quiz).`,
    quickPicks: [
      pick("Cleanser", "Vanicream", "Gentle Facial Cleanser", "Ultra-minimal cleanse when everything stings.", VANICREAM),
      pick("Moisturizer", "CeraVe", "Moisturizing Cream", "Ceramide cream for dry sensitive patches.", CERAVE_CREAM),
      pick("Moisturizer", "La Roche-Posay", "Toleriane Double Repair", "Lighter face lotion alternative.", LRP_TOLERIANE),
      pick("Moisturizer", "Neutrogena", "Hydro Boost Water Gel", "Gel moisture when creams feel heavy.", HYDRO_BOOST),
    ],
    sections: [
      {
        heading: "Brand map",
        paragraphs: [
          `**CeraVe** — ceramides and straightforward cleansers. Start with ${shopLine("Hydrating Cleanser", CERAVE_HYDRATING)} and ${shopLine("Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)}. See [best CeraVe for dry skin](/guides/best-cerave-products-for-dry-skin).`,
          `**La Roche-Posay** — Toleriane for lighter face moisture (${shopLine("Double Repair", LRP_TOLERIANE)}) and ${shopLine("Cicaplast Balm B5", LRP_CICAPLAST)} for angry dry patches. See [best LRP for sensitive skin](/guides/best-la-roche-posay-products-for-sensitive-skin), plus shortlists for [rosacea](/guides/best-la-roche-posay-products-for-rosacea), [dry](/guides/best-la-roche-posay-products-for-dry-skin), [oily](/guides/best-la-roche-posay-products-for-oily-skin), and [acne](/guides/best-la-roche-posay-products-for-acne).`,
          `**Vanicream** — ${shopLine("Gentle Facial Cleanser", VANICREAM)} when you want almost nothing else in the bottle.`,
          `**Neutrogena** — ${shopLine("Hydro Boost Water Gel", HYDRO_BOOST)} when you need gel texture; see [is Hydro Boost worth it](/guides/is-neutrogena-hydro-boost-worth-it).`,
          `Morning SPF still matters: ${shopLine("CeraVe Hydrating Mineral SPF 30", CERAVE_MINERAL)} or ${shopLine("EltaMD UV Clear", ELTAMD)}.`,
        ],
      },
      {
        heading: "How to choose among them",
        paragraphs: [
          "Very dry and tight → CeraVe cream. Combination sensitive → Toleriane. Everything burns → Vanicream cleanse + plain cream.",
          "Compare moisturizers in [CeraVe vs La Roche-Posay](/guides/cerave-vs-la-roche-posay-moisturizer).",
          "Build order with the [routine builder](/tools/routine-builder).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "Calm sensitive path",
        blurb: "Drugstore-friendly sensitive base.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay products for sensitive skin",
      },
      {
        slug: "best-la-roche-posay-products-for-rosacea",
        label: "Best La Roche-Posay products for rosacea",
      },
      {
        slug: "best-la-roche-posay-products-for-dry-skin",
        label: "Best La Roche-Posay products for dry skin",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free routine for sensitive skin",
      },
      {
        slug: "best-gentle-cleanser-for-sensitive-skin",
        label: "Best gentle cleanser for sensitive skin",
      },
      { slug: "best-drugstore-skincare-in-canada", label: "Best drugstore skincare in Canada" },
      { slug: "best-sunscreens-you-can-buy-in-canada", label: "Best sunscreens you can buy in Canada" },
      { slug: "skincare-routine-under-25", label: "Skincare routine under $25" },
      { slug: "pregnancy-safe-skincare-routine", label: "Pregnancy-safe skincare routine" },
      { slug: "is-la-roche-posay-toleriane-worth-it", label: "Is Toleriane worth it?" },
    ],
    faqs: [
      {
        question: "Is one drugstore brand enough?",
        answer:
          "Yes. Mixing every sensitive brand at once makes it harder to spot triggers. Stick to one cleanse + one cream + SPF first.",
      },
      {
        question: "Are drugstore brands weaker than prestige?",
        answer:
          "Not by default. For sensitive basics, ceramides, glycerin, and fragrance-free formulas matter more than prestige pricing.",
      },
    ],
  },
  {
    slug: "best-supergoop-sunscreens-by-skin-type",
    title: "Best Supergoop Sunscreens by Skin Type",
    description:
      "A GlowGuide shortlist of real Supergoop face SPFs by skin type: oily and acne-prone, dry, sensitive, combination, and deeper tones that hate white cast — with verified Rakuten shop links.",
    eyebrow: "Brand guide",
    intro: `Supergoop is easiest to shop when you match finish to skin type instead of buying every viral tube. This hub maps oily and acne-prone, dry, sensitive or redness-prone, combination, and deeper skin tones that need low white cast — using live Supergoop product pages through our Rakuten affiliate helper. Narrow texture further with the [sunscreen finder](/tools/sunscreen-finder), compare Unseen vs Anthelios in our [side-by-side](/guides/supergoop-unseen-vs-la-roche-posay-anthelios), or take the [skin quiz](/quiz) for a full routine around SPF.`,
    quickPicks: [
      pick(
        "Oily / acne-prone",
        "Supergoop!",
        "Unseen Sunscreen SPF 50",
        "Clear, primer-like gel with no white cast for shiny and makeup days.",
        SUPERGOOP_UNSEEN,
      ),
      pick(
        "Dry",
        "Supergoop!",
        "Glowscreen SPF 40",
        "Dewy, hydrating tinted primer-SPF when matte gels feel chalky.",
        SUPERGOOP_GLOWSCREEN,
      ),
      pick(
        "Sensitive",
        "Supergoop!",
        "Mineral Mattescreen SPF 40",
        "Mineral matte primer-SPF when chemical filters sting.",
        SUPERGOOP_MATTE,
      ),
      pick(
        "Combination",
        "Supergoop!",
        "Unseen Sunscreen SPF 50",
        "One invisible finish that works across oily T-zone and drier cheeks for many faces.",
        SUPERGOOP_UNSEEN,
      ),
      pick(
        "Deeper tones",
        "Supergoop!",
        "Protec(tint) Daily Skin Tint SPF 50",
        "Sheer skin tint SPF with shade range when chalky mineral cast is the blocker.",
        SUPERGOOP_PROTECTINT,
      ),
    ],
    sections: [
      {
        heading: "Oily and acne-prone skin",
        paragraphs: [
          `${shopSupergoop("Supergoop Unseen Sunscreen SPF 50", SUPERGOOP_UNSEEN)}. Clear gel, primer-like slip, and no white cast — the finish oily and makeup-heavy faces usually rebuy. Patch test if silicones or chemical filters already bother you. Deep dive: [Supergoop Unseen for oily skin](/guides/supergoop-unseen-sunscreen-for-oily-skin).`,
          `${shopSupergoop("Supergoop Mineral Mattescreen SPF 40", SUPERGOOP_MATTE)}. Matte mineral primer-SPF when you want oil control and a physical-filter option instead of Unseen.`,
          "Keep moisture oil-free under SPF. See [best sunscreen for oily skin](/guides/best-sunscreen-for-oily-skin) and [best sunscreen for acne-prone skin](/guides/best-sunscreen-for-acne-prone-skin) for non-Supergoop backups.",
        ],
      },
      {
        heading: "Dry skin",
        paragraphs: [
          `${shopSupergoop("Supergoop Glowscreen SPF 40", SUPERGOOP_GLOWSCREEN)}. Dewy, hydrating tinted SPF-primer that feels less chalky than matte gels on tight cheeks. Moisturizer first, then Glowscreen.`,
          `${shopSupergoop("Supergoop PLAY Everyday Lotion SPF 50", SUPERGOOP_PLAY)}. Creamier face-and-body lotion when you want cushion without a makeup-primer finish.`,
          "If Glowscreen’s glow is too much, pair a richer cream with a lighter facial SPF from [best sunscreen for dry skin](/guides/best-sunscreen-for-dry-skin).",
        ],
      },
      {
        heading: "Sensitive and redness-prone skin",
        paragraphs: [
          `${shopSupergoop("Supergoop Mineral Mattescreen SPF 40", SUPERGOOP_MATTE)}. Start here when chemical filters sting — mineral filters sit on top of skin for many reactive faces. Introduce on the jaw first.`,
          "Unseen can feel elegant but is not the default for redness-prone skin that already reacts to chemical SPF. Prefer mineral, keep the rest of the shelf boring, and compare filters in [mineral vs chemical sunscreen for sensitive skin](/guides/mineral-vs-chemical-sunscreen-for-sensitive-skin).",
          "EltaMD UV Clear and other drugstore mineral options remain honest backups when Supergoop’s mineral finish does not agree with you.",
        ],
      },
      {
        heading: "Combination skin",
        paragraphs: [
          `${shopSupergoop("Supergoop Unseen Sunscreen SPF 50", SUPERGOOP_UNSEEN)}. One invisible layer across T-zone shine and drier cheeks beats juggling two SPFs for most combination routines.`,
          `Zone if needed: thinner Unseen on the T-zone, or swap cheeks to ${shopSupergoop("Glowscreen SPF 40", SUPERGOOP_GLOWSCREEN)} on very dry mornings.`,
          "Match moisturizer amount by zone — see [best moisturizer for combination skin](/guides/best-moisturizer-for-combination-skin) and the [combination skin routine](/guides/combination-skin-routine).",
        ],
      },
      {
        heading: "Deeper skin tones (no white cast)",
        paragraphs: [
          `${shopSupergoop("Supergoop Unseen Sunscreen SPF 50", SUPERGOOP_UNSEEN)}. Clear gel with effectively no white cast — the simplest daily path when chalky mineral SPF is why you skip.`,
          `${shopSupergoop("Supergoop Protec(tint) Daily Skin Tint SPF 50", SUPERGOOP_PROTECTINT)}. Sheer tinted SPF with a shade range when you want evening plus protection without a gray cast.`,
          `${shopSupergoop("Supergoop Glowscreen SPF 40", SUPERGOOP_GLOWSCREEN)}. Tinted glow-primer SPF; match the shade in daylight. For more tinted options outside Supergoop, see [best tinted sunscreen](/guides/best-tinted-sunscreen).`,
        ],
      },
      {
        heading: "How to choose in 30 seconds",
        paragraphs: [
          "Oily / makeup / hate cast → Unseen. Dry / want glow → Glowscreen. Chemical filters sting → Mineral Mattescreen. Need a sheer tint match → Protec(tint). Body or beach lotion feel → PLAY Everyday.",
          "Worth-it framing for the viral clear gel: [Is Supergoop Unseen worth it?](/guides/is-supergoop-unseen-sunscreen-worth-it).",
          "Replace aged SPF with help from [how long does sunscreen last](/guides/how-long-does-sunscreen-last).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Oil-aware path that still ends with a wearable face SPF.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Cream-forward mornings that need a hydrating SPF finish.",
      },
      {
        id: "combo-dullness-clinical",
        title: "Combination clinical path",
        blurb: "When oily zones and dullness share the same face.",
      },
    ],
    relatedGuides: [
      {
        slug: "supergoop-unseen-sunscreen-for-oily-skin",
        label: "Supergoop Unseen for oily skin",
      },
      {
        slug: "is-supergoop-unseen-sunscreen-worth-it",
        label: "Is Supergoop Unseen worth it?",
      },
      {
        slug: "supergoop-unseen-vs-la-roche-posay-anthelios",
        label: "Supergoop Unseen vs Anthelios",
      },
      {
        slug: "best-sunscreen-for-oily-skin",
        label: "Best sunscreen for oily skin",
      },
      {
        slug: "best-sunscreen-for-acne-prone-skin",
        label: "Best sunscreen for acne-prone skin",
      },
      {
        slug: "best-sunscreen-for-dry-skin",
        label: "Best sunscreen for dry skin",
      },
      {
        slug: "best-tinted-sunscreen",
        label: "Best tinted sunscreen",
      },
      {
        slug: "best-mineral-sunscreen-for-sensitive-skin",
        label: "Best mineral sunscreen for sensitive skin",
      },
      {
        slug: "best-sunscreen-for-dark-spots",
        label: "Best sunscreen for dark spots",
      },
    ],
    faqs: [
      {
        question: "What is the best Supergoop sunscreen for oily skin?",
        answer:
          "Unseen Sunscreen SPF 50 is the usual pick for oily and makeup days because it is a clear gel with a primer-like finish and no white cast. Choose Mineral Mattescreen if you need a mineral, matte option instead.",
      },
      {
        question: "Which Supergoop sunscreen is best for dry skin?",
        answer:
          "Glowscreen SPF 40 is the more hydrating, dewy direction. PLAY Everyday Lotion SPF 50 is creamier if you want lotion cushion rather than a glow primer.",
      },
      {
        question: "Can sensitive skin use Supergoop Unseen?",
        answer:
          "Only if chemical filters already agree with you. Redness-prone faces often do better starting with Mineral Mattescreen or another mineral SPF, then patch testing Unseen later.",
      },
      {
        question: "Which Supergoop SPF has no white cast on deeper skin tones?",
        answer:
          "Unseen is clear, so it avoids chalky cast. For sheer coverage, Protec(tint) Daily Skin Tint SPF 50 or a matched Glowscreen shade are better than untinted mineral creams.",
      },
      {
        question: "Do I need a different Supergoop for combination skin?",
        answer:
          "Most combination faces can use Unseen as one all-over SPF. Zone with Glowscreen on dry cheeks only if the T-zone stays comfortable with Unseen alone.",
      },
    ],
  },
];
