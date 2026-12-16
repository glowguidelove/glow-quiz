import type { Guide, GuideShopProduct } from "@/data/guides";
import {
  amazonUrl,
  amazonCaUrl,
  awinGlowRecipeUrl,
  dermstoreSearchLink,
} from "@/lib/affiliate";

const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_CREAM_CA = amazonCaUrl("B087GNBPXT");
const CERAVE_PM = amazonUrl("B00365DABC");
const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_NIACINAMIDE_CA = amazonCaUrl("B01MDTVZTZ");
const DEW = awinGlowRecipeUrl("/products/watermelon-glow-niacinamide-dew-drops");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const PROTINI = amazonUrl("B07934S6WK");
const TATCHA_DEWY_DERM = dermstoreSearchLink("Tatcha The Dewy Skin Cream");

const DISCLOSURE =
  "Affiliate disclosure: product links on this page may earn GlowGuide a commission through Amazon Associates (tag glowguidelove-20 / CA glowguidelo0a-20), Glow Recipe (Awin), and Dermstore (Rakuten). The price you pay stays the same. Check the retailer for live prices and availability.";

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

function shop(label: string, url: string, ca?: string) {
  return ca
    ? `[${label}](${url}) ([CA](${ca}))`
    : `[${label}](${url})`;
}

