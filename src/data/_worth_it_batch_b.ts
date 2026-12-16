import type { Guide, GuideShopProduct } from "@/data/guides";
import { amazonUrl, amazonCaUrl, cjPaulasChoiceUrl } from "@/lib/affiliate";

const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_CREAM_CA = amazonCaUrl("B087GNBPXT");
const CENTELLA = amazonUrl("B09B7DZVHS");
const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_NIACINAMIDE_CA = amazonCaUrl("B01MDTVZTZ");
const HYDRO_BOOST = amazonUrl("B00NR1YQHM");
const PROTINI = amazonUrl("B07934S6WK");
const PC_CLEAR_MOIST = cjPaulasChoiceUrl("/clear-oil-free-moisturizer/380.html");

const DISCLOSURE =
  "Affiliate disclosure: GlowGuide may earn a commission when you buy through product links on this page. Amazon Associates uses tag glowguidelove-20 in the US and glowguidelo0a-20 on Amazon.ca where a Canada link appears. Paula's Choice links use CJ where noted. The price you pay stays the same. Always check the retailer for live price and availability.";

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

/** Markdown shop link; optional Canada Amazon URL. */
function shop(label: string, url: string, ca?: string): string {
  return ca ? `[${label}](${url}) ([CA](${ca}))` : `[${label}](${url})`;
}

