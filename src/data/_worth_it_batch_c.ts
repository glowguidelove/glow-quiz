import type { Guide, GuideShopProduct } from "@/data/guides";
import { amazonUrl, amazonCaUrl, awinGlowRecipeUrl, dermstoreSearchLink } from "@/lib/affiliate";

const COSRX_SNAIL = amazonUrl("B00PBX3L7K");
const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_NIACINAMIDE_CA = amazonCaUrl("B01MDTVZTZ");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_HA_CA = amazonCaUrl("B01MYEZPC8");
const TO_SQUALANE = amazonUrl("B0719WNNK4");
const DEW = awinGlowRecipeUrl("/products/watermelon-glow-niacinamide-dew-drops");
const LANEIGE_DERM = dermstoreSearchLink("Laneige Lip Sleeping Mask");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");

const DISCLOSURE =
  "Affiliate disclosure: GlowGuide may earn a commission when you buy through product links on this page. Amazon Associates uses tag glowguidelove-20 (US) and glowguidelo0a-20 (Canada). Glow Recipe links use Awin. Dermstore search links use Rakuten. The price you pay stays the same. Check the retailer for live prices and availability.";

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

/** Markdown shopping phrase for affiliate URLs in prose. */
function shop(label: string, url: string, ca?: string): string {
  if (ca) return `${label} ([Amazon](${url}); [Amazon.ca](${ca}))`;
  return `${label} ([Amazon](${url}))`;
}

function shopDerm(label: string, url: string): string {
  return `${label} ([search Dermstore](${url}))`;
}

function shopGlow(label: string, url: string): string {
  return `${label} ([shop on Glow Recipe](${url}))`;
}

