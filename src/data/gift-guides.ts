import type { Guide } from "@/data/guides";
import {
  amazonCaUrl,
  amazonUrl,
  awinGlowRecipeUrl,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
  misshaLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_NIACINAMIDE_CA = amazonCaUrl("B01MDTVZTZ");
const TO_AZELAIC = amazonUrl("B06WD5J8KY");
const TO_SQUALANE = amazonUrl("B07PSKR85S");
const TO_NMF = amazonUrl("B07N74F8NP");
const TO_BHA = amazonUrl("B09NGJ1PRP");
const CERAVE_PM = amazonUrl("B00365DABC");
const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_FOAMING = amazonUrl("B00NQ3463K");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const HYDRO_BOOST = amazonUrl("B00NR1YQHM");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const CETAPHIL = amazonUrl("B0014CQ90I");
const ELTAMD = amazonUrl("B002MSN3QQ");
const ELTAMD_PHYSICAL = amazonUrl("B00C8FVZZY");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const LRP_MINERAL = amazonUrl("B007U54P36");
const LRP_EFFACLAR = amazonUrl("B002P3L99G");
const PANOXYL = amazonUrl("B081KL2QYJ");
const CENTELLA = amazonUrl("B09B7DZVHS");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const PC_BHA_AMZ = amazonUrl("B00949CTQQ");
const PC_CLEAR_CLEANSER = amazonUrl("B06ZYNQZKF");
const PC_CLEAR_MOIST = cjPaulasChoiceUrl("/clear-oil-free-moisturizer/380.html");
const PC_CLEAR_MOIST_AMZ = amazonUrl("B07HZWXGJ7");
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const UNSEEN_AMZ = amazonUrl("B0DPNL864S");
const DEW = awinGlowRecipeUrl("/products/watermelon-glow-niacinamide-dew-drops");
const MISSHA_FOAM = misshaLink(
  "https://www.misshaus.com/products/super-aqua-ultra-hyalron-cleansing-foam",
);
const MISSHA_ESSENCE = misshaLink(
  "https://www.misshaus.com/products/time-revolution-the-first-essence-5x",
);
const MISSHA_SPF = misshaLink(
  "https://www.misshaus.com/products/missha-official-glow-weightless-priming-sunscreen-spf50-50ml-otc-blurring-primer-sunscreen-pore-smoothing-lightweight-for-oily-skin",
);
const MISSHA_SPF_AMZ = amazonUrl("B0GZSP8VR3");
const ELTAMD_DERM = dermstoreSearchLink("EltaMD UV Clear SPF 46");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_ARBUTIN = amazonUrl("B06XCZFCFZ");
const OBAGI_C15 = amazonUrl("B00F6XZVHS");
const OBAGI_C15_DERM = dermstoreSearchLink("Obagi Professional-C Serum 15%");
const OBAGI_RETINOL = amazonUrl("B00IBDCYWK");
const OBAGI_RETINOL_DERM = dermstoreSearchLink("Obagi Retinol 1.0");
const OBAGI_HYDRATE = amazonUrl("B00GR835AG");
const OBAGI_HYDRATE_DERM = dermstoreSearchLink(
  "Obagi Hydrate Luxe Moisture-Rich Cream",
);
const OBAGI_SPF = amazonUrl("B017T7B08M");
const OBAGI_SPF_DERM = dermstoreSearchLink("Obagi Sun Shield Mineral SPF 50");
const OBAGI_CLEANSER = amazonUrl("B00F6XZNLM");
const OBAGI_CLEANSER_DERM = dermstoreSearchLink("Obagi Gentle Cleanser");
const PROTINI = amazonUrl("B07934S6WK");
const PROTINI_DERM = dermstoreSearchLink("Drunk Elephant Protini Polypeptide Cream");
const FRESH_SOY = amazonUrl("B00AU9EBTC");
const FRESH_SOY_DERM = dermstoreSearchLink("Fresh Soy Makeup Removing Face Wash");

const DISCLOSURE =
  "Affiliate disclosure: product links on this page may earn us a commission through Amazon Associates (tag glowguidelove-20 / CA glowguidelo0a-20), Paula's Choice (CJ), Glow Recipe or MISSHA (Awin), and Supergoop or Dermstore (Rakuten). The price you pay stays the same. Holiday prices move — treat ranges as approximate.";

/** Holiday / gift-focused guides appended into the main guides catalog. */
export const giftGuides: Guide[] = [
  {
    slug: "best-skincare-gifts-under-25",
    title: "Best skincare gifts under $25",
    description:
      "Thoughtful drugstore and cult-favorite skincare gifts around twenty-five dollars or less — cleansers, serums, and creams that still feel intentional.",
    eyebrow: "Gift guide",
    intro:
      "A good under-$25 skincare gift is useful, easy to try, and hard to mess up. Think fragrance-light staples and small actives people actually finish — not novelty sets that sit unopened. Prices below are approximate ranges; holiday sales move. Take the quiz if you want a full routine match instead of one bottle.",
    sections: [
      {
        heading: "How to pick a gift under $25",
        paragraphs: [
          "Choose something the person can use alone: a cleanser, a simple moisturizer, or one beginner-friendly serum. Avoid stacking three strong actives in one stocking.",
          "Fragrance-free or lightly scented is safer for surprise gifts. Patch-test notes still apply — include a short card that says start slow.",
          "If you know their skin leans dry, gift a cream. If it leans oily, gift a gel moisturizer or niacinamide. When you are unsure, a gentle cleanser is the safest bet.",
        ],
      },
      {
        heading: "Gift picks under about $25",
        paragraphs: [
          `The Ordinary Niacinamide 10% + Zinc 1% — usually around $6–10 ([shop on Amazon](${TO_NIACINAMIDE}); [Amazon.ca](${TO_NIACINAMIDE_CA})). Why it works as a gift: small, recognizable, and useful for oily or pore-prone skin. Suits beginners who want one serum without a long routine.`,
          `The Ordinary Azelaic Acid Suspension 10% — usually around $8–12 ([shop on Amazon](${TO_AZELAIC})). Why it is a good gift: a leave-on that targets the look of texture and uneven tone without a huge bottle. Suits people who already tolerate acids lightly.`,
          `The Ordinary Squalane Cleanser — usually around $10–15 ([shop on Amazon](${TO_SQUALANE})). Why gift it: a gentle melt-away cleanse that feels nicer than a random foaming tube. Suits dry or makeup days.`,
          `The Ordinary Natural Moisturizing Factors + HA — usually around $10–15 ([shop on Amazon](${TO_NMF})). Why gift it: a no-drama daily cream that pairs with almost any routine. Suits minimalists and first apartments.`,
          `CeraVe PM Facial Moisturizing Lotion — usually around $15–20 ([shop on Amazon](${CERAVE_PM})). Why gift it: ceramides and niacinamide in a light lotion people refill. Suits combination or oily skin that still needs moisture.`,
          `CeraVe Hydrating Facial Cleanser — usually around $12–18 ([shop on Amazon](${CERAVE_HYDRATING})). Why gift it: the classic non-stripping wash. Suits dry, normal, or sensitive-leaning skin.`,
          `Neutrogena Hydro Boost Water Gel — usually under $25 at drugstores ([shop on Amazon](${HYDRO_BOOST})). Why gift it: a gel moisturizer that feels like a treat without prestige pricing. Suits oily or combination skin.`,
          `MISSHA Super Aqua Ultra Hyalron Cleansing Foam — usually around $12–18 ([shop on MISSHA](${MISSHA_FOAM})). Why gift it: a soft K-beauty cleanse with a gift-y texture story. Suits people who like a light foam without a harsh squeak.`,
        ],
      },
      {
        heading: "Wrapping tip",
        paragraphs: [
          "Pair one product with a printed GlowGuide tip card: patch-test, then sunscreen every morning. That makes a $15 bottle feel like a plan, not a random extra.",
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
        blurb: "A short budget routine when the gift is only the first step.",
      },
    ],
    relatedGuides: [
      {
        slug: "skincare-stocking-stuffers-under-15",
        label: "Skincare stocking stuffers under $15",
      },
      {
        slug: "best-skincare-gifts-under-50",
        label: "Best skincare gifts under $50",
      },
      {
        slug: "after-christmas-skincare-sales-2026",
        label: "After-Christmas skincare sales 2026 (US)",
      },
      {
        slug: "boxing-day-skincare-sales-2026",
        label: "Boxing Day skincare sales 2026 (Canada)",
      },
      {
        slug: "skincare-gift-ideas-for-sensitive-skin",
        label: "Skincare gift ideas for sensitive skin",
      },
      {
        slug: "skincare-gifts-for-him",
        label: "Skincare gifts for him",
      },
      {
        slug: "drugstore-skincare-routine",
        label: "A skincare routine under $50",
      },
      { slug: "skincare-routine-under-25", label: "Skincare routine under $25" },
      { slug: "is-laneige-lip-sleeping-mask-worth-it", label: "Is Laneige lip sleeping mask worth it?" },
      { slug: "is-the-ordinary-niacinamide-worth-it", label: "Is The Ordinary niacinamide worth it?" },
      { slug: "teen-skincare-routine", label: "Teen skincare routine" },
    ],
    faqs: [
      {
        question: "Is under $25 too cheap for a skincare gift?",
        answer:
          "No. Many daily cleansers and moisturizers people repurchase sit in this range. Thoughtfulness beats a dusty prestige sample.",
      },
      {
        question: "What if I do not know their skin type?",
        answer:
          "Gift a gentle cleanser or a simple moisturizer. Skip strong acids and retinoids unless you know they already use them.",
      },
      {
        question: "Can I gift an active serum?",
        answer:
          "Yes if it is beginner-friendly and you include a start-slow note. Niacinamide is usually safer than a strong exfoliant as a surprise.",
      },
      {
        question: "Are these exact prices?",
        answer:
          "No. They are approximate ranges. Check the retailer at checkout — holiday pricing moves.",
      },
    ],
  },
  {
    slug: "best-skincare-gifts-under-50",
    title: "Best skincare gifts under $50",
    description:
      "Mid-range skincare gifts that feel elevated without luxury pricing — SPF, BHA, gel creams, and cult sunscreens around fifty dollars or less.",
    eyebrow: "Gift guide",
    intro:
      "The under-$50 band is where gifts start to feel special: a facial SPF someone would not buy themselves, a leave-on BHA, or a dewy serum with a nicer bottle story. Ranges below are approximate. For tighter budgets, see [best skincare gifts under $25](/guides/best-skincare-gifts-under-25).",
    sections: [
      {
        heading: "How to pick a gift under $50",
        paragraphs: [
          "Aim for one hero they will open daily: sunscreen, a leave-on treatment, or a moisturizer with a clear job.",
          "Match texture to lifestyle. Oily makeup wearers often love a clear SPF. Dry skin usually wants a cream, not a watery serum alone.",
          "If they are sensitive, stay fragrance-aware and prefer mineral or calm clinical formulas — see the [sensitive-skin gift guide](/guides/skincare-gift-ideas-for-sensitive-skin).",
        ],
      },
      {
        heading: "Gift picks under about $50",
        paragraphs: [
          `Paula's Choice 2% BHA Liquid Exfoliant — usually around $30–40 ([shop Paula's Choice](${PC_BHA}); [also on Amazon](${PC_BHA_AMZ})). Why gift it: the cult leave-on pore smoother people ask for by name. Suits clogged, uneven texture when they already tolerate acids.`,
          `Paula's Choice CLEAR Oil-Free Moisturizer — usually around $35–45 ([shop Paula's Choice](${PC_CLEAR_MOIST}); [also on Amazon](${PC_CLEAR_MOIST_AMZ})). Why gift it: moisture without a heavy cream feel. Suits acne-aware or combination skin.`,
          `EltaMD UV Clear Broad-Spectrum SPF 46 — usually around $35–45 ([shop on Amazon](${ELTAMD}); [search Dermstore](${ELTAMD_DERM})). Why gift it: a facial SPF many people upgrade to and then refill. Suits oily, acne-prone, or redness-prone faces.`,
          `Supergoop Unseen Sunscreen SPF 50 — usually around $35–45 ([shop on Supergoop](${UNSEEN}); [also on Amazon](${UNSEEN_AMZ})). Why gift it: the clear primer-SPF finish that feels giftable. Suits oily or makeup days.`,
          `Glow Recipe Watermelon Glow Niacinamide Dew Drops — usually around $35–45 ([shop on Glow Recipe](${DEW})). Why gift it: a dewy, fun texture with a recognizable bottle. Suits glow seekers who tolerate light fragrance after a patch test.`,
          `MISSHA Time Revolution The First Essence 5X — usually around $30–40 ([shop on MISSHA](${MISSHA_ESSENCE})). Why gift it: a watery K-beauty step that feels like a ritual. Suits routine builders who want hydration before serums.`,
          `MISSHA Glow Weightless Priming Sunscreen SPF50+ — usually around $25–35 ([shop on MISSHA](${MISSHA_SPF}); [also on Amazon](${MISSHA_SPF_AMZ})). Why gift it: soft-blur SPF that doubles as makeup prep. Suits combination or oily skin.`,
          `La Roche-Posay Toleriane Double Repair Face Moisturizer — usually around $20–30 ([shop on Amazon](${LRP_TOLERIANE})). Why gift it: a clinical barrier lotion with ceramides and niacinamide. Suits sensitive or depleted skin.`,
          `CeraVe Moisturizing Cream — usually around $15–25 for common sizes ([shop on Amazon](${CERAVE_CREAM})). Why gift it: the tub people keep buying for face and body dryness. Suits dry or winter skin.`,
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
        blurb: "When the gift is a BHA or oil-free moisturizer for acne-prone skin.",
      },
      {
        id: "combo-dullness-clinical",
        title: "The Radiance Booster",
        blurb: "When you are gifting glow-leaning SPF or essence steps.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-skincare-gifts-under-25",
        label: "Best skincare gifts under $25",
      },
      {
        slug: "luxury-skincare-gifts",
        label: "Luxury skincare gifts",
      },
      {
        slug: "skincare-gifts-for-acne-prone-skin",
        label: "Skincare gifts for acne-prone skin",
      },
      {
        slug: "skincare-stocking-stuffers-under-15",
        label: "Skincare stocking stuffers under $15",
      },
      {
        slug: "supergoop-unseen-sunscreen-for-oily-skin",
        label: "Supergoop Unseen for oily skin",
      },
      { slug: "skincare-routine-under-50", label: "Skincare routine under $50" },
      { slug: "is-tatcha-dewy-skin-cream-worth-it", label: "Is Tatcha Dewy Skin Cream worth it?" },
      { slug: "is-drunk-elephant-protini-worth-it", label: "Is Drunk Elephant Protini worth it?" },
      { slug: "skincare-routine-for-men", label: "Skincare routine for men" },
    ],
    faqs: [
      {
        question: "Is sunscreen a good gift?",
        answer:
          "Yes — especially a facial SPF people hesitate to buy for themselves. Include a note about morning use after moisturizer.",
      },
      {
        question: "Should I gift Paula's Choice BHA to a beginner?",
        answer:
          "Only if they already use leave-on exfoliants or you include clear start-slow instructions. Otherwise gift a moisturizer or SPF.",
      },
      {
        question: "What if the product is slightly over $50 at checkout?",
        answer:
          "Ranges move with sales and sizes. Treat fifty dollars as a shopping band, not a hard guarantee.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Take the quiz for a matched routine, and see a clinician for prescription needs.",
      },
    ],
  },
  {
    slug: "skincare-gift-ideas-for-sensitive-skin",
    title: "Skincare gift ideas for sensitive skin",
    description:
      "Gentle, fragrance-aware skincare gifts for reactive skin: cleansers, barrier creams, and mineral-friendly SPF options with calm formulas.",
    eyebrow: "Gift guide",
    intro:
      "Sensitive-skin gifts fail when they smell strong or scrub hard. The better move is boring-on-purpose: short ingredient lists, barrier support, and SPF that does not sting. Approximate price ranges only. Pair with the [sensitive skin routine](/guides/sensitive-skin-routine) if you want a full plan.",
    sections: [
      {
        heading: "How to pick for sensitive skin",
        paragraphs: [
          "Prefer fragrance-free or very low fragrance. Essential-oil “natural” sets are a common holiday misfire.",
          "Skip strong peels, high-percentage acids, and retinoids unless you know their exact routine.",
          "Look for ceramides, plain cleansers, and mineral or gentle facial SPF. Patch-test still matters — say so on the card.",
        ],
      },
      {
        heading: "Calm gift picks",
        paragraphs: [
          `Vanicream Gentle Facial Cleanser — usually around $8–15 ([shop on Amazon](${VANICREAM})). Why gift it: near-empty of common irritants and easy to tolerate. Suits very reactive or freshly stripped skin.`,
          `Cetaphil Gentle Skin Cleanser — usually around $10–18 ([shop on Amazon](${CETAPHIL})). Why gift it: a classic non-foaming wash people already trust. Suits dry or sensitive beginners.`,
          `CeraVe Hydrating Facial Cleanser — usually around $12–18 ([shop on Amazon](${CERAVE_HYDRATING})). Why gift it: ceramides without a harsh foam. Suits dry-to-normal sensitive skin.`,
          `CeraVe Moisturizing Cream — usually around $15–25 ([shop on Amazon](${CERAVE_CREAM})). Why gift it: a rich barrier cream for tight, winter, or over-exfoliated faces. Suits dry sensitive skin.`,
          `CeraVe PM Facial Moisturizing Lotion — usually around $15–20 ([shop on Amazon](${CERAVE_PM})). Why gift it: lighter lotion texture with ceramides and niacinamide. Suits sensitive combination skin.`,
          `CeraVe Hydrating Mineral Sunscreen SPF 30 — drugstore pricing usually under $30 ([shop on Amazon](${CERAVE_MINERAL})). Why gift it: a mineral option with barrier ingredients. Suits sun-shy sensitive skin that prefers zinc.`,
          `EltaMD UV Clear Broad-Spectrum SPF 46 — usually around $35–45 ([shop on Amazon](${ELTAMD}); [search Dermstore](${ELTAMD_DERM})). Why gift it: a facial SPF many redness-prone people already use. Suits sensitive or acne-adjacent skin.`,
          `EltaMD UV Physical Broad-Spectrum SPF 41 — usually around $40–50 ([shop on Amazon](${ELTAMD_PHYSICAL})). Why gift it: a mineral-forward facial SPF option. Suits those who prefer physical filters.`,
          `La Roche-Posay Toleriane Double Repair — usually around $20–30 ([shop on Amazon](${LRP_TOLERIANE})). Why gift it: clinical barrier lotion with a calm reputation. Suits depleted or reactive skin.`,
          `La Roche-Posay Anthelios Mineral SPF 50 — usually around $30–40 ([shop on Amazon](${LRP_MINERAL})). Why gift it: mineral SPF with a tinted option story for white-cast worries. Suits sensitive outdoor days.`,
          `The Ordinary Squalane Cleanser — usually around $10–15 ([shop on Amazon](${TO_SQUALANE})). Why gift it: a soft oil-to-milk cleanse without perfume drama. Suits dry sensitive makeup removers.`,
          `SKIN1004 Madagascar Centella Ampoule — usually budget-friendly on Amazon ([shop on Amazon](${CENTELLA})). Why gift it: a soothing centella serum many calm-skin shoppers like. Suits redness-prone routines after a patch test.`,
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
        blurb: "A gentle routine shape when sensitivity is the main gift constraint.",
      },
    ],
    relatedGuides: [
      {
        slug: "skincare-stocking-stuffers-under-15",
        label: "Skincare stocking stuffers under $15",
      },
      {
        slug: "skincare-gifts-for-him",
        label: "Skincare gifts for him",
      },
      {
        slug: "sensitive-skin-routine",
        label: "A skincare routine for skin that reacts easily",
      },
      {
        slug: "best-gentle-cleanser-for-sensitive-skin",
        label: "Best gentle cleanser for sensitive skin",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free skincare routine for sensitive skin",
      },
    ],
    faqs: [
      {
        question: "Can I gift essential-oil sets for sensitive skin?",
        answer:
          "Usually skip them. Fragrance and essential oils are common triggers. Stick to fragrance-free basics.",
      },
      {
        question: "Is mineral sunscreen always better for sensitive skin?",
        answer:
          "Not always, but many reactive faces prefer zinc formulas. Texture and tint still matter — patch-test if possible.",
      },
      {
        question: "What card note should I include?",
        answer:
          "Patch-test new products, introduce one at a time, and keep sunscreen every morning.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent rashes, burning, or swelling need a clinician.",
      },
    ],
  },
  {
    slug: "skincare-gifts-for-acne-prone-skin",
    title: "Skincare gifts for acne-prone skin",
    description:
      "Oil-aware cleansers, BHA, niacinamide, and lightweight SPF gifts for acne-prone skin — without heavy cream sets that clog the plot.",
    eyebrow: "Gift guide",
    intro:
      "Acne-prone gifts should respect pores: oil-free moisture, a sensible leave-on exfoliant, and SPF that does not feel like frosting. Approximate ranges only. For routine context, see the [acne skincare routine](/guides/acne-skincare-routine).",
    sections: [
      {
        heading: "How to pick for acne-prone skin",
        paragraphs: [
          "Avoid heavy balm kits and pore-clogging “glow oils” unless you know their formula preferences.",
          "A leave-on BHA or niacinamide is more useful than a random scrub. Scrubs often irritate without clearing pores.",
          "Always gift with a start-slow note for acids, and never gift prescription-strength anything.",
        ],
      },
      {
        heading: "Acne-aware gift picks",
        paragraphs: [
          `Paula's Choice 2% BHA Liquid Exfoliant — usually around $30–40 ([shop Paula's Choice](${PC_BHA}); [also on Amazon](${PC_BHA_AMZ})). Why gift it: the leave-on people repurchase for clogged pores. Suits textured, blackhead-prone skin that already knows acids.`,
          `Paula's Choice CLEAR Pore Normalizing Cleanser — usually around $25–35 ([shop on Amazon](${PC_CLEAR_CLEANSER})). Why gift it: a wash that fits an acne-aware shelf. Suits oily, congested skin.`,
          `Paula's Choice CLEAR Oil-Free Moisturizer — usually around $35–45 ([shop Paula's Choice](${PC_CLEAR_MOIST}); [also on Amazon](${PC_CLEAR_MOIST_AMZ})). Why gift it: moisture without a greasy finish. Suits breakout-prone combination skin.`,
          `The Ordinary Niacinamide 10% + Zinc 1% — usually around $6–10 ([shop on Amazon](${TO_NIACINAMIDE}); [Amazon.ca](${TO_NIACINAMIDE_CA})). Why gift it: oil-control serum energy on a stocking budget. Suits shiny, pore-focused skin.`,
          `The Ordinary Salicylic Acid 2% Anhydrous Solution — usually around $8–12 ([shop on Amazon](${TO_BHA})). Why gift it: a budget BHA-style leave-on for beginners who want to try the ingredient. Suits mild congestion — start slow.`,
          `CeraVe Foaming Facial Cleanser — usually around $12–18 ([shop on Amazon](${CERAVE_FOAMING})). Why gift it: a reliable oil-control cleanse with ceramides. Suits oily acne-prone mornings and nights.`,
          `CeraVe PM Facial Moisturizing Lotion — usually around $15–20 ([shop on Amazon](${CERAVE_PM})). Why gift it: light moisture so they do not skip cream after treatments. Suits oily skin that still gets dehydrated.`,
          `Neutrogena Hydro Boost Water Gel — usually under $25 ([shop on Amazon](${HYDRO_BOOST})). Why gift it: a gel cream that does not feel like a pore blanket. Suits humid climates and oily types.`,
          `EltaMD UV Clear Broad-Spectrum SPF 46 — usually around $35–45 ([shop on Amazon](${ELTAMD}); [search Dermstore](${ELTAMD_DERM})). Why gift it: oil-aware facial SPF with niacinamide. Suits acne-prone daytime routines.`,
          `Supergoop Unseen Sunscreen SPF 50 — usually around $35–45 ([shop on Supergoop](${UNSEEN}); [also on Amazon](${UNSEEN_AMZ})). Why gift it: clear SPF that plays well under makeup. Suits oily, primer-SPF fans.`,
          `La Roche-Posay Effaclar Purifying Foaming Gel — usually around $15–25 ([shop on Amazon](${LRP_EFFACLAR})). Why gift it: a gel cleanser aimed at oily, blemish-prone skin. Suits foam fans who want a clinical brand.`,
          `PanOxyl Acne Foaming Wash (benzoyl peroxide) — drugstore pricing often under $15 ([shop on Amazon](${PANOXYL})). Why gift it: a targeted wash for stubborn breakouts when they already use BP carefully. Suits body or face wash habits — remind them about bleaching fabrics and dryness.`,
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
        blurb: "A matched acne-aware routine when one gift is not enough.",
      },
      {
        id: "oily-acne-clean-budget",
        title: "The Gentle Clarifier",
        blurb: "A gentler acne-leaning path for reactive breakout-prone skin.",
      },
    ],
    relatedGuides: [
      {
        slug: "skincare-gifts-for-him",
        label: "Skincare gifts for him",
      },
      {
        slug: "skincare-stocking-stuffers-under-15",
        label: "Skincare stocking stuffers under $15",
      },
      {
        slug: "acne-skincare-routine",
        label: "A simple skincare routine for acne-prone skin",
      },
      {
        slug: "best-bha-exfoliant-for-beginners",
        label: "Best BHA exfoliant for beginners",
      },
      {
        slug: "best-moisturizer-for-acne-prone-skin",
        label: "Best moisturizer for acne-prone skin",
      },
    ],
    faqs: [
      {
        question: "Should I gift benzoyl peroxide?",
        answer:
          "Only if you know they already tolerate it. It can bleach towels and dry skin. A BHA or oil-free moisturizer is usually a safer surprise.",
      },
      {
        question: "Can acne-prone skin use Hydro Boost?",
        answer:
          "Many oily faces like the gel texture. Individual formulas still vary — patch-test if they are very reactive.",
      },
      {
        question: "Is Unseen sunscreen non-comedogenic?",
        answer:
          "Labels and experiences vary. It is popular for oily makeup days; watch for congestion and switch if pores protest.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Cystic, scarring, or sudden severe acne needs a clinician — not a stocking stuffer.",
      },
    ],
  },
  {
    slug: "skincare-stocking-stuffers-under-15",
    title: "Skincare stocking stuffers under $15",
    description:
      "Tiny skincare gifts that still feel useful — drugstore cleansers, The Ordinary serums, and barrier basics that usually land under fifteen dollars.",
    eyebrow: "Gift guide",
    intro:
      "Stocking stuffers should be small, finishable, and hard to mess up. Skip novelty face masks that smell like candy. Reach for fragrance-light serums and cleansers people actually repurchase. Treat “under $15” as a shopping band — holiday pricing moves. For a fuller list under twenty-five, see [best skincare gifts under $25](/guides/best-skincare-gifts-under-25). Paste any mystery formula into the [pore-clogging checker](/tools/pore-clogging-checker) before you wrap it.",
    sections: [
      {
        heading: "What makes a good stocking stuffer",
        paragraphs: [
          "Pick one bottle that slots into a routine they already have — a serum, a wash, or a light cream — not a ten-step kit.",
          "Avoid strong acids and retinoids unless you know their tolerance. Stick to niacinamide, hyaluronic acid, or gentle cleansers for surprises.",
          "Include a sticky note: start slow, patch-test, and keep sunscreen in the morning.",
        ],
      },
      {
        heading: "Under-$15 stocking picks",
        paragraphs: [
          `The Ordinary Niacinamide 10% + Zinc 1% — usually around $6–10 ([shop on Amazon](${TO_NIACINAMIDE}); [Amazon.ca](${TO_NIACINAMIDE_CA})). Why gift it: a cult oil-control serum that fits most stockings. Suits shiny, pore-focused skin.`,
          `The Ordinary Hyaluronic Acid 2% + B5 — usually around $8–12 ([shop on Amazon](${TO_HA})). Why gift it: a damp-skin hydrator that layers under cream. Suits dry or dehydrated faces.`,
          `The Ordinary Natural Moisturizing Factors + HA — usually around $8–12 ([shop on Amazon](${TO_NMF})). Why gift it: a no-fuss daily cream in a tiny footprint. Suits beginners who need moisture, not drama.`,
          `The Ordinary 100% Plant-Derived Squalane — usually around $8–12 ([shop on Amazon](${TO_SQUALANE})). Why gift it: a simple oil seal for dry cheeks. Suits people who already moisturize and want a last step.`,
          `The Ordinary Azelaic Acid Suspension 10% — usually around $10–15 ([shop on Amazon](${TO_AZELAIC})). Why gift it: a beginner-friendly brightening texture for uneven tone. Suits mild redness or dullness — start slow.`,
          `The Ordinary Alpha Arbutin 2% + HA — usually around $8–12 ([shop on Amazon](${TO_ARBUTIN})). Why gift it: a watery dark-spot serum without a big brand markup. Suits tone-focused beginners.`,
          `The Ordinary Salicylic Acid 2% Anhydrous Solution — usually around $8–12 ([shop on Amazon](${TO_BHA})). Why gift it: a budget leave-on for clogged pores. Suits mild congestion — remind them to start a few nights a week.`,
          `Vanicream Gentle Facial Cleanser — drugstore pricing often under $15 ([shop on Amazon](${VANICREAM})). Why gift it: a fragrance-free wash reactive skin already trusts. Suits sensitive or eczema-adjacent faces.`,
          `PanOxyl Acne Foaming Wash — drugstore pricing often under $15 ([shop on Amazon](${PANOXYL})). Why gift it: a targeted benzoyl peroxide wash when they already use BP carefully. Suits body or face habits — note bleaching fabrics.`,
          `CeraVe Foaming Facial Cleanser — often around the under-$15 band on sale ([shop on Amazon](${CERAVE_FOAMING})). Why gift it: a reliable oil-control cleanse with ceramides. Suits oily mornings — check live price at checkout.`,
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
        blurb: "A short budget routine when the stocking gift is only step one.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-skincare-gifts-under-25",
        label: "Best skincare gifts under $25",
      },
      {
        slug: "best-skincare-gifts-under-50",
        label: "Best skincare gifts under $50",
      },
      {
        slug: "skincare-gifts-for-him",
        label: "Skincare gifts for him",
      },
      {
        slug: "drugstore-skincare-routine",
        label: "A skincare routine under $50",
      },
      {
        slug: "best-niacinamide-serum-for-beginners",
        label: "Best niacinamide serum for beginners",
      },
    ],
    faqs: [
      {
        question: "Is under $15 too cheap to feel like a real gift?",
        answer:
          "Not if the bottle is useful. A finished niacinamide or cleanser beats a dusty prestige sample.",
      },
      {
        question: "Should I gift benzoyl peroxide in a stocking?",
        answer:
          "Only if you know they already tolerate it. Otherwise pick Vanicream, NMF, or niacinamide.",
      },
      {
        question: "How do I check if a formula might clog pores?",
        answer:
          "Paste the ingredient list into our pore-clogging checker, then still patch-test — lists are guidance, not a guarantee.",
      },
      {
        question: "Are these exact prices?",
        answer:
          "No. They are approximate bands. Check the retailer at checkout — holiday pricing moves.",
      },
    ],
  },
  {
    slug: "luxury-skincare-gifts",
    title: "Luxury skincare gifts",
    description:
      "Higher-end skincare gifts worth wrapping — clinical vitamin C, peptide cream, cult SPF, and glow serums with Dermstore, Supergoop, Glow Recipe, and Paula's Choice links where they fit.",
    eyebrow: "Gift guide",
    intro:
      "Luxury skincare gifts work when the formula matches a real habit — morning vitamin C, nightly retinol, or a facial SPF they will not cheap out on. Prefer Dermstore search links for clinical picks, plus brand helpers for Supergoop, Glow Recipe, and Paula's Choice. Price bands only. Cross-check mystery oils with the [pore-clogging checker](/tools/pore-clogging-checker). For tighter budgets, see [gifts under $50](/guides/best-skincare-gifts-under-50).",
    sections: [
      {
        heading: "How to shop luxury without wasting money",
        paragraphs: [
          "Gift one hero product, not a vanity set of samples they will never finish.",
          "Match strength to experience: Obagi-level retinol or 15% vitamin C is for people who already use actives — not first-timers.",
          "SPF and moisturizer are safer surprises than prescription-adjacent treatments when you are unsure.",
        ],
      },
      {
        heading: "Luxury gift picks",
        paragraphs: [
          `Obagi Professional-C Serum 15% — usually in a premium band around $100+ ([shop on Amazon](${OBAGI_C15}); [search Dermstore](${OBAGI_C15_DERM})). Why gift it: clinical-strength morning vitamin C for brightening fans. Suits experienced antioxidant users — remind them about SPF.`,
          `Obagi Retinol 1.0 — usually in a premium night-treatment band ([shop on Amazon](${OBAGI_RETINOL}); [search Dermstore](${OBAGI_RETINOL_DERM})). Why gift it: a strong over-the-counter retinol for people who already tolerate retinoids. Suits anti-aging routines — start slow, nights only.`,
          `Obagi Hydrate Luxe Moisture-Rich Cream — usually premium cream pricing ([shop on Amazon](${OBAGI_HYDRATE}); [search Dermstore](${OBAGI_HYDRATE_DERM})). Why gift it: a rich seal cream for dry, mature skin. Suits winter dryness after actives.`,
          `Obagi Sun Shield Mineral Broad Spectrum SPF 50 — usually mid-to-premium SPF pricing ([shop on Amazon](${OBAGI_SPF}); [search Dermstore](${OBAGI_SPF_DERM})). Why gift it: mineral SPF that pairs with retinol and vitamin C routines. Suits daytime clinical shelves.`,
          `Obagi Gentle Cleanser — usually mid-to-premium wash pricing ([shop on Amazon](${OBAGI_CLEANSER}); [search Dermstore](${OBAGI_CLEANSER_DERM})). Why gift it: a soft professional cleanser that does not strip. Suits dry or mature skin starting an Obagi-leaning kit.`,
          `Drunk Elephant Protini Polypeptide Cream — usually around the mid-$60s band ([shop on Amazon](${PROTINI}); [search Dermstore](${PROTINI_DERM})). Why gift it: a peptide moisturizer with a clean-leaning reputation. Suits fragrance-avoidant firmness goals.`,
          `Fresh Soy Makeup Removing Face Wash — usually around the low-$40s band ([shop on Amazon](${FRESH_SOY}); [search Dermstore](${FRESH_SOY_DERM})). Why gift it: a cult makeup melt-away cleanser that feels like a treat. Suits dry or makeup-heavy evenings.`,
          `Supergoop Unseen Sunscreen SPF 50 — usually around $35–45 ([shop on Supergoop](${UNSEEN}); [also on Amazon](${UNSEEN_AMZ})). Why gift it: clear primer-feel SPF people hesitate to buy themselves. Suits oily or makeup days.`,
          `Glow Recipe Watermelon Glow Niacinamide Dew Drops — usually mid-tier serum pricing ([shop on Glow Recipe](${DEW})). Why gift it: a dewy niacinamide texture for glow-chasers. Suits combination skin that wants shine, not a matte clinical serum.`,
          `Paula's Choice 2% BHA Liquid Exfoliant — usually around $30–40 ([shop Paula's Choice](${PC_BHA}); [also on Amazon](${PC_BHA_AMZ})). Why gift it: the leave-on pore classic prestige drugstore shoppers still treat as a “nice” gift. Suits textured, blackhead-prone skin that already knows acids.`,
          `EltaMD UV Clear Broad-Spectrum SPF 46 — usually around $35–45 ([shop on Amazon](${ELTAMD}); [search Dermstore](${ELTAMD_DERM})). Why gift it: a facial SPF many derm-adjacent shelves already trust. Suits acne-prone or redness-prone daytime routines.`,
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
        title: "The Clinical Lift",
        blurb: "A matched clinical path when the luxury gift is the first step.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Clean-leaning anti-aging when peptide cream is the vibe.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-skincare-gifts-under-50",
        label: "Best skincare gifts under $50",
      },
      {
        slug: "best-skincare-gifts-under-25",
        label: "Best skincare gifts under $25",
      },
      {
        slug: "skincare-gifts-for-him",
        label: "Skincare gifts for him",
      },
      {
        slug: "best-vitamin-c-serum-for-beginners",
        label: "Best vitamin C serum for beginners",
      },
      {
        slug: "supergoop-unseen-sunscreen-for-oily-skin",
        label: "Supergoop Unseen for oily skin",
      },
    ],
    faqs: [
      {
        question: "Is Obagi Retinol 1.0 a safe surprise gift?",
        answer:
          "Only if they already use retinoids. Otherwise gift moisturizer, cleanser, or SPF and let them choose strength later.",
      },
      {
        question: "Why prefer Dermstore for some picks?",
        answer:
          "Clinical brands often stock cleanly there. We also list Amazon when we have verified ASINs — compare shipping and authenticity yourself.",
      },
      {
        question: "Are Dew Drops “luxury” enough?",
        answer:
          "They sit in a mid-to-prestige gift band with a fun texture. Pair with Unseen SPF if you want a glow-forward duo.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Strong vitamin C and retinol need sunscreen and a clinician’s help if irritation persists.",
      },
    ],
  },
  {
    slug: "skincare-gifts-for-him",
    title: "Skincare gifts for him",
    description:
      "Simple skincare gifts men will actually use — short routines, fragrance-light cleansers, light moisturizers, and SPF without a ten-step lecture.",
    eyebrow: "Gift guide",
    intro:
      "Most men want fewer steps, not a vanity tray. Gift a cleanser, a light moisturizer, and SPF — or one serum that solves a named problem like oil or dryness. Keep fragrance low. Approximate ranges only. For acne-leaning picks see [gifts for acne-prone skin](/guides/skincare-gifts-for-acne-prone-skin). Check mystery “beard oils” in the [pore-clogging checker](/tools/pore-clogging-checker) before you wrap them.",
    sections: [
      {
        heading: "Keep the routine short",
        paragraphs: [
          "Three steps beat ten: cleanse, moisturize, sunscreen. Add one treatment only if he asked for it.",
          "Skip heavy fragrance kits and glitter masks. Boring textures get used.",
          "Write the order on a card: wash → (optional serum) → cream → SPF in the morning.",
        ],
      },
      {
        heading: "Gifts he will actually finish",
        paragraphs: [
          `CeraVe Foaming Facial Cleanser — usually around $12–18 ([shop on Amazon](${CERAVE_FOAMING})). Why gift it: a no-story wash for oily or combination faces. Suits gym-to-sink habits.`,
          `CeraVe Hydrating Facial Cleanser — usually around $12–18 ([shop on Amazon](${CERAVE_HYDRATING})). Why gift it: a creamier cleanse for dry or tight skin after shaving. Suits sensitive washers.`,
          `Cetaphil Gentle Skin Cleanser — drugstore pricing usually under $15 ([shop on Amazon](${CETAPHIL})). Why gift it: the classic “just wash your face” bottle. Suits beginners who hate foam.`,
          `CeraVe PM Facial Moisturizing Lotion — usually around $15–20 ([shop on Amazon](${CERAVE_PM})). Why gift it: light night cream with ceramides so he does not skip moisture. Suits oily or combination skin.`,
          `CeraVe Moisturizing Cream — usually around $15–25 ([shop on Amazon](${CERAVE_CREAM})). Why gift it: a tub for dry faces and post-shave cheeks. Suits cold-weather dryness.`,
          `The Ordinary Niacinamide 10% + Zinc 1% — usually around $6–10 ([shop on Amazon](${TO_NIACINAMIDE}); [Amazon.ca](${TO_NIACINAMIDE_CA})). Why gift it: one serum for oil and the look of pores without a long routine. Suits shiny T-zones.`,
          `The Ordinary Natural Moisturizing Factors + HA — usually around $8–12 ([shop on Amazon](${TO_NMF})). Why gift it: a plain daily cream with zero branding lecture. Suits minimalists.`,
          `La Roche-Posay Effaclar Purifying Foaming Gel — usually around $15–25 ([shop on Amazon](${LRP_EFFACLAR})). Why gift it: a gel cleanser aimed at oily, blemish-prone skin. Suits breakout-prone teens and adults.`,
          `Paula's Choice CLEAR Oil-Free Moisturizer — usually around $35–45 ([shop Paula's Choice](${PC_CLEAR_MOIST}); [also on Amazon](${PC_CLEAR_MOIST_AMZ})). Why gift it: moisture without a greasy finish after treatments. Suits acne-aware combination skin.`,
          `EltaMD UV Clear Broad-Spectrum SPF 46 — usually around $35–45 ([shop on Amazon](${ELTAMD}); [search Dermstore](${ELTAMD_DERM})). Why gift it: facial SPF that does not feel like beach lotion. Suits anyone who “forgets” sunscreen.`,
          `Supergoop Unseen Sunscreen SPF 50 — usually around $35–45 ([shop on Supergoop](${UNSEEN}); [also on Amazon](${UNSEEN_AMZ})). Why gift it: clear SPF that disappears under the day. Suits oily skin and no-white-cast priorities.`,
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
        blurb: "When oil and breakouts are the real request behind “something for his face.”",
      },
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "A short starter set when he wants the fewest bottles possible.",
      },
    ],
    relatedGuides: [
      {
        slug: "skincare-stocking-stuffers-under-15",
        label: "Skincare stocking stuffers under $15",
      },
      {
        slug: "best-skincare-gifts-under-25",
        label: "Best skincare gifts under $25",
      },
      {
        slug: "skincare-gifts-for-acne-prone-skin",
        label: "Skincare gifts for acne-prone skin",
      },
      {
        slug: "luxury-skincare-gifts",
        label: "Luxury skincare gifts",
      },
      {
        slug: "acne-skincare-routine",
        label: "A simple skincare routine for acne-prone skin",
      },
    ],
    faqs: [
      {
        question: "Will he use more than three products?",
        answer:
          "Often no. Lead with cleanser + moisturizer + SPF. Add a serum only if he named a concern.",
      },
      {
        question: "Is sunscreen a weird gift for him?",
        answer:
          "It is one of the most useful. Pick a facial formula and write “morning, after moisturizer” on the card.",
      },
      {
        question: "What if he has acne?",
        answer:
          "Lean oil-free moisturizer, a gentle foaming wash, and skip heavy beard oils until he checks ingredients.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent rashes, cystic acne, or shaving wounds that will not heal need a clinician.",
      },
    ],
  },
];
