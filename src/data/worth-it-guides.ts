import type { Guide, GuideShopProduct } from "@/data/guides";
import {
  amazonUrl,
  awinGlowRecipeUrl,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_PM = amazonUrl("B00365DABC");
const COSRX_SNAIL = amazonUrl("B00PBX3L7K");
const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_SQUALANE = amazonUrl("B0719WNNK4");
const TO_BHA = amazonUrl("B09NGJ1PRP");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const PC_BHA_AMZ = amazonUrl("B00949CTQQ");
const PROTINI = amazonUrl("B07934S6WK");
const DEW = awinGlowRecipeUrl("/products/watermelon-glow-niacinamide-dew-drops");
const CENTELLA = amazonUrl("B09B7DZVHS");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const HYDRO_BOOST = amazonUrl("B00NR1YQHM");
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const UNSEEN_AMZ = amazonUrl("B0DPNL864S");
const ELTAMD = amazonUrl("B002MSN3QQ");
const LANEIGE_DERM = dermstoreSearchLink("Laneige Lip Sleeping Mask");
const TATCHA_DEWY_DERM = dermstoreSearchLink("Tatcha The Dewy Skin Cream");

const DISCLOSURE =
  "Affiliate disclosure: product links on this page may earn us a commission through Amazon Associates (tag glowguidelove-20), Paula's Choice (CJ), Glow Recipe (Awin), and Supergoop or Dermstore (Rakuten). The price you pay stays the same. Check the retailer for live prices and availability.";

function pick(
  category: string,
  brand: string,
  name: string,
  reason: string,
  affiliateUrl: string,
): GuideShopProduct {
  return { category, brand, name, reason, affiliateUrl };
}

type WorthItInput = {
  slug: string;
  productName: string;
  title: string;
  description: string;
  verdict: string;
  introExtra?: string;
  suits: string;
  skip: string;
  ingredients: string;
  cons: string;
  cheaper: string;
  shop: GuideShopProduct[];
  relatedGuides: { slug: string; label: string }[];
  routines: { id: string; title: string; blurb: string }[];
  faqs: { question: string; answer: string }[];
};

function worthIt(input: WorthItInput): Guide {
  return {
    slug: input.slug,
    title: input.title,
    description: input.description,
    eyebrow: "Worth it?",
    intro: `${input.verdict}${input.introExtra ? ` ${input.introExtra}` : ""} Take the [skin quiz](/quiz) if you want a full matched routine instead of one bottle.`,
    quickPicks: input.shop,
    sections: [
      {
        heading: "Short verdict",
        paragraphs: [input.verdict],
      },
      {
        heading: "Who it suits (and who should skip)",
        paragraphs: [input.suits, input.skip],
      },
      {
        heading: "Key ingredients in plain words",
        paragraphs: [input.ingredients],
      },
      {
        heading: "Honest cons",
        paragraphs: [input.cons],
      },
      {
        heading: "Cheaper alternative",
        paragraphs: [input.cheaper],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
    ],
    routines: input.routines,
    relatedGuides: input.relatedGuides,
    faqs: input.faqs,
  };
}

/** “Is it worth it?” product guides — viral products with existing affiliate helpers only. */
export const worthItGuides: Guide[] = [
  worthIt({
    slug: "is-cerave-moisturizing-cream-worth-it",
    productName: "CeraVe Moisturizing Cream",
    title: "Is CeraVe Moisturizing Cream worth it?",
    description:
      "Honest take on CeraVe Moisturizing Cream: who the tub suits, key ceramides in plain words, cons, and cheaper or lighter alternatives.",
    verdict:
      "Yes for dry, tight, or barrier-stressed skin that wants a boring ceramide cream — not for oilier faces that hate heavy textures.",
    introExtra: `Shop the tub on Amazon ([shop on Amazon](${CERAVE_CREAM})).`,
    suits:
      "Suits dry, normal, or winter skin; post-exfoliant nights; face and body dryness. Also useful when a prestige cream is mostly jar theater.",
    skip: "Skip if you are very oily, fungal-acne cautious with rich creams, or you bounce off thick tub textures — try a lotion instead.",
    ingredients:
      "Ceramides help reseal the look of a depleted barrier. Hyaluronic acid pulls water; fatty alcohols and occlusives slow that water from leaving. Fragrance-free formula by design.",
    cons:
      "The tub can feel greasy on oily T-zones. Jar packaging is less travel-friendly than a pump. Texture is utilitarian, not “spa.”",
    cheaper: `If you only need a lighter face lotion, [CeraVe PM](/guides/best-moisturizer-for-combination-skin) territory or CeraVe PM itself ([shop on Amazon](${CERAVE_PM})) is often enough. Dry-skin shopping: [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin). Prestige cream context: [Drunk Elephant Protini dupe](/dupes/drunk-elephant-protini-dupe).`,
    shop: [
      pick("Hero", "CeraVe", "Moisturizing Cream", "Ceramide tub for dry cheeks.", CERAVE_CREAM),
      pick("Lighter alt", "CeraVe", "PM Facial Moisturizing Lotion", "When the tub feels too rich.", CERAVE_PM),
    ],
    relatedGuides: [
      { slug: "dry-skin-routine", label: "Dry skin routine" },
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
      { slug: "cerave-vs-la-roche-posay-moisturizer", label: "CeraVe vs La Roche-Posay moisturizer" },
      { slug: "skin-barrier-repair-routine", label: "Skin barrier repair routine" },
      { slug: "best-cerave-products-for-dry-skin", label: "Best CeraVe products for dry skin" },
      { slug: "best-drugstore-brands-for-sensitive-skin", label: "Best drugstore brands for sensitive skin" },
      { slug: "skincare-routine-under-50", label: "Skincare routine under $50" },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Dry-leaning routine where a rich cream earns its place.",
      },
    ],
    faqs: [
      {
        question: "Is CeraVe Moisturizing Cream worth buying over a prestige cream?",
        answer:
          "Often yes if your goal is dryness relief, not jar aesthetics. Prestige creams can feel nicer; ceramides and occlusion do the core job here.",
      },
      {
        question: "Can oily skin use the tub?",
        answer:
          "Some combination faces zone it on dry cheeks only. Fully oily skin usually prefers a lotion or gel cream.",
      },
      {
        question: "Face, body, or both?",
        answer:
          "Many people use the same tub on face and body. If face feels too heavy, keep the tub for body and use a lighter face lotion.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Cracking, eczema flares, or rashes that will not settle need a clinician.",
      },
    ],
  }),
  worthIt({
    slug: "is-cosrx-snail-mucin-worth-it",
    productName: "COSRX Snail Mucin",
    title: "Is COSRX Snail Mucin worth it?",
    description:
      "Honest take on COSRX Advanced Snail 96 Mucin Power Essence: hydration slip, who should patch-test, cons, and simpler hydrator swaps.",
    verdict:
      "Worth trying if you want a slippery K-beauty essence under cream — skip if snail ingredients make you uneasy or your skin prefers plain HA gels.",
    introExtra: `Verified Amazon listing ([shop on Amazon](${COSRX_SNAIL})).`,
    suits:
      "Suits dry or dehydrated skin that likes essence texture; people who already enjoy watery layers before cream.",
    skip: "Skip if you avoid animal-derived ingredients, react to ferments, or want the simplest possible hydrator — start with hyaluronic acid instead.",
    ingredients:
      "Snail secretion filtrate is marketed for hydration and the look of repair. The formula is mostly watery essence with supporting humectants — not a retinoid or acid treatment.",
    cons:
      "Texture can feel stringy. Results are comfort and hydration, not dramatic “glass skin” guarantees. Patch-test if you are new to snail mucin.",
    cheaper: `Budget damp-skin hydration: The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) ([shop on Amazon](${TO_HA})). See [how to use hyaluronic acid on dry skin](/guides/how-to-use-hyaluronic-acid-on-dry-skin) and [best hydrating toner for dry skin](/guides/best-hydrating-toner-for-dry-skin).`,
    shop: [
      pick("Hero", "COSRX", "Advanced Snail 96 Mucin Power Essence", "Slippery essence under cream.", COSRX_SNAIL),
      pick("Budget alt", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Plain damp-skin hydration.", TO_HA),
    ],
    relatedGuides: [
      { slug: "dry-skin-routine", label: "Dry skin routine" },
      { slug: "how-to-use-hyaluronic-acid-on-dry-skin", label: "How to use hyaluronic acid on dry skin" },
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
      { slug: "is-the-ordinary-niacinamide-worth-it", label: "Is The Ordinary Niacinamide worth it?" },
      { slug: "best-cosrx-products-for-acne", label: "Best COSRX products for acne" },
      { slug: "best-the-ordinary-products-for-acne", label: "Best The Ordinary for acne" },
      { slug: "skin-after-a-flight", label: "Skin after a flight" },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Hydration-forward dry routine shape.",
      },
    ],
    faqs: [
      {
        question: "Does snail mucin clear acne?",
        answer:
          "Treat it as a hydrator, not an acne treatment. Congestion still needs cleanser, optional BHA, and SPF habits.",
      },
      {
        question: "Is the stringy texture normal?",
        answer:
          "Yes for this essence. Warm a little between fingers or mix with moisturizer if the slip bothers you.",
      },
      {
        question: "Vegan alternative?",
        answer:
          "Use a plant-free or vegan-labeled HA serum or gel cream instead — for example The Ordinary HA on damp skin under cream.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent irritation after patch-testing means stop and talk to a clinician if needed.",
      },
    ],
  }),
  worthIt({
    slug: "is-the-ordinary-niacinamide-worth-it",
    productName: "The Ordinary Niacinamide 10% + Zinc 1%",
    title: "Is The Ordinary Niacinamide worth it?",
    description:
      "Honest take on The Ordinary Niacinamide 10% + Zinc 1%: oil and pore look, who should dilute or skip, cons, and dewier niacinamide swaps.",
    verdict:
      "Yes as a budget oil-and-pore serum for oily or combination skin — not automatic for sensitive faces that sting at 10%.",
    introExtra: `Shop on Amazon ([shop on Amazon](${TO_NIACINAMIDE})).`,
    suits:
      "Suits oily, combination, or pore-focused beginners who want one cheap leave-on. Fine under moisturizer morning or night when tolerated.",
    skip: "Skip or buffer if 10% niacinamide stings, pills under makeup, or you already use a gentler niacinamide in a moisturizer.",
    ingredients:
      "Niacinamide (vitamin B3) is used for the look of oil control, pores, and tone. Zinc PCA is included as an oil-look support. This is not a retinoid or exfoliating acid.",
    cons:
      "10% can tingle or dry some people. The dropper bottle is plain. Texture can pill if you use too much under silicone primers.",
    cheaper:
      "It already is the cheap lane. If you want a dewier, lower-commitment niacinamide feel, see [Glow Recipe Dew Drops vs Ordinary niacinamide](/guides/glow-recipe-dew-drops-vs-ordinary-niacinamide) or the [Dew Drops dupe](/dupes/glow-recipe-dew-drops-dupe) page. Beginner shortlist: [best niacinamide serum for beginners](/guides/best-niacinamide-serum-for-beginners).",
    shop: [
      pick("Hero", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Budget oil and pore look serum.", TO_NIACINAMIDE),
      pick("Dewy alt", "Glow Recipe", "Niacinamide Dew Drops", "Lower-drama dewy niacinamide vibe.", DEW),
    ],
    relatedGuides: [
      { slug: "best-niacinamide-serum-for-beginners", label: "Best niacinamide serum for beginners" },
      { slug: "niacinamide-for-oily-skin-and-pores", label: "Niacinamide for oily skin and pores" },
      { slug: "glow-recipe-dew-drops-vs-ordinary-niacinamide", label: "Dew Drops vs Ordinary niacinamide" },
      { slug: "oily-skin-routine", label: "Oily skin routine" },
      { slug: "best-the-ordinary-products-for-beginners", label: "Best The Ordinary for beginners" },
      { slug: "best-the-ordinary-products-for-acne", label: "Best The Ordinary for acne" },
      { slug: "canadian-skincare-brands", label: "Canadian skincare brands" },
      { slug: "skincare-routine-under-25", label: "Skincare routine under $25" },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Budget routine that already centers niacinamide.",
      },
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Oil-aware path when pores and breakouts overlap.",
      },
    ],
    faqs: [
      {
        question: "Should I use it every day?",
        answer:
          "Many people do morning and night once tolerated. Start once daily if you are reactive, and moisturize after.",
      },
      {
        question: "Can I mix it with retinol?",
        answer:
          "Usually yes — see [can you use niacinamide with retinol](/guides/can-you-use-niacinamide-with-retinol). Slow down if you burn or peel.",
      },
      {
        question: "Is zinc necessary?",
        answer:
          "It is part of this formula’s oil-look story. If zinc bothers you, choose a niacinamide-only serum instead.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent rash or sudden breakouts after a new serum need a clinician’s eye.",
      },
    ],
  }),
  worthIt({
    slug: "is-paulas-choice-2-bha-worth-it",
    productName: "Paula's Choice 2% BHA",
    title: "Is Paula's Choice 2% BHA worth it?",
    description:
      "Honest take on Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant: clogged pores, who should start slow, cons, and budget salicylic options.",
    verdict:
      "Worth it if clogged pores and texture are your main complaint and you will start a few nights a week — not a casual toner for sensitive beginners.",
    introExtra: `Shop Paula's Choice ([shop Paula's Choice](${PC_BHA}); [also on Amazon](${PC_BHA_AMZ})).`,
    suits:
      "Suits oily, combination, or congestion-prone skin that already tolerates leave-on acids. Blackheads and rough texture are the usual fit.",
    skip: "Skip as a surprise gift for sensitive, peeling, or retinoid-new skin. Pregnancy: check with your doctor or midwife before leave-on BHA — we do not give medical clearance.",
    ingredients:
      "Salicylic acid (BHA) is oil-soluble and used to clear debris inside pores. The liquid vehicle helps it spread thinly. This is an exfoliant, not a moisturizer.",
    cons:
      "Can dry or sting if you overuse it. Price is higher than drugstore BHA. Results take consistent weeks, not one overnight “pore erase.”",
    cheaper: `The Ordinary Salicylic Acid 2% Anhydrous Solution is a budget leave-on direction ([shop on Amazon](${TO_BHA})). Compare habits in [best BHA exfoliant for beginners](/guides/best-bha-exfoliant-for-beginners) and [Paula's Choice BHA vs Ordinary salicylic acid](/guides/paulas-choice-bha-vs-ordinary-salicylic-acid).`,
    shop: [
      pick("Hero", "Paula's Choice", "2% BHA Liquid Exfoliant", "Cult leave-on for clogged pores.", PC_BHA),
      pick("Budget alt", "The Ordinary", "Salicylic Acid 2% Anhydrous Solution", "Cheaper leave-on BHA lane.", TO_BHA),
    ],
    relatedGuides: [
      { slug: "best-bha-exfoliant-for-beginners", label: "Best BHA exfoliant for beginners" },
      { slug: "acne-skincare-routine", label: "Acne skincare routine" },
      { slug: "how-to-get-rid-of-closed-comedones", label: "How to get rid of closed comedones" },
      { slug: "purging-vs-breakout", label: "Purging vs breakout" },
      { slug: "best-paulas-choice-products-for-beginners", label: "Best Paula's Choice for beginners" },
      { slug: "body-and-back-acne-routine", label: "Body and back acne routine" },
      { slug: "ingrown-hairs-and-razor-bumps", label: "Ingrown hairs and razor bumps" },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Acne-aware routine built around leave-on BHA habits.",
      },
    ],
    faqs: [
      {
        question: "How often should beginners use it?",
        answer:
          "Start two or three nights a week after cleansing, before moisturizer. Increase only if your skin stays comfortable.",
      },
      {
        question: "Can I use it with retinol the same night?",
        answer:
          "Many people should not at first. Alternate nights until you know your tolerance.",
      },
      {
        question: "Is the price justified?",
        answer:
          "You pay for a leave-on liquid people finish and repurchase. Drugstore BHA can work; this one is about texture and consistency, not magic.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Cystic or scarring acne needs a clinician — not only a BHA bottle.",
      },
    ],
  }),
  worthIt({
    slug: "is-drunk-elephant-protini-worth-it",
    productName: "Drunk Elephant Protini",
    title: "Is Drunk Elephant Protini worth it?",
    description:
      "Honest take on Drunk Elephant Protini Polypeptide Cream: peptide moisturizer feel, who should save money, cons, and drugstore cream alternatives.",
    verdict:
      "Worth it if you love the peptide cream texture and will use the jar — skip if you mainly need ceramides and a tub will do the same job for less.",
    introExtra: `Shop on Amazon ([shop on Amazon](${PROTINI})). Compare cheaper creams on the [Protini dupe](/dupes/drunk-elephant-protini-dupe) page.`,
    suits:
      "Suits dry to normal skin that wants a richer cream with a clean-leaning brand story. Fine after retinoid nights when a bland cream feels too flat.",
    skip: "Skip if your budget is the priority or you break out easily in rich creams — try CeraVe or a gel cream first.",
    ingredients:
      "Signal peptides are marketed for the look of firmness. Supporting humectants and emollients do everyday moisturizing. Fragrance-aware shoppers should still read the full list.",
    cons:
      "Price is prestige. Jar packaging. Moisturizing job overlaps cheaper ceramide creams. Not a retinoid substitute.",
    cheaper: `CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})) covers dryness for less. Full comparison: [Drunk Elephant Protini dupe](/dupes/drunk-elephant-protini-dupe). Dry picks: [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin).`,
    shop: [
      pick("Hero", "Drunk Elephant", "Protini Polypeptide Cream", "Peptide cream jar energy.", PROTINI),
      pick("Budget alt", "CeraVe", "Moisturizing Cream", "Ceramide tub when prestige is optional.", CERAVE_CREAM),
    ],
    relatedGuides: [
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
      { slug: "anti-aging-skincare-routine", label: "Anti-aging skincare routine" },
      { slug: "best-skincare-products-2026-dry-skin", label: "Best skincare products for dry skin (2026)" },
      { slug: "is-cerave-moisturizing-cream-worth-it", label: "Is CeraVe Moisturizing Cream worth it?" },
      { slug: "best-cerave-products-for-dry-skin", label: "Best CeraVe products for dry skin" },
      { slug: "after-christmas-skincare-sales-2026", label: "After-Christmas skincare sales 2026" },
      { slug: "skincare-routine-under-50", label: "Skincare routine under $50" },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Clean-leaning dry routine that already uses Protini in some builds.",
      },
    ],
    faqs: [
      {
        question: "Does Protini replace retinol?",
        answer:
          "No. Think moisturizer with peptides, not a retinoid treatment night.",
      },
      {
        question: "Is the jar a deal-breaker?",
        answer:
          "Only if hygiene or travel matter to you. Scoop with clean hands or a spatula.",
      },
      {
        question: "When is CeraVe the smarter buy?",
        answer:
          "When dryness relief is the goal and you do not care about the prestige cream feel.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent irritation or rashes need a clinician.",
      },
    ],
  }),
  worthIt({
    slug: "is-glow-recipe-dew-drops-worth-it",
    productName: "Glow Recipe Dew Drops",
    title: "Is Glow Recipe Dew Drops worth it?",
    description:
      "Honest take on Glow Recipe Watermelon Glow Niacinamide Dew Drops: dewy finish, fragrance tradeoffs, cons, and The Ordinary niacinamide alternative.",
    verdict:
      "Worth it if you want a dewy niacinamide serum with a fun texture — skip if you need fragrance-free or maximum strength on a budget.",
    introExtra: `Shop on Glow Recipe ([shop on Glow Recipe](${DEW})). Compare strength and finish in [Dew Drops vs Ordinary niacinamide](/guides/glow-recipe-dew-drops-vs-ordinary-niacinamide).`,
    suits:
      "Suits combination or normal skin chasing glow; makeup days that like a dewy base layer after patch-testing fragrance.",
    skip: "Skip if fragrance bothers you, you want a bare-bones 10% niacinamide, or you prefer matte finishes.",
    ingredients:
      "Niacinamide at a milder advertised strength than many 10% serums, plus watermelon and supporting humectants for a dewy feel. Not an exfoliating acid.",
    cons:
      "Scent and “watermelon” story are polarizing. Price is higher than The Ordinary. Glow is finish, not a clinical award.",
    cheaper: `The Ordinary Niacinamide 10% + Zinc 1% ([shop on Amazon](${TO_NIACINAMIDE})). Dupes and texture notes: [Glow Recipe Dew Drops dupe](/dupes/glow-recipe-dew-drops-dupe).`,
    shop: [
      pick("Hero", "Glow Recipe", "Niacinamide Dew Drops", "Dewy niacinamide gift texture.", DEW),
      pick("Budget alt", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Fragrance-light budget niacinamide.", TO_NIACINAMIDE),
    ],
    relatedGuides: [
      { slug: "glow-recipe-dew-drops-vs-ordinary-niacinamide", label: "Dew Drops vs Ordinary niacinamide" },
      { slug: "best-niacinamide-serum-for-beginners", label: "Best niacinamide serum for beginners" },
      { slug: "combination-skin-routine", label: "Combination skin routine" },
      { slug: "how-to-fix-dull-skin", label: "How to fix dull skin" },
      { slug: "best-inkey-list-products-for-beginners", label: "Best Inkey List for beginners" },
      { slug: "is-the-ordinary-niacinamide-worth-it", label: "Is The Ordinary niacinamide worth it?" },
      { slug: "skincare-routine-for-humid-weather", label: "Skincare for humid weather" },
    ],
    routines: [
      {
        id: "combo-dullness-clinical",
        title: "The Radiance Booster",
        blurb: "Combination skin that wants glow-leaning steps.",
      },
    ],
    faqs: [
      {
        question: "Is Dew Drops stronger than The Ordinary?",
        answer:
          "Usually no — The Ordinary’s 10% + zinc is the stronger, blunter bottle. Dew Drops sell finish and ritual.",
      },
      {
        question: "Will it replace moisturizer?",
        answer:
          "Not for most dry skin. Use it under a cream or gel cream.",
      },
      {
        question: "Fragrance-sensitive?",
        answer:
          "Patch-test or choose fragrance-light Ordinary niacinamide instead.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Stop if you react and see a clinician if irritation persists.",
      },
    ],
  }),
  worthIt({
    slug: "is-laneige-lip-sleeping-mask-worth-it",
    productName: "Laneige Lip Sleeping Mask",
    title: "Is Laneige Lip Sleeping Mask worth it?",
    description:
      "Honest take on Laneige Lip Sleeping Mask: overnight jelly lip balm ritual, scent tradeoffs, cons, and simpler occlusive alternatives.",
    verdict:
      "Worth it if you love the jelly mask ritual and scent — skip if you only need bland occlusion and a drugstore ointment will do.",
    introExtra: `Find current stock via Dermstore search ([search Dermstore](${LANEIGE_DERM})). Cheaper seals: [Laneige Lip Sleeping Mask dupe](/dupes/laneige-lip-sleeping-mask-dupe).`,
    suits:
      "Suits people who remember overnight lip care because the texture feels like a treat. Dry winter lips that like a thick balm layer.",
    skip: "Skip if you avoid flavored/scented lip products or want the cheapest occlusive possible.",
    ingredients:
      "Humectants pull water; emollients and oils slow water loss on lips. Scent or flavor variants are part of the brand experience — check the label for your preference.",
    cons:
      "You pay for ritual and packaging. Scented variants bother some mouths. Plain ointment is less fun and often enough.",
    cheaper: `The Ordinary 100% Plant-Derived Squalane as a minimal oil seal ([shop on Amazon](${TO_SQUALANE})) or a plain occlusive ointment. See the [Laneige Lip Sleeping Mask dupe](/dupes/laneige-lip-sleeping-mask-dupe) page.`,
    shop: [
      pick("Hero", "Laneige", "Lip Sleeping Mask", "Overnight jelly lip mask ritual.", LANEIGE_DERM),
      pick("Minimal alt", "The Ordinary", "100% Plant-Derived Squalane", "Simple oil seal for lips and dry patches.", TO_SQUALANE),
    ],
    relatedGuides: [
      { slug: "winter-skincare-routine-for-dry-skin", label: "Winter skincare routine for dry skin" },
      { slug: "post-holiday-skin-recovery", label: "Post-holiday skin recovery" },
      { slug: "skin-barrier-repair-routine", label: "Skin barrier repair routine" },
      { slug: "is-cerave-moisturizing-cream-worth-it", label: "Is CeraVe Moisturizing Cream worth it?" },
      { slug: "skincare-routine-for-travel", label: "Skincare routine for travel" },
      { slug: "skin-after-a-flight", label: "Skin after a flight" },
      { slug: "boxing-day-skincare-sales-2026", label: "Boxing Day skincare sales 2026" },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "Dry-weather routine when lips and cheeks both need seals.",
      },
    ],
    faqs: [
      {
        question: "Do I need it if I already use chapstick?",
        answer:
          "Only if you want a thicker overnight mask feel. Day balm habits can stay the same.",
      },
      {
        question: "Is Aquaphor basically the same?",
        answer:
          "Similar job (occlusion), different texture and scent ritual. Many people are fine with ointment.",
      },
      {
        question: "Can I use it on day skin?",
        answer:
          "It is marketed for lips overnight. Keep facial moisturizers for the face unless a clinician says otherwise.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Cracked lips that bleed or will not heal need a clinician.",
      },
    ],
  }),
  worthIt({
    slug: "is-tatcha-dewy-skin-cream-worth-it",
    productName: "Tatcha The Dewy Skin Cream",
    title: "Is Tatcha The Dewy Skin Cream worth it?",
    description:
      "Honest take on Tatcha The Dewy Skin Cream: rich dewy moisturizer for dry skin, who should save, cons, and drugstore cream alternatives.",
    verdict:
      "Worth it if dry skin wants a dewy prestige cream you will actually finish — skip if a ceramide tub meets the same dryness goal for less.",
    introExtra: `Find current stock via Dermstore search ([search Dermstore](${TATCHA_DEWY_DERM})). Compare: [Tatcha Dewy Skin Cream dupe](/dupes/tatcha-dewy-skin-cream-dupe).`,
    suits:
      "Suits dry or depleted skin that likes a glow finish. People who already moisturize twice daily and want a nicer cream feel.",
    skip: "Skip if you are oily, prefer matte, or the Water Cream sister is already rich enough — see [Tatcha Water Cream dupe](/dupes/tatcha-water-cream-dupe).",
    ingredients:
      "Humectants and emollients for dry-skin moisture; botanical storytelling is brand positioning. Always check the live ingredient list if you are fragrance-reactive.",
    cons:
      "Prestige price. Dewy finish can look shiny on combination T-zones. Moisturizing fundamentals overlap cheaper creams.",
    cheaper: `CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})) or La Roche-Posay Toleriane Double Repair ([shop on Amazon](${LRP_TOLERIANE})). Full notes: [Tatcha Dewy Skin Cream dupe](/dupes/tatcha-dewy-skin-cream-dupe).`,
    shop: [
      pick("Hero", "Tatcha", "The Dewy Skin Cream", "Rich dewy cream for dry skin.", TATCHA_DEWY_DERM),
      pick("Budget alt", "CeraVe", "Moisturizing Cream", "Ceramide seal without prestige pricing.", CERAVE_CREAM),
    ],
    relatedGuides: [
      { slug: "best-moisturizer-for-dry-skin", label: "Best moisturizer for dry skin" },
      { slug: "winter-skincare-routine-for-dry-skin", label: "Winter skincare routine for dry skin" },
      { slug: "is-drunk-elephant-protini-worth-it", label: "Is Drunk Elephant Protini worth it?" },
      { slug: "is-cerave-moisturizing-cream-worth-it", label: "Is CeraVe Moisturizing Cream worth it?" },
      { slug: "best-cerave-products-for-dry-skin", label: "Best CeraVe products for dry skin" },
      { slug: "after-christmas-skincare-sales-2026", label: "After-Christmas skincare sales 2026" },
    ],
    routines: [
      {
        id: "dry-aging-clinical-premium",
        title: "The Age-Defying Ritual",
        blurb: "Richer cream path when dry skin also wants actives.",
      },
    ],
    faqs: [
      {
        question: "Dewy Skin Cream vs Water Cream?",
        answer:
          "Dewy is the richer sister for drier skin. Water Cream is lighter for combination faces.",
      },
      {
        question: "Will it fix wrinkles alone?",
        answer:
          "No cream replaces sunscreen and, when appropriate, a retinoid conversation with a clinician. This is moisturizer.",
      },
      {
        question: "When should I buy CeraVe instead?",
        answer:
          "When budget or barrier basics matter more than dewy prestige texture.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent dryness with cracking needs a clinician.",
      },
    ],
  }),
  worthIt({
    slug: "is-skin1004-centella-ampoule-worth-it",
    productName: "SKIN1004 Centella Ampoule",
    title: "Is SKIN1004 Centella Ampoule worth it?",
    description:
      "Honest take on SKIN1004 Madagascar Centella Ampoule: soothing watery layer, who should patch-test, cons, and niacinamide alternatives.",
    verdict:
      "Worth a try as a budget soothing ampoule for reactive or dryness-prone skin — not a cure for medical redness conditions.",
    introExtra: `Shop on Amazon ([shop on Amazon](${CENTELLA})). Compare lanes in [centella vs niacinamide for redness](/guides/centella-vs-niacinamide-for-redness).`,
    suits:
      "Suits dry or sensitive-leaning skin that wants a watery calming layer under cream. Useful after over-exfoliation weeks once stinging settles.",
    skip: "Skip if you need oil control more than soothing — niacinamide may fit better — or if botanical extracts usually bother you.",
    ingredients:
      "Centella asiatica extract is used in many K-beauty soothing formulas. The ampoule is mostly water-light hydration support, not a steroid or prescription.",
    cons:
      "“Soothing” is comfort language, not a rosacea diagnosis. Extract formulas vary; patch-test. Will not replace SPF or a short routine.",
    cheaper:
      "It is already budget-friendly. If oil and pores are the real issue, The Ordinary Niacinamide may be the better spend — see [centella vs niacinamide for redness](/guides/centella-vs-niacinamide-for-redness).",
    shop: [
      pick("Hero", "SKIN1004", "Madagascar Centella Ampoule", "Watery soothing ampoule layer.", CENTELLA),
      pick("Alt lane", "The Ordinary", "Niacinamide 10% + Zinc 1%", "When oil look is the bigger complaint.", TO_NIACINAMIDE),
    ],
    relatedGuides: [
      { slug: "centella-vs-niacinamide-for-redness", label: "Centella vs niacinamide for redness" },
      { slug: "sensitive-skin-routine", label: "Sensitive skin routine" },
      { slug: "how-to-calm-irritated-red-skin", label: "How to calm irritated red skin" },
      { slug: "fragrance-free-skincare-routine-for-sensitive-skin", label: "Fragrance-free sensitive routine" },
      { slug: "best-la-roche-posay-products-for-sensitive-skin", label: "Best La Roche-Posay for sensitive skin" },
      { slug: "scarf-and-mask-irritation", label: "Scarf and mask irritation" },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "The Calm Restore",
        blurb: "Short calm routine when reactivity is the constraint.",
      },
    ],
    faqs: [
      {
        question: "Will this clear rosacea?",
        answer:
          "No. Cosmetic soothing is not a medical protocol. See a clinician for persistent facial redness.",
      },
      {
        question: "Can I use it with niacinamide?",
        answer:
          "Many people can, but introduce one at a time. If both tingle, keep only the gentler option.",
      },
      {
        question: "Morning or night?",
        answer:
          "Either, on clean skin under moisturizer. Keep SPF in the morning.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Burning, swelling, or spreading rash needs clinical care.",
      },
    ],
  }),
  worthIt({
    slug: "is-la-roche-posay-toleriane-worth-it",
    productName: "La Roche-Posay Toleriane Double Repair",
    title: "Is La Roche-Posay Toleriane Double Repair worth it?",
    description:
      "Honest take on La Roche-Posay Toleriane Double Repair moisturizer: barrier lotion for sensitive skin, cons, and CeraVe cream alternatives. (Swapped in for Cicaplast — same brand family, verified Amazon link already on GlowGuide.)",
    verdict:
      "Worth it as a fragrance-aware barrier lotion for sensitive or depleted skin — skip if you need a rich tub cream or a gel for oily shine.",
    introExtra: `Shop on Amazon ([shop on Amazon](${LRP_TOLERIANE})). We feature Toleriane here because Cicaplast Baume lacks a verified GlowGuide affiliate URL yet.`,
    suits:
      "Suits sensitive, dry-to-normal, or post-irritation skin that wants ceramides and niacinamide in a lotion. Good everyday face moisturizer.",
    skip: "Skip if you want a thick balm occlusive only, or a matte gel for very oily skin.",
    ingredients:
      "Ceramides support the look of barrier lipids. Niacinamide adds tone and oil-look support. Prebiotic thermal water is brand positioning — judge by how your skin feels after a week.",
    cons:
      "Lotion may feel light for very dry winter cheeks (layer or switch to a richer cream). Not a treatment for medical dermatitis.",
    cheaper: `CeraVe Moisturizing Cream ([shop on Amazon](${CERAVE_CREAM})) or CeraVe PM ([shop on Amazon](${CERAVE_PM})). Compare: [CeraVe vs La Roche-Posay moisturizer](/guides/cerave-vs-la-roche-posay-moisturizer).`,
    shop: [
      pick("Hero", "La Roche-Posay", "Toleriane Double Repair", "Barrier lotion for reactive skin.", LRP_TOLERIANE),
      pick("Budget alt", "CeraVe", "Moisturizing Cream", "Richer ceramide cream alternative.", CERAVE_CREAM),
    ],
    relatedGuides: [
      { slug: "sensitive-skin-routine", label: "Sensitive skin routine" },
      { slug: "cerave-vs-la-roche-posay-moisturizer", label: "CeraVe vs La Roche-Posay moisturizer" },
      { slug: "best-ceramide-moisturizer-for-sensitive-skin", label: "Best ceramide moisturizer for sensitive skin" },
      { slug: "skin-barrier-repair-routine", label: "Skin barrier repair routine" },
      { slug: "best-la-roche-posay-products-for-sensitive-skin", label: "Best La Roche-Posay for sensitive skin" },
      { slug: "best-drugstore-skincare-in-canada", label: "Best drugstore skincare in Canada" },
      { slug: "perioral-dermatitis-routine", label: "Perioral dermatitis routine" },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "The Calm Restore",
        blurb: "Sensitive routine shape that pairs with barrier lotions.",
      },
    ],
    faqs: [
      {
        question: "Is this the same as Cicaplast Baume?",
        answer:
          "No. Toleriane Double Repair is a daily moisturizer lotion. Cicaplast is a different balm product we do not affiliate-link yet.",
      },
      {
        question: "Can oily skin use it?",
        answer:
          "Some combination faces do. Very oily skin may prefer a lighter gel — try and watch for shine.",
      },
      {
        question: "Morning and night?",
        answer:
          "Yes for most people, with sunscreen every morning as the last step.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent dermatitis or burning needs a clinician.",
      },
    ],
  }),
  worthIt({
    slug: "is-supergoop-unseen-sunscreen-worth-it",
    productName: "Supergoop Unseen Sunscreen",
    title: "Is Supergoop Unseen Sunscreen worth it?",
    description:
      "Honest take on Supergoop Unseen Sunscreen SPF 50: clear primer-feel SPF, who should choose mineral instead, cons, and drugstore SPF swaps.",
    verdict:
      "Worth it if you will wear facial SPF more often because of the clear, primer-like finish — skip if you need mineral-only filters or a cheaper lotion SPF.",
    introExtra: `Shop Supergoop ([shop on Supergoop](${UNSEEN}); [also on Amazon](${UNSEEN_AMZ})). Deep dive: [Supergoop Unseen for oily skin](/guides/supergoop-unseen-sunscreen-for-oily-skin). Compare finishes in the [sunscreen finder](/tools/sunscreen-finder), and see [how long does sunscreen last](/guides/how-long-does-sunscreen-last) before restocking a half-used tube.`,
    suits:
      "Suits oily or combination makeup days, people who hate white cast, and anyone who skips cream SPFs.",
    skip: "Skip if you prefer mineral zinc formulas only, or EltaMD / drugstore lotion SPFs already stick in your routine for less money.",
    ingredients:
      "Chemical (organic) UV filters for broad-spectrum protection in a clear gel-cream vehicle. Silicone-leaning finish is why it feels like primer — check the label if silicones bother you.",
    cons:
      "Price is mid-prestige. Not mineral. Some faces still get congestion — watch and switch if pores protest. No SPF replaces shade or reapplication outdoors.",
    cheaper: `EltaMD UV Clear SPF 46 ([shop on Amazon](${ELTAMD})) or compare finishes in [Supergoop Unseen vs Anthelios](/guides/supergoop-unseen-vs-la-roche-posay-anthelios). Dupes: [Supergoop Unseen sunscreen dupe](/dupes/supergoop-unseen-sunscreen-dupe). Rough out a full stack in the [routine cost calculator](/tools/routine-cost-calculator).`,
    shop: [
      pick("Hero", "Supergoop!", "Unseen Sunscreen SPF 50", "Clear primer-feel facial SPF.", UNSEEN),
      pick("Alt SPF", "EltaMD", "UV Clear SPF 46", "Oil-aware fluid SPF many faces refill.", ELTAMD),
    ],
    relatedGuides: [
      { slug: "supergoop-unseen-sunscreen-for-oily-skin", label: "Supergoop Unseen for oily skin" },
      { slug: "best-sunscreen-for-oily-skin", label: "Best sunscreen for oily skin" },
      { slug: "best-sunscreen-for-acne-prone-skin", label: "Best sunscreen for acne-prone skin" },
      { slug: "mineral-vs-chemical-sunscreen-for-sensitive-skin", label: "Mineral vs chemical sunscreen" },
      { slug: "best-sunscreens-you-can-buy-in-canada", label: "Best sunscreens you can buy in Canada" },
      { slug: "how-long-does-sunscreen-last", label: "How long does sunscreen last?" },
      { slug: "skincare-routine-for-travel", label: "Skincare routine for travel" },
      { slug: "skin-after-a-flight", label: "Skin after a flight" },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Oil-aware routine where wearable SPF matters.",
      },
    ],
    faqs: [
      {
        question: "Does Unseen replace moisturizer?",
        answer:
          "Some oily faces use it alone. Dry skin usually still wants a light moisturizer underneath.",
      },
      {
        question: "Is it non-comedogenic?",
        answer:
          "Labels and experiences vary. It is popular for oily makeup days; switch if you congest.",
      },
      {
        question: "Mineral alternative?",
        answer:
          "Look at zinc-forward facial SPFs such as EltaMD UV Physical or CeraVe mineral options — finish will differ.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. SPF choice for medical photosensitivity belongs with a clinician.",
      },
    ],
  }),
  worthIt({
    slug: "is-neutrogena-hydro-boost-worth-it",
    productName: "Neutrogena Hydro Boost Water Gel",
    title: "Is Neutrogena Hydro Boost worth it?",
    description:
      "Honest take on Neutrogena Hydro Boost Water Gel: drugstore gel moisturizer, who should pick a richer cream, cons, and oil-free alternatives. (Swapped in for Bubble Slam Dunk — Hydro Boost already has verified GlowGuide Amazon links.)",
    verdict:
      "Worth it as an easy drugstore gel cream for oily or combination skin — skip if you are very dry and need a ceramide tub.",
    introExtra: `Shop on Amazon ([shop on Amazon](${HYDRO_BOOST})). Bubble Slam Dunk is not in our affiliate catalog yet, so we review Hydro Boost — a similar viral gel-moisturizer search.`,
    suits:
      "Suits oily, combination, or dehydrated-oily skin that wants hyaluronic gel texture without prestige pricing.",
    skip: "Skip if fragrance-free-only is required and your local bottle includes fragrance you dislike — read the label — or if cheeks crack without richer cream.",
    ingredients:
      "Hyaluronic acid and glycerin-style humectants pull water into the upper skin. Gel texture feels light; it is still a moisturizer, not a treatment serum.",
    cons:
      "Some versions include fragrance — check your bottle. May feel thin in dry winter air. Not a barrier balm.",
    cheaper:
      "It is already drugstore. If you need richer seal, CeraVe cream; if you need oil-free clinical gel, Paula's Choice CLEAR — see [best lightweight moisturizer for oily skin](/guides/best-lightweight-moisturizer-for-oily-skin).",
    shop: [
      pick("Hero", "Neutrogena", "Hydro Boost Water Gel", "Drugstore gel moisturizer energy.", HYDRO_BOOST),
      pick("Richer alt", "CeraVe", "Moisturizing Cream", "When gel is not enough in winter.", CERAVE_CREAM),
      pick("Oil-free alt", "Paula's Choice", "CLEAR Oil-Free Moisturizer", "Clinical oil-free gel-cream lane.", cjPaulasChoiceUrl("/clear-oil-free-moisturizer/380.html")),
    ],
    relatedGuides: [
      { slug: "best-lightweight-moisturizer-for-oily-skin", label: "Best lightweight moisturizer for oily skin" },
      { slug: "oily-skin-routine", label: "Oily skin routine" },
      { slug: "best-moisturizer-for-oily-skin", label: "Best moisturizer for oily skin" },
      { slug: "drugstore-skincare-routine", label: "Drugstore skincare routine under $50" },
      { slug: "best-drugstore-brands-for-sensitive-skin", label: "Best drugstore brands for sensitive skin" },
      { slug: "best-drugstore-skincare-in-canada", label: "Best drugstore skincare in Canada" },
      { slug: "skincare-routine-under-50", label: "Skincare routine under $50" },
    ],
    routines: [
      {
        id: "normal-maintenance-any",
        title: "The Everyday Glow",
        blurb: "Simple daily routine when gel moisture is enough.",
      },
    ],
    faqs: [
      {
        question: "Why not Bubble Slam Dunk on this page?",
        answer:
          "We only link products with verified GlowGuide affiliate helpers. Hydro Boost fills the same viral gel-moisturizer intent with a known Amazon ASIN.",
      },
      {
        question: "Can acne-prone skin use Hydro Boost?",
        answer:
          "Many oily faces like the gel. Individual formulas vary — patch-test if you are reactive.",
      },
      {
        question: "Morning and night?",
        answer:
          "Yes for most people, under sunscreen in the morning.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Persistent breakouts or rashes need a clinician.",
      },
    ],
  }),
];