/** Deep “worth it” Guide objects — batch B. Not yet wired into the main catalog. */
export const batchBGuides: Guide[] = [
  {
    slug: "is-skin1004-centella-ampoule-worth-it",
    title: "Is SKIN1004 Centella Ampoule worth it?",
    description:
      "GlowGuide take on SKIN1004 Madagascar Centella Ampoule: watery soothing layer, who should buy it, price value, when niacinamide is the smarter spend, and how to use it under cream.",
    eyebrow: "Worth it?",
    intro: `SKIN1004 Madagascar Centella Ampoule is a watery K-beauty ampoule people reach for when skin feels reactive, tight, or flushed after a hard week of acids. GlowGuide’s verdict: it is worth buying as a calming hydration layer if that is your actual problem — and easy to skip if oil, pores, or uneven texture are the real complaint. Shop ${shop("SKIN1004 Madagascar Centella Ampoule", CENTELLA)}. Compare the soothing-versus-oil-control decision in [centella vs niacinamide for redness](/guides/centella-vs-niacinamide-for-redness), and take the [skin quiz](/quiz) if you want a full matched routine instead of one ampoule.`,
    quickPicks: [
      pick(
        "Hero",
        "SKIN1004",
        "Madagascar Centella Ampoule",
        "Watery soothing ampoule under cream.",
        CENTELLA,
      ),
      pick(
        "Oil-control alt",
        "The Ordinary",
        "Niacinamide 10% + Zinc 1%",
        "When shine and pore look matter more than calm hydration.",
        TO_NIACINAMIDE,
        TO_NIACINAMIDE_CA,
      ),
    ],
    sections: [
      {
        heading: "What the ampoule actually is",
        paragraphs: [
          "Madagascar Centella Ampoule is a thin, almost watery leave-on that sits between cleanser and cream. Centella asiatica extract shows up across many calming K-beauty formulas; here it is the headline story in a light hydrating vehicle rather than a thick balm or prescription cream. Think comfort and slip, not a medical protocol.",
          "It is not a steroid, not a diagnosis tool, and not a cure for rosacea or other facial redness conditions that need a clinician. Cosmetic “soothing” language means your skin may feel less tight or less easily upset after over-exfoliation — it does not replace professional care when redness is persistent, burning, or spreading.",
          `${shop("SKIN1004 Madagascar Centella Ampoule", CENTELLA)} works best as one calm step inside a short routine: cleanse, ampoule on damp or dry skin, moisturizer, and sunscreen in the morning. Stacking it under five other actives on night one defeats the point.`,
        ],
      },
      {
        heading: "Who gets real value from it",
        paragraphs: [
          "You are a good match if dry or sensitive-leaning skin wants a watery calming layer before cream, especially after a stretch of too many acids, retinoids, or harsh washes. People who already like essence textures usually enjoy how quickly this sinks in without a heavy film.",
          "It also fits travelers and minimalists who want one soothing bottle that does not feel like a treatment serum. If your cheeks feel depleted but your T-zone still oils up, you can keep the ampoule on drier zones and use a lighter seal elsewhere.",
          "You are a weaker match if your main complaint is midday shine, enlarged-looking pores, or leftover marks from breakouts. In that case a niacinamide serum often earns the shelf space first — see the comparison below and the deeper split in [centella vs niacinamide for redness](/guides/centella-vs-niacinamide-for-redness).",
        ],
      },
      {
        heading: "Price and value",
        paragraphs: [
          "Relative to prestige calming serums, SKIN1004 sits in accessible K-beauty pricing. You are paying for a large watery bottle and a centella-forward formula, not for jar theater. Value is strong when you will finish the ampoule as a daily comfort step.",
          "Value drops if you already own a bland hydrating essence or hyaluronic serum that your skin likes, and you only want centella because a viral clip said it “fixes redness.” Comfort products work when they replace friction in your routine, not when they pile on top of three other leave-ons.",
          "Check live Amazon pricing before you buy — GlowGuide links use Amazon Associates tags glowguidelove-20 (US) and glowguidelo0a-20 (CA where linked). Approximate shelf prices move with promotions.",
        ],
      },
      {
        heading: "When to skip — and what is cheaper or smarter",
        paragraphs: [
          "Skip the ampoule if botanical extracts usually bother you, or if you are hunting a treatment for medical facial redness. Persistent flush, stinging that lasts, or a rash that spreads belongs with a clinician, not another Amazon bottle.",
          `If oil control and the look of pores matter more than soothing slip, spend on ${shop("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIACINAMIDE, TO_NIACINAMIDE_CA)} instead. That bottle is often cheaper per useful active step when shine is the daily frustration.`,
          "If you only need plain damp-skin hydration, a simple hyaluronic serum plus a ceramide cream can cover the comfort job without a dedicated centella product. Keep the ampoule for weeks when skin feels reactive and you want one quiet watery step.",
        ],
      },
      {
        heading: "How to use it",
        paragraphs: [
          "After cleansing, pat the face until it is mostly dry or still slightly damp — either works for most people with this texture. Dispense a modest amount, press it across the face, and wait half a minute before cream so you do not dilute your moisturizer into a watery mess.",
          "Morning and night are both fine. In the morning, finish with sunscreen. At night, avoid pairing the first week with a new strong acid or retinoid if your barrier already feels angry; introduce one change at a time so you can tell what helped.",
          "Patch-test on the jaw if you react easily to plant extracts. Stop if burning lasts, swelling appears, or redness worsens after a few days of use. Comfort products should feel quiet — not like another irritant.",
        ],
      },
      {
        heading: "Centella ampoule vs The Ordinary niacinamide",
        paragraphs: [
          "These two bottles solve different frustrations. Use the table as a shopping filter, not as a claim that either product treats medical rosacea.",
        ],
        table: {
          caption: "SKIN1004 Centella Ampoule compared with The Ordinary Niacinamide 10% + Zinc 1%",
          headers: ["Factor", "SKIN1004 Centella Ampoule", "The Ordinary Niacinamide 10% + Zinc 1%"],
          rows: [
            [
              "Main job",
              "Watery soothing / hydration comfort",
              "Oil look, pore appearance, uneven tone support",
            ],
            [
              "Texture",
              "Very light ampoule / essence feel",
              "Watery serum, slightly more “active” feel for some faces",
            ],
            [
              "Best first buy when…",
              "Skin feels reactive or depleted after overdoing treatments",
              "Shine and congestion appearance are the daily complaint",
            ],
            [
              "Shop",
              shop("Centella Ampoule", CENTELLA),
              shop("Niacinamide 10% + Zinc 1%", TO_NIACINAMIDE, TO_NIACINAMIDE_CA),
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
        blurb:
          "Short calm routine when reactivity is the constraint and a watery soothing step earns its place.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb:
          "Dry-leaning stack where a light ampoule sits under a richer cream seal.",
      },
    ],
    relatedGuides: [
      {
        slug: "centella-vs-niacinamide-for-redness",
        label: "Centella vs niacinamide for redness",
      },
      { slug: "sensitive-skin-routine", label: "Sensitive skin routine" },
      {
        slug: "how-to-calm-irritated-red-skin",
        label: "How to calm irritated red skin",
      },
      {
        slug: "fragrance-free-skincare-routine-for-sensitive-skin",
        label: "Fragrance-free sensitive routine",
      },
      {
        slug: "best-la-roche-posay-products-for-sensitive-skin",
        label: "Best La Roche-Posay for sensitive skin",
      },
      { slug: "scarf-and-mask-irritation", label: "Scarf and mask irritation" },
      {
        slug: "is-the-ordinary-niacinamide-worth-it",
        label: "Is The Ordinary niacinamide worth it?",
      },
    ],
    faqs: [
      {
        question: "Will SKIN1004 Centella Ampoule clear rosacea?",
        answer:
          "No. It is a cosmetic soothing ampoule, not a medical treatment. Persistent facial redness, burning, or flares need a clinician — do not use shopping pages as a diagnosis plan.",
      },
      {
        question: "Can I use centella and niacinamide together?",
        answer:
          "Many people can, but introduce one product at a time for a week. If both tingle or flush your skin, keep only the gentler option and simplify the rest of the routine.",
      },
      {
        question: "Is the ampoule worth it if I already moisturize well?",
        answer:
          "Only if you specifically want a watery calming layer. If cream alone keeps you comfortable, you do not need a dedicated centella bottle for moisture alone.",
      },
    ],
  },
  {
    slug: "is-neutrogena-hydro-boost-worth-it",
    title: "Is Neutrogena Hydro Boost worth it?",
    description:
      "GlowGuide take on Neutrogena Hydro Boost Water Gel: drugstore gel moisturizer value, fragrance label checks, when to choose CeraVe cream or Paula's Choice CLEAR instead, and how to wear it AM/PM.",
    eyebrow: "Worth it?",
    intro: `Neutrogena Hydro Boost Water Gel is the drugstore gel moisturizer people buy when cream feels heavy and hyaluronic “water gel” marketing sounds like the fix for dehydrated-oily skin. GlowGuide’s take: yes for many oily and combination faces that want an easy gel seal — with two caveats. Some bottles include fragrance, so read the label on the version in your cart, and very dry winter cheeks may still need a richer cream. Shop ${shop("Neutrogena Hydro Boost Water Gel", HYDRO_BOOST)}. For finish comparisons, see [best lightweight moisturizer for oily skin](/guides/best-lightweight-moisturizer-for-oily-skin).`,
    quickPicks: [
      pick(
        "Hero",
        "Neutrogena",
        "Hydro Boost Water Gel",
        "Drugstore hyaluronic gel moisturizer.",
        HYDRO_BOOST,
      ),
      pick(
        "Richer alt",
        "CeraVe",
        "Moisturizing Cream",
        "When gel is not enough in dry or winter air.",
        CERAVE_CREAM,
        CERAVE_CREAM_CA,
      ),
      pick(
        "Oil-free alt",
        "Paula's Choice",
        "CLEAR Oil-Free Moisturizer",
        "Clinical oil-free gel-cream when you want that texture path.",
        PC_CLEAR_MOIST,
      ),
    ],
    sections: [
      {
        heading: "GlowGuide verdict up front",
        paragraphs: [
          "Buy Hydro Boost when you want a familiar drugstore gel that layers under sunscreen without prestige pricing. Skip or swap when your cheeks crack without ceramides, or when the specific Hydro Boost variant on the shelf lists fragrance you prefer to avoid.",
          "This page reviews Neutrogena Hydro Boost Water Gel because GlowGuide already has a verified Amazon path for it. We are not centering other viral gel moisturizers that lack a confirmed affiliate listing in our catalog.",
          `Live pricing moves; use ${shop("Hydro Boost Water Gel", HYDRO_BOOST)} and confirm the ingredient list on the bottle you receive.`,
        ],
      },
      {
        heading: "What Hydro Boost is (and is not)",
        paragraphs: [
          "Hydro Boost Water Gel is a light gel moisturizer built around hyaluronic acid and other humectants that pull water into the upper layers of skin. The texture feels cool and thin compared with a ceramide tub. It is still a moisturizer step — not a treatment serum, not an exfoliant, and not a stand-in for sunscreen.",
          "Formulas in the Hydro Boost family can differ by region and variant. Fragrance is the detail shoppers miss: some versions include it, others are positioned as fragrance-free. GlowGuide’s rule is simple — check the label on the exact product before you commit, especially if scent or fragrance allergens usually bother you.",
          "Expect comfort and a hydrated surface feel when the air is not extremely dry. In heated winter rooms, gel alone can feel like it vanishes by afternoon; that is a climate mismatch, not a personal failure.",
        ],
      },
      {
        heading: "Who it works for",
        paragraphs: [
          "Oily, combination, and dehydrated-oily skin types are the usual happy users. If heavy creams make you shiny by noon but skipping moisturizer makes sunscreen pill, a water gel is often the missing middle.",
          "Makeup days benefit when you want slip without a waxy film. Many people use a pea-sized amount on the full face, or slightly more on cheeks only if the T-zone stays oily.",
          "Acne-prone shoppers sometimes prefer gels over rich creams. Individual responses still vary — patch-test if you are reactive, and remember that “gel” does not automatically mean non-comedogenic for every face.",
        ],
      },
      {
        heading: "Price value at the drugstore",
        paragraphs: [
          "Hydro Boost is already priced like a drugstore staple, so “worth it” is less about saving versus prestige and more about whether gel moisture is the right job. If you will finish the jar as your daily cream, the cost-per-use is usually friendly.",
          "You waste money when you buy gel for marketing reasons while living in a dry climate that needs occlusion, then rebound-buy a second rich cream the same month. Pick the texture your environment supports.",
          "GlowGuide Amazon links use tag glowguidelove-20 in the US. Canada shoppers should use listings tagged glowguidelo0a-20 when a .ca link is provided on a product — Hydro Boost availability varies by marketplace, so confirm the retailer page before checkout.",
        ],
      },
      {
        heading: "When to skip — richer cream or oil-free clinical gel",
        paragraphs: [
          `${shop("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} is the smarter buy when cheeks feel tight, flaky, or wind-burned. Ceramides and a denser cream seal outperform a water gel for true dryness. Keep Hydro Boost for humid months or oily zones if you like mixing textures.`,
          `Paula's Choice CLEAR Oil-Free Moisturizer ([shop Paula's Choice](${PC_CLEAR_MOIST})) is the better oil-free clinical gel-cream path when you want that brand’s CLEAR lineup beside leave-on BHA nights. Paula's Choice links on GlowGuide use CJ. Compare lightweight options in [best lightweight moisturizer for oily skin](/guides/best-lightweight-moisturizer-for-oily-skin).`,
          "Skip Hydro Boost if your must-have list is fragrance-free-only and the bottle in front of you includes fragrance you dislike. Do not assume every Hydro Boost SKU matches the last one you bought.",
        ],
      },
      {
        heading: "How to use Hydro Boost",
        paragraphs: [
          "Cleanse, apply any thin serums you already tolerate, then smooth on a thin layer of gel. In the morning, sunscreen goes last. At night, gel can be the final step unless you still feel tight — then add a richer cream on top of dry patches only.",
          "On damp skin, humectant gels feel more cushiony. On bone-dry skin in arid air, follow with something occlusive on the driest areas so water does not leave as fast as it arrived.",
          "Start with a small amount. Over-applying gel rarely fixes dryness; it just leaves a tacky film under SPF. If you still look shiny and dehydrated, check whether you need water plus seal (gel + cream) rather than more gel alone.",
        ],
      },
      {
        heading: "Hydro Boost vs CeraVe cream vs Paula's Choice CLEAR",
        paragraphs: [
          "Use this comparison when you are deciding among a drugstore gel, a richer ceramide cream, and an oil-free clinical moisturizer — three different jobs, not three clones.",
        ],
        table: {
          caption: "Neutrogena Hydro Boost compared with two common alternatives",
          headers: [
            "Factor",
            "Hydro Boost Water Gel",
            "CeraVe Moisturizing Cream",
            "Paula's Choice CLEAR Oil-Free",
          ],
          rows: [
            [
              "Texture",
              "Light water gel",
              "Rich ceramide cream",
              "Oil-free gel-cream",
            ],
            [
              "Best when…",
              "Oily or combination days need easy gel moisture",
              "Dryness and barrier comfort need a denser seal",
              "You want oil-free moisture in a clinical CLEAR routine",
            ],
            [
              "Watch-outs",
              "Check label for fragrance on your variant",
              "Can feel heavy on very oily T-zones",
              "Priced above basic drugstore gels",
            ],
            [
              "Shop",
              shop("Hydro Boost", HYDRO_BOOST),
              shop("CeraVe cream", CERAVE_CREAM, CERAVE_CREAM_CA),
              `Paula's Choice ([shop](${PC_CLEAR_MOIST}))`,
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
        id: "normal-maintenance-any",
        title: "The Everyday Glow",
        blurb:
          "Simple daily routine when a gel moisturizer is enough under sunscreen.",
      },
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb:
          "Oil-aware stack where lightweight moisture matters after leave-on treatments.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-lightweight-moisturizer-for-oily-skin",
        label: "Best lightweight moisturizer for oily skin",
      },
      { slug: "oily-skin-routine", label: "Oily skin routine" },
      {
        slug: "best-moisturizer-for-oily-skin",
        label: "Best moisturizer for oily skin",
      },
      {
        slug: "skincare-routine-under-50",
        label: "Skincare routine under $50",
      },
      {
        slug: "best-drugstore-brands-for-sensitive-skin",
        label: "Best drugstore brands for sensitive skin",
      },
      {
        slug: "best-drugstore-skincare-in-canada",
        label: "Best drugstore skincare in Canada",
      },
      {
        slug: "is-cerave-moisturizing-cream-worth-it",
        label: "Is CeraVe Moisturizing Cream worth it?",
      },
    ],
    faqs: [
      {
        question: "Does every Hydro Boost bottle have fragrance?",
        answer:
          "No. Variants differ. Read the ingredient list on the specific product you are buying. If fragrance-free is required for your skin, only purchase a version that matches that requirement on the label.",
      },
      {
        question: "Can acne-prone skin use Neutrogena Hydro Boost?",
        answer:
          "Many oily and breakout-prone faces like the gel texture. Results still depend on the full formula and your skin — patch-test if you are reactive, and switch if congestion increases after a steady two-week trial.",
      },
      {
        question: "Should I use Hydro Boost morning and night?",
        answer:
          "Most people can. Always finish mornings with sunscreen. If nights feel tight, layer a richer cream on dry areas or switch to CeraVe cream when the weather turns harsh.",
      },
    ],
  },
  {
    slug: "is-drunk-elephant-protini-worth-it",
    title: "Is Drunk Elephant Protini worth it?",
    description:
      "GlowGuide take on Drunk Elephant Protini Polypeptide Cream: prestige peptide moisturizer value, who should save with CeraVe, why it is not a retinoid substitute, and how to use the jar.",
    eyebrow: "Worth it?",
    intro: `Drunk Elephant Protini Polypeptide Cream is a prestige peptide moisturizer with a loyal following and a jar price that makes drugstore shoppers pause. GlowGuide’s answer: worth it if you love the cream texture and will empty the jar; easy to skip if you mainly need ceramides and occlusion, because ${shop("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} covers dryness for less. Shop ${shop("Drunk Elephant Protini Polypeptide Cream", PROTINI)}. For cheaper texture and barrier comparisons, use the dedicated [Drunk Elephant Protini dupe](/dupes/drunk-elephant-protini-dupe) page — that dupe guide stays separate from this worth-it verdict.`,
    quickPicks: [
      pick(
        "Hero",
        "Drunk Elephant",
        "Protini Polypeptide Cream",
        "Prestige peptide cream for dry-to-normal faces.",
        PROTINI,
      ),
      pick(
        "Budget alt",
        "CeraVe",
        "Moisturizing Cream",
        "Ceramide tub when prestige pricing is optional.",
        CERAVE_CREAM,
        CERAVE_CREAM_CA,
      ),
    ],
    sections: [
      {
        heading: "What Protini is — peptides, not a retinoid",
        paragraphs: [
          "Protini is a rich-leaning facial cream marketed around a peptide blend plus supporting humectants and emollients. Peptides are signal-style ingredients in many firmness-focused moisturizers. Day to day, you still experience Protini primarily as a moisturizer: it softens, cushions, and seals after serums.",
          "It is not a retinoid substitute. Retinol and prescription retinoids are a different category with different irritation profiles and evidence stories. If your goal is retinoid-style remodeling, keep a retinoid plan separate and use Protini (or a cheaper cream) as the comfort seal around it — not as the treatment itself.",
          `${shop("Drunk Elephant Protini Polypeptide Cream", PROTINI)} sits in clean-leaning prestige branding. Fragrance-aware shoppers should still read the full ingredient list on the current formula rather than trusting marketing adjectives alone.`,
        ],
      },
      {
        heading: "Who should buy the jar",
        paragraphs: [
          "Dry to normal skin that enjoys a cushiony cream and will actually finish prestige products is the core audience. If texture pleasure is what keeps you moisturizing after retinoid nights, Protini can earn its keep as habit support.",
          "Combination skin can work if you use a modest amount or keep richer application on cheeks. Very oily or congestion-prone faces often prefer gel-creams; a dense prestige cream is a gamble if rich textures usually clog you.",
          "Gift buyers sometimes choose Protini for the brand experience. That is a valid reason only if the recipient likes cream jars and peptide stories — otherwise a ceramide tub plus a note about barrier care is the kinder spend.",
        ],
      },
      {
        heading: "Price value versus drugstore cream",
        paragraphs: [
          "Protini’s price is prestige. You pay for peptide positioning, brand ecosystem, and sensory cream feel. You do not get a unique monopoly on “moisturized skin” — ceramides, humectants, and occlusion at the drugstore still soften dry faces.",
          `${shop("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} is the default GlowGuide save when dryness relief is the only goal. Compare formulas and expectations on [Drunk Elephant Protini dupe](/dupes/drunk-elephant-protini-dupe) without treating that page as a second worth-it essay.`,
          "Value improves when Protini is on sale, when you finish jars instead of collecting them, and when the cream replaces two half-used moisturizers you never liked. Value collapses when you buy it hoping peptides will replace sunscreen, retinoids, or clinical care.",
        ],
      },
      {
        heading: "When to skip Protini",
        paragraphs: [
          "Skip if budget is the binding constraint and your skin is simply dry. A ceramide cream plus consistent SPF usually matters more than a prestige peptide story.",
          "Skip if rich creams congest you, if jar packaging bothers you for hygiene or travel, or if you expected a retinoid-strength change from a moisturizer. Reset expectations before you reset your cart.",
          "Also skip impulse upgrades when your current bland cream already keeps you comfortable. Prestige moisturizers shine when they improve adherence — not when they duplicate a working step at triple the cost.",
        ],
      },
      {
        heading: "How to use Protini in a real routine",
        paragraphs: [
          "Cleanse, apply watery serums if you use them, then scoop a small amount of Protini with clean hands or a spatula. Spread a thin layer across the face. In the morning, sunscreen is still the last skincare step — cream does not replace UV protection.",
          "On retinoid nights, many people apply retinoid first (or sandwich retinoid between moisturizer layers if they are irritated). Protini can be the outer comfort layer. Do not add a new acid the same week you introduce the cream if your barrier is already upset; change one variable at a time.",
          "Jar tip: keep the rim clean, avoid wet fingers from a steamy sink, and discard the cream if smell or color shifts oddly after a long open period. Log open dates in the [expiry checker](/tools/expiry-checker) if you are forgetful about how long jars have been open.",
        ],
      },
      {
        heading: "Protini vs CeraVe Moisturizing Cream",
        paragraphs: [
          "One comparison is enough for most shoppers: prestige peptide cream versus drugstore ceramide tub. Choose on texture preference and budget, not on mythical “correct” brand loyalty.",
        ],
        table: {
          caption: "Drunk Elephant Protini compared with CeraVe Moisturizing Cream",
          headers: ["Factor", "Protini Polypeptide Cream", "CeraVe Moisturizing Cream"],
          rows: [
            [
              "Positioning",
              "Prestige peptide moisturizer",
              "Drugstore ceramide cream",
            ],
            [
              "Core job",
              "Cushiony daily moisture with peptide marketing",
              "Barrier-minded dryness relief for face and body",
            ],
            [
              "Worth the spend when…",
              "You love the cream feel and will empty the jar",
              "You want softness without prestige pricing",
            ],
            [
              "Not a substitute for…",
              "Retinoids or sunscreen",
              "Retinoids or sunscreen",
            ],
            [
              "Shop",
              shop("Protini", PROTINI),
              shop("CeraVe cream", CERAVE_CREAM, CERAVE_CREAM_CA),
            ],
          ],
        },
      },
      {
        heading: "Where the dupe page fits",
        paragraphs: [
          "If you already know you will not pay Protini prices, go straight to [Drunk Elephant Protini dupe](/dupes/drunk-elephant-protini-dupe) for alternative creams. This worth-it page answers whether the original jar deserves a yes; the dupe page answers what to buy instead. GlowGuide keeps those intents separate so you are not forced through both essays for one decision.",
          "Dry-skin shopping lists also live in [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin) and [is CeraVe Moisturizing Cream worth it?](/guides/is-cerave-moisturizing-cream-worth-it).",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb:
          "Dry-leaning routine where a richer cream earns its place after simple serums.",
      },
      {
        id: "combo-dullness-clinical",
        title: "The Radiance Booster",
        blurb:
          "Combination routine that still wants a cushiony cream on drier zones.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-moisturizer-for-dry-skin",
        label: "Best moisturizer for dry skin",
      },
      {
        slug: "anti-aging-skincare-routine",
        label: "Anti-aging skincare routine",
      },
      {
        slug: "best-skincare-products-2026-dry-skin",
        label: "Best skincare products for dry skin (2026)",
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
        slug: "after-christmas-skincare-sales-2026",
        label: "After-Christmas skincare sales 2026",
      },
      {
        slug: "skincare-routine-under-50",
        label: "Skincare routine under $50",
      },
    ],
    faqs: [
      {
        question: "Does Drunk Elephant Protini replace retinol?",
        answer:
          "No. Protini is a peptide moisturizer. Retinoids are a separate treatment category. Use a cream for comfort; use a retinoid only if that is the treatment you actually want, introduced slowly with sunscreen habits in place.",
      },
      {
        question: "When is CeraVe the smarter buy than Protini?",
        answer:
          "When dryness relief is the goal and you do not need the prestige cream experience. CeraVe Moisturizing Cream is the usual GlowGuide save — see the dupe page for more texture alternatives without merging that shopping list into this verdict.",
      },
      {
        question: "Is the Protini jar a problem?",
        answer:
          "Only if hygiene or travel matter to you. Scoop with clean hands or a spatula, keep water out of the jar, and choose a tube cream instead if jars consistently bother you.",
      },
    ],
  },
];