/** Deep GlowGuide “worth it?” guides — batch A (full Guide objects). */
export const batchAGuides: Guide[] = [
  {
    slug: "is-glow-recipe-dew-drops-worth-it",
    title: "Is Glow Recipe Dew Drops worth it?",
    description:
      "GlowGuide take on Glow Recipe Watermelon Glow Niacinamide Dew Drops: what you pay for, who should buy, when The Ordinary niacinamide is enough, how to use, and a side-by-side comparison.",
    eyebrow: "Worth it?",
    intro: `Glow Recipe Watermelon Glow Niacinamide Dew Drops sit where the bottle looks like a treat and the ingredient story sounds like a treatment. GlowGuide’s take: buy them when you want a dewy, makeup-friendly niacinamide serum and you are fine paying for texture and scent. Skip them when you only need a straightforward oil-and-pores helper and would rather keep budget for sunscreen or a cream that seals. Shop ${shop("Dew Drops on Glow Recipe", DEW)}. For strength and finish, read [Dew Drops vs The Ordinary niacinamide](/guides/glow-recipe-dew-drops-vs-ordinary-niacinamide). If you only want cheaper lookalikes, use the [Dew Drops dupe](/dupes/glow-recipe-dew-drops-dupe) page — worth-it and dupe searches answer different questions.`,
    quickPicks: [
      pick(
        "Hero",
        "Glow Recipe",
        "Watermelon Glow Niacinamide Dew Drops",
        "Dewy niacinamide serum with a gift-ready texture.",
        DEW,
      ),
      pick(
        "Budget alt",
        "The Ordinary",
        "Niacinamide 10% + Zinc 1%",
        "Higher-percentage, fragrance-light niacinamide for less.",
        TO_NIACINAMIDE,
        TO_NIACINAMIDE_CA,
      ),
    ],
    sections: [
      {
        heading: "What Dew Drops are (and are not)",
        paragraphs: [
          `${shop("Glow Recipe Watermelon Glow Niacinamide Dew Drops", DEW)} are a leave-on serum built around niacinamide with watermelon and humectant support for a glassy, slightly sticky-to-dewy feel. They are not an exfoliating acid, not a retinoid, and not a moisturizer replacement for dry cheeks. Think of them as a mid-weight glow serum you put on clean skin before cream and SPF. The brand story leans hard on watermelon; the functional reason people keep refilling is usually the finish under tinted moisturizer or foundation, plus a milder niacinamide percentage than many bare-bones 10% bottles.`,
          "Niacinamide is a workhorse for the appearance of pores, uneven tone, and excess oil for many faces. Dew Drops put that idea in a scent-forward dropper — packaging and scent are part of the price. If a quiet drugstore niacinamide already works, Dew Drops change ritual and sheen more than they unlock a third gear. If fragrance makes you flush or sting, skip this first experiment. Patch-test along the jaw if you are scent-reactive or new to niacinamide.",
        ],
      },
      {
        heading: "Who should pay for the Glow Recipe bottle",
        paragraphs: [
          "You are the buyer if combination or normal skin likes a luminous base, you already moisturize, and a fun texture helps you stick with a serum longer than a dropper left in a drawer. Makeup days are where Dew Drops often feel worth the spend: a thin layer can sit under sunscreen and foundation without fighting mattifying products. Gift shoppers land here too. You are also in range if a chalky 10% niacinamide felt too drying and you want something softer that still centers niacinamide. Take the [skin quiz](/quiz) for a full matched stack, or see [skincare for humid weather](/guides/skincare-routine-for-humid-weather) when heavy creams feel wrong.",
        ],
      },
      {
        heading: "When to skip — and what to buy instead",
        paragraphs: [
          `Skip Dew Drops if you need fragrance-free, if SPF and cleanser already stretch the budget, or if you prefer a matte, barely-there serum. Then ${shop("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIACINAMIDE, TO_NIACINAMIDE_CA)} is the clearer spend: higher labeled niacinamide, zinc for oil-prone faces, and a calmer refill price. That swap chooses function over finish — not a claim that Glow Recipe is “fake.”`,
          "Also skip if you expected Dew Drops to replace moisturizer. Dry or winter skin still needs a cream seal. If dullness is really barrier stress, sleep, or missed SPF, a glow serum will not fix the root. Shopping lookalikes only? Stay on [Glow Recipe Dew Drops dupe](/dupes/glow-recipe-dew-drops-dupe). Deciding whether the brand bottle justifies the sticker? Stay here. Beginners who want one niacinamide can start cheaper — see [best niacinamide serum for beginners](/guides/best-niacinamide-serum-for-beginners) and [is The Ordinary niacinamide worth it](/guides/is-the-ordinary-niacinamide-worth-it).",
        ],
      },
      {
        heading: "How to use Dew Drops without wasting the bottle",
        paragraphs: [
          "Morning or night on clean skin works. For the dewy payoff, GlowGuide defaults to morning: cleanse or rinse, a few drops, wait until the surface settles, then moisturizer, then sunscreen. At night use the same watery-to-creamy order, and keep retinoids or leave-on acids on alternate nights until you know how stacking feels. A little goes far — over-applying sticky glow serums is how sunscreen pills. If makeup pills, use less, wait longer, or lighten the cream. Combination skin can keep Dew Drops on cheeks and a more mattifying step on the T-zone. Layer on skin rather than mixing into foundation in the palm.",
          "Stop if stinging lasts, if you get a rash, or if clogged texture shows up after a steady two weeks. Fragrance and the full formula still matter even when niacinamide is widely tolerated. Persistent breakouts, sudden swelling, or irritation that does not settle after you stop need a clinician — GlowGuide pages are shopping guidance, not diagnosis.",
        ],
      },
      {
        heading: "Dew Drops vs The Ordinary niacinamide",
        paragraphs: [
          "Use the table when you are deciding between finish-first Glow Recipe and budget-first Ordinary. Prices move with sales; check the live listing on the day you buy. For more texture notes and who should pick which bottle, open the dedicated comparison: [Glow Recipe Dew Drops vs Ordinary niacinamide](/guides/glow-recipe-dew-drops-vs-ordinary-niacinamide).",
        ],
        table: {
          caption:
            "Shopping comparison for a dewy Glow Recipe serum versus a budget 10% niacinamide. Fit notes are routine guidance, not medical rankings.",
          headers: [
            "Factor",
            "Glow Recipe Dew Drops",
            "The Ordinary Niacinamide 10% + Zinc 1%",
          ],
          rows: [
            [
              "Main job",
              "Dewy niacinamide serum with watermelon scent story",
              "Straightforward niacinamide + zinc for oil and pores look",
            ],
            [
              "Feel / finish",
              "Glowy, slightly tacky until sealed; makeup-friendly sheen",
              "Thin, utilitarian; less “gift serum,” more workhorse",
            ],
            [
              "Fragrance",
              "Scent-forward — patch-test if reactive",
              "Fragrance-light relative to Dew Drops",
            ],
            [
              "Price posture",
              "Mid-prestige serum spend",
              "Drugstore / Amazon budget refill",
            ],
            [
              "Best buyer",
              "Wants ritual + glow under makeup",
              "Wants maximum niacinamide per dollar",
            ],
            [
              "Shop",
              shop("Glow Recipe", DEW),
              shop("Amazon", TO_NIACINAMIDE, TO_NIACINAMIDE_CA),
            ],
          ],
        },
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
    ],
    routines: [
      {
        id: "combo-dullness-clinical",
        title: "The Radiance Booster",
        blurb: "Combination skin that wants glow-leaning steps without a crowded shelf.",
      },
    ],
    relatedGuides: [
      {
        slug: "glow-recipe-dew-drops-vs-ordinary-niacinamide",
        label: "Dew Drops vs Ordinary niacinamide",
      },
      {
        slug: "best-niacinamide-serum-for-beginners",
        label: "Best niacinamide serum for beginners",
      },
      { slug: "combination-skin-routine", label: "Combination skin routine" },
      { slug: "how-to-fix-dull-skin", label: "How to fix dull skin" },
      {
        slug: "is-the-ordinary-niacinamide-worth-it",
        label: "Is The Ordinary niacinamide worth it?",
      },
      {
        slug: "skincare-routine-for-humid-weather",
        label: "Skincare for humid weather",
      },
      {
        slug: "best-inkey-list-products-for-beginners",
        label: "Best Inkey List for beginners",
      },
    ],
    faqs: [
      {
        question: "Are Dew Drops stronger than The Ordinary niacinamide?",
        answer:
          "Usually no. The Ordinary’s 10% + zinc formula is the blunter, higher-percentage bottle. Dew Drops sell a milder niacinamide feel plus a dewy finish and scent ritual. Choose Ordinary when strength-per-dollar matters more than glow aesthetics.",
      },
      {
        question: "Can Dew Drops replace moisturizer?",
        answer:
          "Not for most dry or winter skin. Use them under a cream or gel cream so water does not evaporate off the surface. Oily combination faces sometimes get away with a light seal, but SPF still goes last every morning.",
      },
      {
        question: "I am fragrance-sensitive — should I still try them?",
        answer:
          "Patch-test first or skip straight to fragrance-light options like The Ordinary niacinamide. A viral texture is not worth a week of facial sting. If you only want cheaper lookalikes, use the Dew Drops dupe guide rather than forcing the brand bottle.",
      },
    ],
  },
  {
    slug: "is-tatcha-dewy-skin-cream-worth-it",
    title: "Is Tatcha The Dewy Skin Cream worth it?",
    description:
      "GlowGuide verdict on Tatcha The Dewy Skin Cream: rich dewy moisturizer pricing, who finishes the jar, when CeraVe is enough, how to apply, and comparisons to drugstore and prestige creams.",
    eyebrow: "Worth it?",
    intro: `Tatcha The Dewy Skin Cream is a prestige moisturizer aimed at dry skin that wants a luminous, almost polished finish rather than a flat matte seal. GlowGuide’s rule of thumb: it is worth the spend when you will actually empty the jar because the texture makes twice-daily moisturizing feel easy — and when your cheeks are dry enough that a drugstore lotion leaves you tight by afternoon. It is not worth stretching your budget when ${shop("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} already keeps flaking away and you do not care about the dewy prestige feel. Find current stock with ${shop("Dermstore search for Tatcha The Dewy Skin Cream", TATCHA_DEWY_DERM)}. Looking only for cheaper twins? Use [Tatcha Dewy Skin Cream dupe](/dupes/tatcha-dewy-skin-cream-dupe). This page is the buy-or-skip decision for the real jar.`,
    quickPicks: [
      pick(
        "Hero",
        "Tatcha",
        "The Dewy Skin Cream",
        "Rich dewy cream for dry skin that wants glow.",
        TATCHA_DEWY_DERM,
      ),
      pick(
        "Budget alt",
        "CeraVe",
        "Moisturizing Cream",
        "Ceramide tub cream without prestige pricing.",
        CERAVE_CREAM,
        CERAVE_CREAM_CA,
      ),
      pick(
        "Prestige alt",
        "Drunk Elephant",
        "Protini Polypeptide Cream",
        "Another mid-prestige cream people compare on texture.",
        PROTINI,
      ),
    ],
    sections: [
      {
        heading: "The cream, the finish, the price tag",
        paragraphs: [
          `${shop("Tatcha The Dewy Skin Cream", TATCHA_DEWY_DERM)} is a rich face cream with humectants and emollients designed to leave dry skin looking hydrated and reflective rather than chalky. Brand storytelling around Japanese botanicals is part of the positioning; your decision should still start with how dry your face is and whether you like a glow finish under makeup. Always read the live ingredient list if fragrance or specific botanicals usually bother you — formulas and batches are the retailer’s source of truth, not a memory of an old jar.`,
          "Prestige moisturizers often overlap with drugstore creams on the basic job: reduce tightness, soften flakes, and slow water loss. Where Tatcha leans harder is sensory payoff — slip, scent profile if present, jar ritual, and deliberate dew. GlowGuide treats that as a fair reason to buy if it keeps you consistent, not as proof it outperforms every ceramide tub. If you only need occlusion and ceramides, pay drugstore prices first and revisit Tatcha when the budget has room for joy. Sister confusion is common: Dewy is richer for drier faces; Water Cream is lighter for combination textures — see [Tatcha Water Cream dupe](/dupes/tatcha-water-cream-dupe). Buying the wrong sister because the names sound similar is an expensive mistake.",
        ],
      },
      {
        heading: "Buy signals: when the jar earns its keep",
        paragraphs: [
          "Buy Dewy Skin Cream if your skin runs dry or depleted, you already moisturize morning and night, and thin lotions leave you tight before noon. Cream blush or luminous foundation wearers often like how the finish photographs. It also fits dry-heat apartments, long flights, and retinoid months when the face feels thirsty — still keep sunscreen every morning, and do not expect any cream alone to replace a clinician-guided retinoid when lines are the main goal.",
          "Another buy signal: you tried a heavy drugstore tub, hated the waxy afterfeel, but still need richness. Texture preference is real. Some faces refill Tatcha and never miss CeraVe; others feel greasy and return the jar. Sample or travel size first when the retailer allows returns. Cross-check [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin) and [winter skincare routine for dry skin](/guides/winter-skincare-routine-for-dry-skin).",
        ],
      },
      {
        heading: "Skip signals: save the money for something else",
        paragraphs: [
          `Skip if you are oily, prefer matte, or break out when creams sit rich on the T-zone. Skip if ${shop("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} already solves tightness and you are only tempted by packaging. Skip if your real gap is sunscreen compliance or a gentle cleanser — fixing those usually changes how “dry” the face looks more than upgrading the cream brand. For a fragrance-aware drugstore lotion comparison in the same shopping orbit, see [is La Roche-Posay Toleriane worth it](/guides/is-la-roche-posay-toleriane-worth-it) and [is CeraVe Moisturizing Cream worth it](/guides/is-cerave-moisturizing-cream-worth-it).`,
          `If you want prestige protein-cream marketing instead of Tatcha's dew story, some shoppers compare ${shop("Drunk Elephant Protini", PROTINI)} — different formula, still mid-prestige pricing. Read [is Drunk Elephant Protini worth it](/guides/is-drunk-elephant-protini-worth-it) before you own two expensive jars that do the same moisturizing job. Dupes remain a separate intent: [Tatcha Dewy Skin Cream dupe](/dupes/tatcha-dewy-skin-cream-dupe) lists cheaper stand-ins; this guide answers whether the Tatcha jar itself is a smart buy for your face and budget.`,
        ],
      },
      {
        heading: "How to apply so the dew looks intentional",
        paragraphs: [
          "Use a small amount on slightly damp skin after any thin serums. Press and spread rather than rubbing hard — rich creams pill less when you stop fighting them. Morning: cream, then sunscreen last before makeup. Night: cream last unless you spot-occlude the driest patches. If the T-zone looks shiny by midday, use less overall or keep Dewy Skin Cream on cheeks and a lighter lotion on the center of the face.",
          "Introduce retinoids or acids slowly; a rich cream can buffer, but it cannot cancel a leave-on strength you are not ready for. If the cream stings, stop and simplify to cleanser, a bland moisturizer, and SPF until calm returns. Cracking, bleeding, or dryness that does not improve after consistent moisturizing deserves clinical care — shopping pages cannot diagnose eczema or contact dermatitis.",
        ],
      },
      {
        heading: "Side-by-side: Tatcha Dewy vs CeraVe vs Protini",
        paragraphs: [
          "Three moisturizers people put in the same cart for different reasons. Pick one primary cream first; owning all three is how jars expire half-full.",
        ],
        table: {
          caption:
            "Dewy prestige cream versus a drugstore ceramide tub and another prestige moisturizer people often compare on feel.",
          headers: ["Factor", "Tatcha Dewy Skin Cream", "CeraVe Moisturizing Cream", "Drunk Elephant Protini"],
          rows: [
            [
              "Texture goal",
              "Rich, luminous dew for dry skin",
              "Thick, utilitarian ceramide seal",
              "Creamy polypeptide prestige moisturizer",
            ],
            [
              "Price posture",
              "Prestige jar",
              "Drugstore tub / Amazon refill",
              "Mid-prestige tube or jar depending on size",
            ],
            [
              "Best fit",
              "Dry faces that want glow and ritual",
              "Barrier basics and body-or-face dryness on a budget",
              "Shoppers comparing prestige creams by feel, not dew specifically",
            ],
            [
              "Watch-outs",
              "Can look shiny on combination zones; scent/botanicals — check label",
              "Heavy feel some oily faces reject",
              "Still expensive; moisturizing overlap with cheaper creams",
            ],
            [
              "Shop",
              shop("Dermstore search", TATCHA_DEWY_DERM),
              shop("Amazon", CERAVE_CREAM, CERAVE_CREAM_CA),
              shop("Amazon", PROTINI),
            ],
          ],
        },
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
        blurb: "Richer cream path when dry skin also wants paced actives.",
      },
    ],
    relatedGuides: [
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
      {
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare routine for dry skin",
      },
      {
        slug: "is-drunk-elephant-protini-worth-it",
        label: "Is Drunk Elephant Protini worth it?",
      },
      {
        slug: "is-cerave-moisturizing-cream-worth-it",
        label: "Is CeraVe Moisturizing Cream worth it?",
      },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
      {
        slug: "is-la-roche-posay-toleriane-worth-it",
        label: "Is La Roche-Posay Toleriane worth it?",
      },
      {
        slug: "after-christmas-skincare-sales-2026",
        label: "After-Christmas skincare sales 2026",
      },
    ],
    faqs: [
      {
        question: "Dewy Skin Cream or Water Cream — which should I buy?",
        answer:
          "Dewy Skin Cream is the richer sister for drier skin that wants glow. Water Cream is lighter for combination faces that still want a Tatcha texture. If you are oily or easily shiny, start with Water Cream research or a gel-cream drugstore option instead of Dewy.",
      },
      {
        question: "Will this cream fix wrinkles by itself?",
        answer:
          "No. Moisturizer softens the look of dryness lines and keeps the surface comfortable. Wrinkle plans still need daily sunscreen and, when appropriate, a clinician-guided retinoid or other treatment. Do not buy Dewy Skin Cream as a substitute for those steps.",
      },
      {
        question: "When is CeraVe the smarter purchase?",
        answer:
          "When budget or plain barrier basics matter more than a dewy prestige texture. If CeraVe already stops tightness and flaking, upgrading is optional joy — not a requirement. Use the dupe page only when you want named cheaper stand-ins; use this page when you are deciding on the Tatcha jar itself.",
      },
    ],
  },
  {
    slug: "is-la-roche-posay-toleriane-worth-it",
    title: "Is La Roche-Posay Toleriane Double Repair worth it?",
    description:
      "GlowGuide guide to La Roche-Posay Toleriane Double Repair Face Moisturizer: daily barrier lotion (not Cicaplast), who should buy, CeraVe comparisons, how to layer, and when to choose a richer cream.",
    eyebrow: "Worth it?",
    intro: `La Roche-Posay Toleriane Double Repair Face Moisturizer is a daily barrier lotion — ceramides, niacinamide, and a lightweight cream-lotion feel many sensitive and combination faces wear morning and night. GlowGuide features it because it is the Toleriane moisturizer with a verified affiliate URL in our toolkit. It is not Cicaplast Baume, not a healing ointment, and not a gel for very oily shine hunters. Shop ${shop("Toleriane Double Repair on Amazon", LRP_TOLERIANE)}. For drugstore ceramide head-to-heads, keep [CeraVe vs La Roche-Posay moisturizer](/guides/cerave-vs-la-roche-posay-moisturizer) open beside this page. Worth-it here means “is this daily lotion a smart buy,” not “find every LRP balm dupe.”`,
    quickPicks: [
      pick(
        "Hero",
        "La Roche-Posay",
        "Toleriane Double Repair Face Moisturizer",
        "Everyday barrier lotion for sensitive-leaning skin.",
        LRP_TOLERIANE,
      ),
      pick(
        "Richer alt",
        "CeraVe",
        "Moisturizing Cream",
        "Thicker ceramide cream when lotion is not enough.",
        CERAVE_CREAM,
        CERAVE_CREAM_CA,
      ),
      pick(
        "Lighter CeraVe",
        "CeraVe",
        "PM Facial Moisturizing Lotion",
        "Night lotion alternative with ceramides and niacinamide.",
        CERAVE_PM,
      ),
    ],
    sections: [
      {
        heading: "Name check: Double Repair lotion, not Cicaplast",
        paragraphs: [
          `${shop("La Roche-Posay Toleriane Double Repair", LRP_TOLERIANE)} is a face moisturizer for everyday use. Cicaplast Baume is a different, thicker balm for compromised patches — and GlowGuide does not currently affiliate-link Cicaplast. If someone said to “just get the LRP balm,” confirm which tube you are shopping. Double Repair when you wanted heavy occlusion disappoints; a balm when you wanted a light daily lotion under sunscreen pills and shines. The practical pitch is ceramides for the look of a stressed barrier plus niacinamide for tone and oil appearance for some users. Prebiotic thermal water language is brand positioning — judge the bottle after a week. “Toleriane” in the name is not a zero-reaction guarantee; read the label for your triggers.`,
        ],
      },
      {
        heading: "Who Double Repair is for day to day",
        paragraphs: [
          "This lotion fits sensitive, dry-to-normal, or post-irritation skin that wants something more thoughtful than a basic cream but lighter than a winter tub. It absorbs faster than many rich creams, which helps under sunscreen and makeup. Combination faces often like it full-face when heavier jars make the T-zone glossy. It also works as the reliable cream while you introduce one active elsewhere — see [sensitive skin routine](/guides/sensitive-skin-routine) and [skin barrier repair routine](/guides/skin-barrier-repair-routine). If you are rebuilding after over-exfoliation, cleanser + Double Repair + well-tolerated SPF is a saner month than collecting calming serums. For wider shortlists, see [best La Roche-Posay products for sensitive skin](/guides/best-la-roche-posay-products-for-sensitive-skin), [best ceramide moisturizer for sensitive skin](/guides/best-ceramide-moisturizer-for-sensitive-skin), and [best drugstore skincare in Canada](/guides/best-drugstore-skincare-in-canada).",
        ],
      },
      {
        heading: "Decision tree: buy, layer, or switch",
        paragraphs: [
          `Buy Double Repair when you want a daily face lotion with ceramides and niacinamide and you prefer La Roche-Posay’s texture to CeraVe’s. Layer a richer cream at night if cheeks stay tight in winter — cheaper than abandoning a lotion that works on your T-zone. Switch to ${shop("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} for a thicker seal or body-and-face dryness from one tub. Try ${shop("CeraVe PM", CERAVE_PM)} for a lighter night lotion in the same drugstore family. Full comparison: [CeraVe vs La Roche-Posay moisturizer](/guides/cerave-vs-la-roche-posay-moisturizer).`,
          "Skip if you only wanted Cicaplast-style balm occlusion, need a true matte gel for very oily skin, or already own a fragrance-free cream that keeps you comfortable. Also skip treating it like a prescription for medical dermatitis, rosacea, or perioral issues — those need clinicians. Mask and scarf irritation pacing: [scarf and mask irritation](/guides/scarf-and-mask-irritation) and [perioral dermatitis routine](/guides/perioral-dermatitis-routine).",
        ],
      },
      {
        heading: "How to use Toleriane Double Repair in a short routine",
        paragraphs: [
          "Morning: cleanse or water rinse, optional serum, Double Repair, then sunscreen last. Night: cleanse, treatment if you use one, Double Repair last. Most people can use it twice daily. If it pills under SPF, use less lotion, wait longer, or switch sunscreen textures before blaming the moisturizer alone. When adding actives, keep Double Repair constant and change only one variable a week. Niacinamide is already in the lotion, so stacking a strong separate niacinamide the same day is optional — more is not automatically better. If stinging starts after a new acid or retinoid, pause the active first. Stop the product for spreading rash, hives, or burning that does not fade. Persistent dermatitis, oozing, or swelling needs a clinician — affiliate links are for shopping once you know the product type you need.",
        ],
      },
      {
        heading: "Toleriane Double Repair vs CeraVe options",
        paragraphs: [
          "Use this grid when barrier comfort is the goal and you are rotating among three drugstore moisturizers.",
        ],
        table: {
          caption:
            "Toleriane Double Repair versus two common CeraVe moisturizers — choose by texture need.",
          headers: [
            "Factor",
            "LRP Toleriane Double Repair",
            "CeraVe Moisturizing Cream",
            "CeraVe PM Lotion",
          ],
          rows: [
            [
              "Texture",
              "Light cream-lotion; faster absorb under SPF",
              "Thick tub cream; richer seal",
              "Lightweight night lotion",
            ],
            [
              "Standout extras",
              "Ceramides + niacinamide in a Toleriane daily moisturizer",
              "Ceramides + HA in a heavy cream many use face and body",
              "Ceramides + niacinamide in a softer night lotion",
            ],
            [
              "Reach for when",
              "Sensitive or combo faces want everyday lotion",
              "Very dry or winter skin needs thickness",
              "You want a lighter CeraVe at night",
            ],
            [
              "Less ideal when",
              "You need balm-level occlusion only",
              "You hate heavy textures or get shiny fast",
              "Daytime under makeup is your only concern (it is PM-focused for many)",
            ],
            [
              "Shop",
              shop("Amazon", LRP_TOLERIANE),
              shop("Amazon", CERAVE_CREAM, CERAVE_CREAM_CA),
              shop("Amazon", CERAVE_PM),
            ],
          ],
        },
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
        blurb: "Sensitive routine shape that pairs cleanly with barrier lotions.",
      },
    ],
    relatedGuides: [
      { slug: "sensitive-skin-routine", label: "Sensitive skin routine" },
      {
        slug: "cerave-vs-la-roche-posay-moisturizer",
        label: "CeraVe vs La Roche-Posay moisturizer",
      },
      {
        slug: "best-ceramide-moisturizer-for-sensitive-skin",
        label: "Best ceramide moisturizer for sensitive skin",
      },
      {
        slug: "skin-barrier-repair-routine",
        label: "Skin barrier repair routine",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay for sensitive skin",
      },
      {
        slug: "best-drugstore-skincare-in-canada",
        label: "Best drugstore skincare in Canada",
      },
      {
        slug: "perioral-dermatitis-routine",
        label: "Perioral dermatitis routine",
      },
    ],
    faqs: [
      {
        question: "Is Toleriane Double Repair the same as Cicaplast Baume?",
        answer:
          "No. Double Repair is a daily moisturizer lotion for regular face use. Cicaplast is a different balm-style product in the La Roche-Posay range. GlowGuide affiliate-links Double Repair here; we do not currently affiliate-link Cicaplast. Match the product to the job — daily lotion versus thicker balm — before you buy.",
      },
      {
        question: "Can oily skin use Toleriane Double Repair?",
        answer:
          "Some combination faces do well with it because it is lighter than a tub cream. Very oily skin may still prefer a gel moisturizer and should watch for midday shine. If pores clog or the finish stays greasy after a thin layer, switch textures instead of applying less forever and feeling tight.",
      },
      {
        question: "Morning and night — is twice daily fine?",
        answer:
          "Yes for most people. Use sunscreen every morning as the last skincare step. If you layer a richer cream at night in winter, you can keep Double Repair for mornings under SPF and save the heavy cream for bedtime cheeks.",
      },
    ],
  },
];