/** Deep “worth it?” product guides — batch C full Guide objects. */
export const batchCGuides: Guide[] = [
  {
    slug: "is-laneige-lip-sleeping-mask-worth-it",
    title: "Is Laneige Lip Sleeping Mask worth it?",
    description:
      "GlowGuide take on Laneige Lip Sleeping Mask: overnight jelly lip care, scent tradeoffs, price value, when to skip for plain occlusives, and how to use it without treating lips like face cream.",
    eyebrow: "Worth it?",
    intro: `Laneige Lip Sleeping Mask is the jelly overnight lip treatment people buy for soft morning lips and a small bedtime ritual. GlowGuide’s take: it is worth the jar if the texture and flavor keep you consistent — and easy to skip if you only need bland occlusion. Find current stock via ${shopDerm("Dermstore search for Laneige Lip Sleeping Mask", LANEIGE_DERM)}. Cheaper seals and texture swaps live on the [Laneige Lip Sleeping Mask dupe](/dupes/laneige-lip-sleeping-mask-dupe) page without turning this guide into a full dupe roundup. Take the [skin quiz](/quiz) if you want a matched face routine around the same dry-weather season.`,
    quickPicks: [
      pick(
        "Hero",
        "Laneige",
        "Lip Sleeping Mask",
        "Overnight jelly lip mask when ritual helps you remember.",
        LANEIGE_DERM,
      ),
      pick(
        "Minimal alt",
        "The Ordinary",
        "100% Plant-Derived Squalane",
        "Simple oil seal for lips and dry patches without flavor.",
        TO_SQUALANE,
      ),
      pick(
        "Face seal",
        "CeraVe",
        "Moisturizing Cream",
        "Ceramide cream for cheeks — not a lip-mask substitute on the mouth.",
        CERAVE_CREAM,
      ),
    ],
    sections: [
      {
        heading: "What it actually is",
        paragraphs: [
          "Laneige Lip Sleeping Mask is a thick, glossy jelly balm meant for lips, usually as the last step before sleep. The formula leans on humectants to pull water into the lip surface and emollients plus occlusives to slow that water from leaving overnight. The jar is small on purpose: lips are a tiny canvas, and a pea-sized amount is usually enough for one night.",
          "It is not a face cream, not a retinoid, and not a treatment for cold sores or deep cracks that bleed. Marketing language about “sleeping beauty” lips is ritual framing. The practical job is overnight softness and less morning tightness after dry air, mouth breathing, or a day of matte lipstick.",
          `Flavor and scent variants are part of why people repurchase. Berry, vanilla, and other editions change the experience more than they change the occlusion job. If your mouth reacts to fragrance or flavor, that tradeoff matters more than jar aesthetics. Shop through ${shopDerm("Dermstore search", LANEIGE_DERM)} so you can confirm the edition and ingredient list on the retailer page you actually buy.`,
        ],
      },
      {
        heading: "Who gets value from the jar",
        paragraphs: [
          "You are a strong fit if dry winter lips are a recurring annoyance and a thicker overnight layer feels more reliable than daytime chapstick alone. People who already love a small nighttime ritual often finish the jar because the texture feels intentional, not medicinal.",
          "You are also a fit if matte lipstick or long-wear lip color leaves you peeling by evening and you want a dedicated repair step that stays on the lips instead of migrating into a full-face balm habit. The jelly grip helps many users feel like the product is “doing something” while they sleep, which is useful for consistency even when the underlying mechanism is still occlusion plus moisture support.",
          "You are a weaker fit if you already sleep in a plain ointment and wake up comfortable. In that case the Laneige jar is mostly packaging, scent, and feel — pleasant, but optional. You are also a weaker fit if flavored lip products bother you, if you dislike sticky overnight textures, or if you expected a face-mask-style treatment that somehow changes lip shape or color permanently. Softness is the realistic outcome, not a structural change.",
        ],
      },
      {
        heading: "Price and whether the value holds",
        paragraphs: [
          "Prestige lip masks sit above drugstore ointment pricing. You pay for a polished jar, a jelly texture that spreads cleanly, and a scent story that makes the habit stick. Per-night cost is usually modest because a little product covers both lips, so a jar can last weeks to months depending on how thickly you apply it.",
          "Value holds when the ritual prevents you from quitting overnight care. Soft lips on a schedule beat a cheaper tube that sits unused in a drawer. Value weakens when you are price-sensitive, scent-averse, or already happy with a basic occlusive — then you are mostly funding brand experience.",
          `If you want the same overnight job without the jelly persona, ${shop("The Ordinary 100% Plant-Derived Squalane", TO_SQUALANE)} is a minimal oil seal many people use on lips and dry patches. A plain petroleum-style ointment from any pharmacy aisle is another honest cheaper path. For a dedicated comparison of swaps — without merging this page into a dupe catalog — use [Laneige Lip Sleeping Mask dupe](/dupes/laneige-lip-sleeping-mask-dupe).`,
        ],
      },
      {
        heading: "When to skip (and what to buy instead)",
        paragraphs: [
          "Skip the mask if flavored or scented lip products sting, itch, or leave a film that bothers you all night. Skip if you only need the cheapest possible seal for windburned lips on a camping trip and a travel tin of ointment already works. Skip if you planned to smear it across cheeks as a sleeping face mask — keep facial moisture on the face with a cream you trust, such as CeraVe Moisturizing Cream for dry cheeks, and keep lip products on lips.",
          `Cheaper occlusion options: a basic ointment, a fragrance-light lip balm you already tolerate, or ${shop("The Ordinary squalane", TO_SQUALANE)} patted on after a damp-lip wipe at night. None of those clone the Laneige jelly feel. That is fine. Occlusion is the shared job; scent and slip are the differentiators.`,
          "If lips crack, bleed, swell, or fail to improve after steady overnight sealing and daytime balm, stop guessing with masks and see a clinician. Persistent cheilitis, infection, or allergic contact reactions need medical care, not a prettier jar.",
        ],
      },
      {
        heading: "How to use it without overcomplicating bedtime",
        paragraphs: [
          "At night, remove lipstick and wipe lips clean. If lips feel tight, a tiny bit of water or a hydrating mist on the mouth area can help, then apply a thin jelly layer of the sleeping mask across both lips. You do not need a thick mound that transfers onto the pillow in a sticky patch — coverage that looks glossy and even is enough.",
          "In the morning, blot or rinse leftover product if it feels heavy, then use your daytime lip balm as usual. You can wear a thinner daytime balm and keep the sleeping mask for nights only. Some people use a tiny amount under lipstick as a cushion; patch that on a low-stakes day first if flavors sit under color formulas you already own.",
          "Do not use the jar as an all-over face occlusive. Lips tolerate richer, stickier textures than eyelid skin and acne-prone cheeks. If the skin around the mouth is flaky, treat that as face skin with a ceramide cream rather than stretching a lip mask across the whole lower face. Pair dry-weather face habits with [winter skincare for dry skin](/guides/winter-skincare-routine-for-dry-skin) when cheeks and lips both complain in heated indoor air.",
        ],
      },
      {
        heading: "Comparison: jelly mask vs simple seals",
        paragraphs: [
          "Use the table to decide whether you are shopping for ritual or for bare occlusion. Prices move; treat bands as approximate shopping guidance on the day you buy.",
        ],
        table: {
          caption:
            "Laneige Lip Sleeping Mask versus simpler overnight lip seals. Jobs overlap; texture and scent experience do not.",
          headers: [
            "Option",
            "Texture",
            "Scent / flavor",
            "Best when",
            "Watch-outs",
            "Price band",
          ],
          rows: [
            [
              "Laneige Lip Sleeping Mask",
              "Thick jelly balm",
              "Often flavored editions",
              "You want a repeatable overnight lip ritual",
              "Scent-sensitive mouths; prestige pricing",
              "$$",
            ],
            [
              "The Ordinary 100% Plant-Derived Squalane",
              "Thin oil",
              "Usually neutral",
              "You want a minimal oil seal on lips or dry patches",
              "Can feel greasy; less “mask” personality",
              "$",
            ],
            [
              "Plain occlusive ointment",
              "Dense greasy seal",
              "Often unscented",
              "Budget overnight protection is the only goal",
              "Less elegant feel; can transfer to pillow",
              "$",
            ],
          ],
        },
      },
      {
        heading: "Realistic expectations after a week",
        paragraphs: [
          "After several nights, most people notice easier morning lip movement and less flaking when they smile or drink from a bottle. That is comfort and surface softness, not a permanent change in lip volume. If nothing improves, check whether you are licking lips during the day (which undoes overnight work) or whether daytime SPF and balm habits are missing outdoors.",
          "Travel, airplane air, and hotel heat make overnight lip sealing more useful, not less. A small jar packs well beside a face cream. Keep the product for lips even when the rest of your routine shrinks to cleanser, moisturizer, and sunscreen on the road — see [skincare routine for travel](/guides/skincare-routine-for-travel) for the face stack.",
          "Gift context: the jar photographs well and feels thoughtful. Still ask about flavor sensitivity before you buy someone a scented edition. Unscented occlusion is the safer gift when you do not know their mouth preferences.",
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
        blurb: "Dry-weather face routine shape when lips and cheeks both need seals.",
      },
      {
        id: "sensitive-redness-clean",
        title: "Calm sensitive path",
        blurb: "Gentler stack if flavored lip products sit next to reactive face skin.",
      },
    ],
    relatedGuides: [
      { slug: "winter-skincare-routine-for-dry-skin", label: "Winter skincare routine for dry skin" },
      { slug: "post-holiday-skin-recovery", label: "Post-holiday skin recovery" },
      { slug: "skin-barrier-repair-routine", label: "Skin barrier repair routine" },
      { slug: "is-cerave-moisturizing-cream-worth-it", label: "Is CeraVe Moisturizing Cream worth it?" },
      { slug: "skincare-routine-for-travel", label: "Skincare routine for travel" },
      { slug: "is-cosrx-snail-mucin-worth-it", label: "Is COSRX snail mucin worth it?" },
      { slug: "boxing-day-skincare-sales-2026", label: "Boxing Day skincare sales 2026" },
    ],
    faqs: [
      {
        question: "Do I need Laneige if daytime chapstick already helps?",
        answer:
          "Only if you want a thicker overnight jelly layer. Many people keep daytime balm and add the sleeping mask at night when air is dry. If daytime balm alone leaves you comfortable by morning, the jar is optional.",
      },
      {
        question: "Is a plain ointment basically the same job?",
        answer:
          "Similar occlusion job, different texture and scent ritual. Ointment is often enough for protection. Laneige earns the premium when the jelly feel and flavor make you actually use it every night.",
      },
      {
        question: "Can I use Lip Sleeping Mask as a face cream?",
        answer:
          "No. It is marketed for lips. Keep facial moisturizers for the face. Rich lip textures on cheeks can feel sticky, congesting, or simply wasteful compared with a dedicated cream.",
      },
    ],
  },
  {
    slug: "is-cosrx-snail-mucin-worth-it",
    title: "Is COSRX Snail Mucin worth it?",
    description:
      "GlowGuide take on COSRX Advanced Snail 96 Mucin Power Essence: hydration slip, stringy texture, who should choose hyaluronic acid instead, price value, and how to layer it under cream.",
    eyebrow: "Worth it?",
    intro: `COSRX Advanced Snail 96 Mucin Power Essence is a slippery K-beauty hydrator, not an acne treatment and not a retinoid. GlowGuide’s verdict: worth trying when you want essence-level slip under moisturizer — easy to pass on if animal-derived ingredients are a hard no or if you prefer a plain hyaluronic acid gel. Verified listing: ${shop("COSRX Advanced Snail 96 Mucin Power Essence on Amazon", COSRX_SNAIL)}. Build a full matched routine with the [skin quiz](/quiz) if one essence is not enough to settle your shelf.`,
    quickPicks: [
      pick(
        "Hero",
        "COSRX",
        "Advanced Snail 96 Mucin Power Essence",
        "Slippery hydrating essence under cream.",
        COSRX_SNAIL,
      ),
      pick(
        "Plant-free alt",
        "The Ordinary",
        "Hyaluronic Acid 2% + B5 (with Ceramides)",
        "Damp-skin hydration when you skip animal-derived ingredients.",
        TO_HA,
        TO_HA_CA,
      ),
      pick(
        "Seal",
        "CeraVe",
        "Moisturizing Cream",
        "Ceramide cream to lock hydration in on dry nights.",
        CERAVE_CREAM,
      ),
    ],
    sections: [
      {
        heading: "The product in plain words",
        paragraphs: [
          "COSRX Advanced Snail 96 Mucin Power Essence is a watery-to-viscous leave-on hydrator centered on snail secretion filtrate with supporting humectants. On skin it feels slick, sometimes stringy, and it is meant to sit under moisturizer rather than replace cream. Think of it as a hydration layer that makes the next cream spread more easily — not as a spot treatment for pimples.",
          "The “96” story on the label points to a high filtrate percentage in the formula narrative. That does not turn the bottle into a medical repair device. Comfort, plumpness from water binding, and a dewy finish after cream are the everyday outcomes people notice. Dramatic “glass skin” promises oversell what a single essence can do without sunscreen habits, a decent moisturizer, and time.",
          `${shop("Shop the verified COSRX essence on Amazon", COSRX_SNAIL)} rather than unlabeled “snail gel” bottles with unclear sellers. Packaging and brand clarity matter on marketplaces. If your goal is acne clearing, keep this page in the hydrator column and look at leave-on BHA or clinician care separately — see [best COSRX products for acne](/guides/best-cosrx-products-for-acne) when congestion is the main problem.`,
        ],
      },
      {
        heading: "Stringy texture is normal — here is how to handle it",
        paragraphs: [
          "The mucin essence can pull into fine threads between your fingers. That stretchy feel surprises first-time buyers who expected a thin toner. Warm a small amount between fingertips, or mix a drop into your moisturizer, if the slip bothers you on bare skin. Using too much product increases the string effect without improving results.",
          "Apply on lightly damp skin after cleansing. Pat, do not aggressively rub. Follow with moisturizer while the essence still feels slightly tacky so you seal water in. Skipping cream after a humectant-heavy layer in dry indoor air can leave skin feeling tighter later, which people sometimes blame on the essence itself.",
          "If the texture still annoys you after a fair try, that is a valid reason to stop — preference counts. A simpler hydrator may keep you more consistent. Consistency beats a cult texture you dread using.",
        ],
      },
      {
        heading: "Who it is for (and who should choose something else)",
        paragraphs: [
          "Good match: dry or dehydrated skin that likes watery layers before cream; people building a short K-beauty-inspired stack who want slip without jumping to ten steps; travelers who want one hydrating bottle that layers under whatever cream is in the bag.",
          "Choose something else if you avoid animal-derived ingredients for ethics or preference. Snail filtrate is not a vegan path. Choose something else if ferments or mucin products have irritated you before, or if your skin only stays calm with the shortest possible ingredient lists. In those cases start with hyaluronic acid on damp skin under cream instead of forcing a texture you already distrust.",
          `Plant-forward hydration swap: ${shop("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)}. Use it on damp skin, then seal. Technique notes: [how to use hyaluronic acid on dry skin](/guides/how-to-use-hyaluronic-acid-on-dry-skin). If you still want a watery first step without snail, a hydrating toner can fill a similar slot — see [best hydrating toner for dry skin](/guides/best-hydrating-toner-for-dry-skin).`,
        ],
      },
      {
        heading: "Price value versus a plain HA bottle",
        paragraphs: [
          "COSRX snail essence usually sits in an accessible mid-drugstore-to-Amazon band rather than prestige cream pricing. You are paying for a distinctive texture and a formula people already know how to place in a routine. Per-use cost is low because a thin layer covers the face.",
          "Value is strong when the slip makes moisturizer feel better and you finish the bottle. Value is weak when you hate the stringy feel, when animal-derived ingredients conflict with your values, or when a cheaper HA serum already keeps your skin comfortable. Hydration is a crowded category; uniqueness of feel is the main reason to pick mucin over HA, not a secret active that replaces sunscreen or prescription care.",
          `On dry nights, seal either hydrator with ${shop("CeraVe Moisturizing Cream", CERAVE_CREAM)} or another cream you tolerate. Essence alone is not a full winter routine. For dry-skin shopping context, see [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin) and [dry skin routine](/guides/dry-skin-routine).`,
        ],
      },
      {
        heading: "How to layer it morning and night",
        paragraphs: [
          "Morning: cleanse or rinse, apply a thin layer of snail essence on damp skin, moisturizer, then sunscreen. Makeup goes after SPF has settled. If pilling happens, use less essence, wait longer, or simplify what sits underneath foundation.",
          "Night: cleanse, essence, moisturizer. You can use it on the same night as a gentle retinoid once each product is tolerated alone — but if your barrier is angry, pause actives and keep essence plus cream only until calm returns. Do not stack strong acids, retinoids, and new essences in the same week while you are still learning your tolerance.",
          "Patch test along the jaw for a few nights if you have never used snail filtrate. Stop if you get hives, lasting burn, or a rash. Mild tackiness that fades after moisturizer is texture, not necessarily a reaction.",
        ],
      },
      {
        heading: "Comparison: snail essence vs HA hydration",
        paragraphs: [
          "Pick based on ethics, texture preference, and how your skin responds — not on hype ranking. Both options are hydrators first.",
        ],
        table: {
          caption:
            "COSRX Advanced Snail 96 Mucin Power Essence versus The Ordinary hyaluronic acid for everyday hydration.",
          headers: [
            "Product",
            "Role",
            "Texture",
            "Best when",
            "Skip when",
            "Price band",
          ],
          rows: [
            [
              "COSRX Snail 96 Mucin Essence",
              "Hydrating essence",
              "Viscous, can feel stringy",
              "You like K-beauty slip under cream",
              "You avoid animal-derived ingredients",
              "$–$$",
            ],
            [
              "The Ordinary HA 2% + B5 (with Ceramides)",
              "Humectant serum",
              "Watery gel-serum",
              "You want a simple damp-skin hydrator",
              "You specifically want mucin slip",
              "$",
            ],
            [
              "CeraVe Moisturizing Cream",
              "Occlusive-rich cream seal",
              "Thick cream",
              "Dry air needs a final seal after any hydrator",
              "Very oily T-zones that hate rich tubs",
              "$",
            ],
          ],
        },
      },
      {
        heading: "What it will not fix",
        paragraphs: [
          "Snail mucin will not clear hormonal cysts, fade deep pigment on a schedule, or replace sunscreen. Treat breakouts with a plan aimed at congestion and inflammation; treat pigment with patience, SPF, and the right leave-ons; treat barrier damage by simplifying. Using mucin as a “repair everything” bottle sets you up to feel disappointed by a product that was only ever a hydrator.",
          "If skin stings from over-exfoliation, a soothing hydrator can feel comforting while you pause acids — but the real fix is stopping the damage and moisturizing. See [skin barrier repair routine](/guides/skin-barrier-repair-routine) when products burn. Persistent pain, swelling, or infection signs belong with a clinician.",
          "GlowGuide pages are shopping and routine education. They are not a diagnosis, a lab certificate, or a promise that every face will love mucin texture.",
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
        blurb: "Hydration-forward dry routine where an essence earns a slot under cream.",
      },
      {
        id: "any-any-budget",
        title: "Balanced starter path",
        blurb: "Simple AM/PM shape when you are testing one hydrator at a time.",
      },
    ],
    relatedGuides: [
      { slug: "dry-skin-routine", label: "Dry skin routine" },
      { slug: "how-to-use-hyaluronic-acid-on-dry-skin", label: "How to use hyaluronic acid on dry skin" },
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
      { slug: "is-the-ordinary-niacinamide-worth-it", label: "Is The Ordinary Niacinamide worth it?" },
      { slug: "best-cosrx-products-for-acne", label: "Best COSRX products for acne" },
      { slug: "best-the-ordinary-products-for-acne", label: "Best The Ordinary for acne" },
      { slug: "skincare-routine-for-travel", label: "Skincare routine for travel" },
      { slug: "skin-barrier-repair-routine", label: "Skin barrier repair routine" },
    ],
    faqs: [
      {
        question: "Does COSRX snail mucin clear acne?",
        answer:
          "Treat it as a hydrator, not an acne treatment. Congestion still needs a cleanser habit, optional leave-on BHA when appropriate, moisturizer, and sunscreen. Painful or cystic acne needs clinical input.",
      },
      {
        question: "Is the stringy texture a sign the bottle is bad?",
        answer:
          "Usually no — stretchy slip is common for this essence. Warm a small amount between fingers or blend a drop into moisturizer if the threads bother you. Stop if you get a true rash or lasting burn.",
      },
      {
        question: "What should I use instead if I want a vegan hydrator?",
        answer:
          "Use a vegan-labeled or plant-based hyaluronic acid serum or gel cream. The Ordinary HA on damp skin under cream is a straightforward swap for the hydration job without snail filtrate.",
      },
    ],
  },
  {
    slug: "is-the-ordinary-niacinamide-worth-it",
    title: "Is The Ordinary Niacinamide worth it?",
    description:
      "GlowGuide take on The Ordinary Niacinamide 10% + Zinc 1%: budget oil and pore serum, sting risk at 10%, Dew Drops comparison, how to use it, and when to pick a gentler niacinamide path.",
    eyebrow: "Worth it?",
    intro: `The Ordinary Niacinamide 10% + Zinc 1% is a budget serum people buy for the look of oil control and pores. GlowGuide’s call: yes for oily or combination skin that tolerates 10% — not automatic if your face stings at that strength or you want a dewier, lower-drama bottle. Shop ${shop("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIACINAMIDE, TO_NIACINAMIDE_CA)}. For finish and strength tradeoffs versus Glow Recipe, read [Glow Recipe Dew Drops vs Ordinary niacinamide](/guides/glow-recipe-dew-drops-vs-ordinary-niacinamide) as a separate comparison — this page stays on whether the Ordinary bottle itself earns a spot. Beginner shortlist: [best niacinamide serum for beginners](/guides/best-niacinamide-serum-for-beginners).`,
    quickPicks: [
      pick(
        "Hero",
        "The Ordinary",
        "Niacinamide 10% + Zinc 1%",
        "Budget oil-and-pore serum when 10% agrees with you.",
        TO_NIACINAMIDE,
        TO_NIACINAMIDE_CA,
      ),
      pick(
        "Dewy alt",
        "Glow Recipe",
        "Watermelon Glow Niacinamide Dew Drops",
        "Lower-drama dewy niacinamide feel with a different finish.",
        DEW,
      ),
      pick(
        "Hydrator pair",
        "The Ordinary",
        "Hyaluronic Acid 2% + B5 (with Ceramides)",
        "Damp-skin hydration if niacinamide alone feels flat on dry cheeks.",
        TO_HA,
        TO_HA_CA,
      ),
    ],
    sections: [
      {
        heading: "Bottom line before the details",
        paragraphs: [
          "Buy The Ordinary Niacinamide 10% + Zinc 1% if you want an inexpensive leave-on aimed at shine and the look of pores, you already moisturize, and you can patch test a 10% niacinamide formula. Pass — or buffer heavily — if past niacinamide products burned, if your barrier is currently stripped, or if you mainly want a fragrant dewy makeup primer serum. Those shoppers often prefer Dew Drops for finish even when Ordinary wins on price and blunt strength.",
          `${shop("Amazon US and Canada listings for Ordinary niacinamide", TO_NIACINAMIDE, TO_NIACINAMIDE_CA)} keep checkout simple. The bottle is plain on purpose. You are shopping for a functional serum, not jar theater.`,
          "Niacinamide (vitamin B3) shows up in moisturizers and SPFs too. If your cream already includes a comfortable dose, a separate 10% serum may be redundant. Add a dedicated bottle when oiliness or pore appearance is still your main complaint after basics are steady.",
        ],
      },
      {
        heading: "What the formula is doing",
        paragraphs: [
          "Niacinamide is used in leave-ons for the look of oil control, pore appearance, and uneven tone support over time. Zinc PCA is included here as oil-look support. The serum is water-based and lightweight compared with cream moisturizers. It is not a retinoid, not a salicylic acid exfoliant, and not a spot-drying acne medication.",
          "Ten percent is on the strong side for many beginner faces. Some people tolerate it daily with no drama. Others tingle, flush, or feel dry, especially in the first week or when layered under too many other actives. That reaction is a reason to use less, buffer with moisturizer, switch to every other day, or choose a lower-commitment niacinamide product — not a reason to scrub harder.",
          "Pilling under silicone primers or sunscreen usually means too much product or not enough wait time. Use two to three drops for the face, not a dripping layer. Let it settle, then moisturize, then SPF in the morning.",
        ],
      },
      {
        heading: "Who should buy it — and who should wait",
        paragraphs: [
          "Strong fit: oily, combination, or pore-focused beginners who want one cheap leave-on; people building a [skincare routine under $50](/guides/skincare-routine-under-50); anyone who already likes fragrance-light clinical textures.",
          "Wait or choose differently: sensitive or freshly over-exfoliated skin; people who disliked 10% niacinamide before; shoppers who want watermelon-scented dew and makeup grip more than maximum niacinamide percentage. For a gentler on-ramp shortlist, use [best niacinamide serum for beginners](/guides/best-niacinamide-serum-for-beginners).",
          `Dewier alternative: ${shopGlow("Glow Recipe Watermelon Glow Niacinamide Dew Drops", DEW)}. Head-to-head finish, fragrance, and strength notes stay on [Dew Drops vs Ordinary niacinamide](/guides/glow-recipe-dew-drops-vs-ordinary-niacinamide) so this worth-it page does not swallow that comparison. Dupe shopping for Dew Drops remains on its own dupe page when price is the blocker.`,
        ],
      },
      {
        heading: "Price value against dewier options",
        paragraphs: [
          "Ordinary niacinamide is already near the floor of serum pricing. The value case is simple: low cost to test whether niacinamide agrees with your face, with zinc along for oil-look support. You are not paying for a gift-y bottle or a scented ritual.",
          "Dew Drops cost more and sell finish, slip under makeup, and a recognizable brand experience. That can be “worth it” for different reasons — consistency through joy — even when Ordinary is the sharper buy for dollars per milliliter of niacinamide. Neither bottle removes the need for cleanser, moisturizer, and sunscreen.",
          `If dryness shows up after niacinamide, add hydration rather than quitting moisture. ${shop("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)} on damp skin under cream is a common partner. Dry-climate sealing still matters: cream after serum beats serum alone in heated apartments.`,
        ],
      },
      {
        heading: "How to use it without a sting spiral",
        paragraphs: [
          "Patch test on the jaw for a few nights. Then apply on clean skin morning or night, wait a minute, moisturize. Morning users finish with sunscreen. Start every other day if you are reactive. A moisturizer-first buffer (cream, then a thinner serum layer) can soften the hit while you learn tolerance.",
          "With retinoids: many people use niacinamide in the morning and retinoid at night once each is tolerated alone. Read [can you use niacinamide with retinol](/guides/can-you-use-niacinamide-with-retinol) before stacking on the same night in week one. Burning or peeling means simplify — not add a third active.",
          "With acids: avoid debuting 10% niacinamide on the same nights you start a new BHA or AHA. Get one comfortable, then consider the other. Congestion still wants its own plan; niacinamide supports oil appearance but does not replace leave-on salicylic acid when blackheads are the main issue.",
        ],
      },
      {
        heading: "Comparison: Ordinary niacinamide vs Dew Drops vs HA support",
        paragraphs: [
          "Use this table to match bottle to goal. Strength and finish differ; “better” depends on what you optimize for.",
        ],
        table: {
          caption:
            "The Ordinary Niacinamide 10% + Zinc 1% compared with Glow Recipe Dew Drops and a plain HA hydrator.",
          headers: [
            "Product",
            "Niacinamide story",
            "Finish",
            "Best when",
            "Watch-outs",
            "Price band",
          ],
          rows: [
            [
              "The Ordinary Niacinamide 10% + Zinc 1%",
              "10% + zinc 1%",
              "Light, clinical serum",
              "Budget oil and pore goals",
              "10% can sting; can pill if over-applied",
              "$",
            ],
            [
              "Glow Recipe Niacinamide Dew Drops",
              "Lower-drama dew serum",
              "Dewy, makeup-friendly",
              "You want glow and ritual more than max %",
              "Fragrance; higher price",
              "$$",
            ],
            [
              "The Ordinary HA 2% + B5 (with Ceramides)",
              "Not a niacinamide treatment",
              "Watery hydrator",
              "You need damp-skin moisture support beside actives",
              "Needs a cream seal in dry air",
              "$",
            ],
          ],
        },
      },
      {
        heading: "A two-week trial that answers the worth-it question",
        paragraphs: [
          "Days 1–2: patch test only. Days 3–7: full face every other night or every other morning with moisturizer after. Photograph your T-zone in the same light so you are not judging shine by bathroom bulbs alone.",
          "Days 8–14: move toward daily use only if calm. If you sting, drop frequency or buffer. If you pill under SPF, use fewer drops. At the end of two weeks you should know whether Ordinary stays, whether Dew Drops fit your finish goals better, or whether niacinamide in a moisturizer is enough.",
          "Take the [quiz](/quiz) when the rest of the routine is still unclear. One serum rarely fixes a shelf that is missing sunscreen or a tolerable cream. Confirm ingredient mixes in the [ingredient checker](/tools/ingredient-checker) before you add retinoids or acids on top of a new 10% niacinamide habit.",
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
        title: "Balanced starter path",
        blurb: "Budget AM/PM shape where niacinamide can be the first leave-on.",
      },
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Oil-aware path when pores and shine share the mirror with congestion.",
      },
      {
        id: "combo-dullness-clinical",
        title: "Combination path",
        blurb: "When T-zone oil and cheek dullness disagree about serum texture.",
      },
    ],
    relatedGuides: [
      { slug: "best-niacinamide-serum-for-beginners", label: "Best niacinamide serum for beginners" },
      { slug: "glow-recipe-dew-drops-vs-ordinary-niacinamide", label: "Dew Drops vs Ordinary niacinamide" },
      { slug: "can-you-use-niacinamide-with-retinol", label: "Can you use niacinamide with retinol?" },
      { slug: "is-glow-recipe-dew-drops-worth-it", label: "Is Glow Recipe Dew Drops worth it?" },
      { slug: "niacinamide-for-oily-skin-and-pores", label: "Niacinamide for oily skin and pores" },
      { slug: "best-the-ordinary-products-for-beginners", label: "Best The Ordinary for beginners" },
      { slug: "skincare-routine-under-50", label: "Skincare routine under $50" },
      { slug: "is-cosrx-snail-mucin-worth-it", label: "Is COSRX snail mucin worth it?" },
    ],
    faqs: [
      {
        question: "Why does The Ordinary niacinamide sting for some people?",
        answer:
          "Ten percent is a high leave-on strength for some barriers, especially when skin is already dry or over-exfoliated. Use less product, buffer with moisturizer, reduce frequency, or switch to a gentler niacinamide option. Lasting burn or rash means stop.",
      },
      {
        question: "Is Dew Drops stronger than The Ordinary niacinamide?",
        answer:
          "Usually no. The Ordinary 10% + zinc is the blunter, higher-percentage bottle. Dew Drops emphasize finish and ritual. Compare them in depth on the Dew Drops vs Ordinary guide if finish is your main decision.",
      },
      {
        question: "Can I use this with retinol?",
        answer:
          "Many people do — often niacinamide in the morning and retinol at night after each is tolerated alone. See the dedicated niacinamide-with-retinol guide for pacing. Simplify immediately if you peel or burn.",
      },
    ],
  },
];
