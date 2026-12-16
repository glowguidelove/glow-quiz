import type { Guide, GuideShopProduct } from "@/data/guides";
import {
  amazonUrl,
  amazonCaUrl,
  cjPaulasChoiceUrl,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_CREAM_CA = amazonCaUrl("B087GNBPXT");
const CERAVE_PM = amazonUrl("B00365DABC");
const TO_BHA = amazonUrl("B09NGJ1PRP");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const PC_BHA_AMZ = amazonUrl("B00949CTQQ");
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const UNSEEN_AMZ = amazonUrl("B0DPNL864S");
const ELTAMD = amazonUrl("B002MSN3QQ");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const PROTINI = amazonUrl("B07934S6WK");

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

function shop(label: string, url: string, ca?: string): string {
  if (ca) {
    return `${label} ([shop](${url}); [Amazon.ca](${ca}))`;
  }
  return `${label} ([shop](${url}))`;
}

/** Deep GlowGuide “worth it” guides — batch D. Export only; wire into the catalog separately. */
export const batchDGuides: Guide[] = [
  {
    slug: "is-supergoop-unseen-sunscreen-worth-it",
    title: "Is Supergoop Unseen Sunscreen worth it?",
    description:
      "GlowGuide take on Supergoop Unseen Sunscreen SPF 50: clear primer-feel SPF, price value, mineral skip path, EltaMD alternative, and outdoor reapplication habits.",
    eyebrow: "Worth it?",
    intro: `Supergoop Unseen Sunscreen SPF 50 earns a yes when the clear, silicone-leaning, primer-like finish is the reason you finally wear facial SPF every morning — not when you need a mineral-only filter or the cheapest lotion tube on the shelf. Shop Unseen on Supergoop (${shop("Unseen SPF 50", UNSEEN)}) or Amazon (${shop("Amazon listing", UNSEEN_AMZ)}). For oily-skin wear notes see [Supergoop Unseen for oily skin](/guides/supergoop-unseen-sunscreen-for-oily-skin); for finish comparisons see [Unseen vs Anthelios](/guides/supergoop-unseen-vs-la-roche-posay-anthelios). Prefer a formula twin hunt? Start at the [Unseen sunscreen dupe](/dupes/supergoop-unseen-sunscreen-dupe) page — that page is about cheaper texture matches, while this guide answers whether the original bottle is worth buying. Take the [skin quiz](/quiz) if you want a full matched routine instead of one SPF decision.`,
    quickPicks: [
      pick(
        "Hero SPF",
        "Supergoop!",
        "Unseen Sunscreen SPF 50",
        "Clear primer-feel facial SPF for makeup mornings.",
        UNSEEN,
      ),
      pick(
        "Alt SPF",
        "EltaMD",
        "UV Clear SPF 46",
        "Oil-aware fluid many faces refill when Unseen feels optional.",
        ELTAMD,
      ),
      pick(
        "Backup listing",
        "Supergoop!",
        "Unseen Sunscreen SPF 50 (Amazon)",
        "Same hero formula when marketplace shipping is easier.",
        UNSEEN_AMZ,
      ),
    ],
    sections: [
      {
        heading: "What Unseen actually is",
        paragraphs: [
          "Unseen is a broad-spectrum SPF 50 facial sunscreen built around chemical (organic) UV filters in a clear gel-cream vehicle. The marketing hook is the finish: it looks invisible on most skin tones, layers under makeup like a gripping primer, and skips the chalky cast people associate with older mineral creams. That primer feel comes from a silicone-leaning texture — useful if you want grip under foundation, less useful if silicones already pill or congest you.",
          "It is still sunscreen first. The primer comparison describes wear, not a free pass to skip moisturizer when your cheeks are dry, and not a substitute for shade, hats, or reapplication when you are outdoors for hours. GlowGuide reviews products as shopping editors: we compare texture, habit fit, and price — we do not run a lab or claim dermatologist clearance for every face.",
          `If you already love a fluid clinical SPF and never skip it, Unseen is optional. If cream SPFs make you ghost your morning routine, the clear gel is often the product that finally sticks. ${shop("Shop Unseen on Supergoop", UNSEEN)} when you want the brand site; ${shop("shop the Amazon listing", UNSEEN_AMZ)} when Prime timing matters.`,
        ],
      },
      {
        heading: "Who it is for (and who should walk away)",
        paragraphs: [
          "Unseen fits oily and combination faces that hate white cast, makeup days that need a smooth base, and anyone who has abandoned thick lotion SPFs after one sticky summer. It also fits normal skin that wants a barely-there last step without a tinted finish. If your main complaint is “SPF feels like moisturizer I do not want,” this texture is the argument for paying more.",
          "Walk away if you only want mineral zinc or titanium formulas — Unseen is a chemical-filter product, and a mineral skip path is the honest fork. Walk away if a drugstore lotion SPF already lives on your bathroom shelf and you reapply without drama; paying mid-prestige prices for a primer sensation you do not need is a vanity tax. Walk away if past silicone primers clogged you quickly: patch a small zone for a week of morning wear before you commit to a full tube.",
          "Sensitive or redness-prone shoppers should still patch-test. “Invisible” does not mean “zero sting.” Chemical filters and fragrance-free claims on neighboring SKUs are not the same as a guarantee for reactive skin. If your clinician has specified mineral-only SPF for a medical reason, follow that guidance and ignore influencer finish rankings.",
        ],
      },
      {
        heading: "Price, value, and when the tube pays for itself",
        paragraphs: [
          "Unseen sits in the mid-prestige SPF band: more than a basic drugstore lotion, less than some tinted luxury hybrids. Value shows up when the nicer finish increases the number of mornings you actually apply enough product. An unused cheap tube protects nothing. A finished Unseen tube that replaced months of skipped SPF is usually worth the delta.",
          "Value drops when you only wear SPF on vacation, when you already prefer EltaMD UV Clear or another fluid you refill without thinking, or when you need a body-and-face beach bottle more than a makeup primer hybrid. Facial SPF pricing is partly about elegance under makeup; if you mainly need park-day coverage on arms and chest, a larger sport lotion is the smarter spend and Unseen can stay a face-only accessory — or stay off the cart.",
          "Watch package size versus how thickly you apply. A primer-thin swipe that under-applies SPF is a false economy. Use enough to cover face and neck, then decide whether the empty date justifies repurchase. Rough out the rest of your stack in the [routine cost calculator](/tools/routine-cost-calculator) so one SPF does not quietly blow a budget month.",
        ],
      },
      {
        heading: "How to use it (including outdoor reapplication)",
        paragraphs: [
          "Morning order stays classic: cleanse if you need to, optional serum, moisturizer if your skin wants it, then Unseen as the last skincare step before makeup. Oily faces sometimes run Unseen alone; dry faces usually still want a light moisturizer underneath so the silicone gel does not sit on tight skin. Let it set for a minute before foundation so layers do not slide.",
          "Outdoors, treat Unseen like any facial SPF: reapply after sweating, towel-drying, or long sun exposure. Makeup days make perfect reapplication messy — blotting, powder SPF, or a planned midday cleanse-and-reapply for beach or hike days beats pretending one morning coat lasts until sunset. No clear gel replaces shade at peak UV.",
          "Pair with habits, not mythology. Check open-date guidance in [how long does sunscreen last](/guides/how-long-does-sunscreen-last) before you keep a half-used tube through another summer. If pores protest after two weeks of daily wear, switch rather than “pushing through” congestion that was not there before.",
        ],
      },
      {
        heading: "Skip path, cheaper path, and mineral fork",
        paragraphs: [
          `${shop("EltaMD UV Clear SPF 46", ELTAMD)} is the frequent GlowGuide alternative when you want an oil-aware fluid with a clinical reputation and less primer theater. Finish differs — more lotion-fluid than invisible gel — but many oily and combination faces refill UV Clear for years. Compare wear notes beside [Unseen vs Anthelios](/guides/supergoop-unseen-vs-la-roche-posay-anthelios) if you are deciding among clear-leaning prestige options.`,
          "Mineral skip path: choose a zinc-forward facial SPF (for example CeraVe mineral or EltaMD UV Physical-style formulas) when chemical filters are off the table. Expect more cast or a denser feel; that trade is the point of the fork, not a failure of Unseen. Drugstore lotion SPFs remain valid when budget is the constraint and you will apply generously.",
          "For texture-matched savings without pretending formulas are identical, use the [Supergoop Unseen sunscreen dupe](/dupes/supergoop-unseen-sunscreen-dupe) page. Dupes answer “what feels close for less.” This worth-it guide answers “should I buy the original.” Keep those intents separate when you are deciding whether to cart Unseen today.",
        ],
      },
      {
        heading: "Unseen vs common alternatives",
        paragraphs: [
          "Use the table as a shopping map, not a clinical ranking. Filters, finishes, and price bands change by retailer and reformulation — always read the carton you buy.",
        ],
        table: {
          caption:
            "Facial SPF shopping snapshot. Reapply outdoors regardless of brand. Mineral options trade cast for filter preference.",
          headers: [
            "Option",
            "Filter style",
            "Finish",
            "Best when",
            "Watch-outs",
            "Price band",
          ],
          rows: [
            [
              "Supergoop Unseen SPF 50",
              "Chemical (organic)",
              "Clear primer gel-cream",
              "Makeup mornings; white-cast avoiders",
              "Silicones; mid-prestige price; not mineral",
              "$$$",
            ],
            [
              "EltaMD UV Clear SPF 46",
              "Chemical-leaning fluid",
              "Sheer lotion-fluid",
              "Daily oil-aware refill habit",
              "Less “primer”; still not a mineral-only pick",
              "$$–$$$",
            ],
            [
              "Mineral facial SPF (zinc-forward)",
              "Mineral",
              "Often tinted or cast-prone",
              "Chemical-filter skip path",
              "Cast, denser feel, different makeup grip",
              "$$–$$$",
            ],
            [
              "Drugstore lotion SPF",
              "Varies by bottle",
              "Classic cream or lotion",
              "Budget and body-adjacent face use",
              "Heavier feel can reduce daily wear",
              "$–$$",
            ],
          ],
        },
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [
          "Affiliate disclosure: GlowGuide may earn a commission when you buy through links on this page. Supergoop links use Rakuten. Amazon links use our Associates tags (US glowguidelove-20; CA glowguidelo0a-20 where a Canada URL appears). The price you pay stays the same. Picks are editorial shopping guidance — see [how we pick](/how-we-pick). Check the retailer for live prices and availability.",
        ],
      },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb:
          "Oil-aware routine where a wearable clear SPF is the morning closer.",
      },
      {
        id: "combo-dullness-clinical",
        title: "The Radiance Booster",
        blurb:
          "Combination-skin stack that still needs SPF under a dewier makeup day.",
      },
    ],
    relatedGuides: [
      {
        slug: "supergoop-unseen-sunscreen-for-oily-skin",
        label: "Supergoop Unseen for oily skin",
      },
      {
        slug: "supergoop-unseen-vs-la-roche-posay-anthelios",
        label: "Unseen vs La Roche-Posay Anthelios",
      },
      {
        slug: "best-sunscreen-for-oily-skin",
        label: "Best sunscreen for oily skin",
      },
      {
        slug: "mineral-vs-chemical-sunscreen-for-sensitive-skin",
        label: "Mineral vs chemical sunscreen",
      },
      {
        slug: "how-long-does-sunscreen-last",
        label: "How long does sunscreen last?",
      },
      {
        slug: "skincare-routine-for-travel",
        label: "Skincare routine for travel",
      },
    ],
    faqs: [
      {
        question: "Does Unseen replace moisturizer?",
        answer:
          "Sometimes on oily skin, rarely on dry skin. If cheeks feel tight by noon, keep a light moisturizer under Unseen and treat the SPF as the last step, not the only step.",
      },
      {
        question: "Is Unseen worth it if I already like EltaMD UV Clear?",
        answer:
          "Only if you specifically want the clear primer grip under makeup. If UV Clear already gets worn every morning, switching is optional — finish preference, not a mandatory upgrade.",
      },
      {
        question: "What if I need mineral-only SPF?",
        answer:
          "Skip Unseen and choose a zinc-forward mineral facial sunscreen. The invisible gel finish is tied to its chemical-filter formula; mineral products will feel and look different by design.",
      },
    ],
  },
  {
    slug: "is-paulas-choice-2-bha-worth-it",
    title: "Is Paula's Choice 2% BHA worth it?",
    description:
      "GlowGuide take on Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant: clogged pores, beginner pacing, price versus The Ordinary salicylic, and when to skip.",
    eyebrow: "Worth it?",
    intro: `Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant is worth the cart when clogged pores, blackheads, and rough texture are your main complaint and you will start a few nights a week — not when you want a casual hydrating toner or a surprise gift for sensitive, peeling skin. Shop the official formula (${shop("Paula's Choice 2% BHA", PC_BHA)}) or the Amazon listing (${shop("Amazon", PC_BHA_AMZ)}). Compare leave-on habits in [Paula's Choice BHA vs Ordinary salicylic acid](/guides/paulas-choice-bha-vs-ordinary-salicylic-acid) and beginner pacing in [best BHA exfoliant for beginners](/guides/best-bha-exfoliant-for-beginners). New bumps after starting an acid? Read [purging vs breakout](/guides/purging-vs-breakout) before you quit or double the dose. The [skin quiz](/quiz) can map a fuller routine around one exfoliant instead of stacking every active at once.`,
    quickPicks: [
      pick(
        "Hero exfoliant",
        "Paula's Choice",
        "Skin Perfecting 2% BHA Liquid Exfoliant",
        "Leave-on liquid for clogged pores and texture.",
        PC_BHA,
      ),
      pick(
        "Budget alt",
        "The Ordinary",
        "Salicylic Acid 2% Anhydrous Solution",
        "Cheaper leave-on salicylic when price is the blocker.",
        TO_BHA,
      ),
      pick(
        "Marketplace",
        "Paula's Choice",
        "2% BHA Liquid Exfoliant (Amazon)",
        "Same hero when Amazon shipping wins.",
        PC_BHA_AMZ,
      ),
    ],
    sections: [
      {
        heading: "Who should buy this bottle first",
        paragraphs: [
          "Buy Paula's Choice 2% BHA when your mirror story is blackheads along the nose, closed comedones on the chin, or a sandpaper texture that never fully clears with cleanser alone. Oil-soluble salicylic acid is the reason leave-on BHA shows up in congestion routines: it is built to move through sebum inside the pore, not only polish the surface. Combination and oily skin that already tolerates acids are the usual fit.",
          "Do not buy it as a gentle everyday mist for dehydrated sensitive skin, as a retinoid substitute, or as a “brightening toner” you flood on morning and night from day one. Do not gift it blindly. An exfoliant that is perfect for your clogged T-zone can shred someone else’s barrier in a week.",
          "If pregnancy or nursing is part of your plan, check leave-on BHA with your clinician before you start — GlowGuide does not give medical clearance, and we will not pretend a blog post replaces that conversation. Persistent cystic or scarring acne also belongs with a clinician, not only a liquid exfoliant.",
        ],
      },
      {
        heading: "What the 2% BHA liquid is (and is not)",
        paragraphs: [
          "This is a leave-on liquid exfoliant with 2% salicylic acid in a thin, watery vehicle designed to spread evenly. You pat or swipe a small amount after cleansing, wait, then moisturize. It is not a rinse-off scrub, not a moisturizer, and not a spot cream only — though some people also dab it on stubborn zones. Fragrance-free positioning and a cult repurchase rate are why the bottle stays famous; neither fact makes it mandatory for every face.",
          "Results arrive through consistent weeks of appropriate use, not one dramatic overnight peel. Texture and fewer clogged pores are the realistic wins. Soft-focus filters and “glass skin” promises are marketing noise. If you need hydration more than decongestion, a humectant serum and cream will help more than another acid.",
          `${shop("Shop Paula's Choice directly", PC_BHA)} when you want brand kits or size options; ${shop("shop Amazon", PC_BHA_AMZ)} when marketplace logistics are simpler. Either way, treat the liquid as a treatment step with a schedule — not as toner you can mindlessly redose.`,
        ],
      },
      {
        heading: "How to use it without wrecking your barrier",
        paragraphs: [
          "Start a few nights a week after cleansing and before moisturizer. Two or three nights is enough for most beginners. On nights you use BHA, skip stacking a retinoid or a second strong acid until you know your tolerance. Morning after a BHA night still needs sunscreen; freshly exfoliated skin is not the moment to improvise SPF.",
          "Increase frequency only when skin stays comfortable: no cracking, no persistent sting, no angry flaking. If you overdo it, pause the BHA, moisturize, and return at a slower cadence. Buffering with moisturizer first can soften the hit for reactive faces, but chronic burning means the product or the frequency is wrong for you right now.",
          "Closed comedones and blackheads can look worse before they look better when a pore-clearing acid starts working — that is one reason [purging vs breakout](/guides/purging-vs-breakout) matters. True irritation (rash, pain, barrier collapse) is not “just purge.” Stop and reset if the skin barrier is clearly unhappy. Confirm mixes in the [ingredient checker](/tools/ingredient-checker) before you add a retinoid on alternating nights.",
        ],
      },
      {
        heading: "Price value: when Paula's Choice wins vs when Ordinary is enough",
        paragraphs: [
          "You pay a premium for a leave-on liquid many people finish and repurchase, with a texture and spread that made the formula a default recommendation for clogged pores. That premium is worth it when you will use the bottle correctly and you already bounced off sticky or poorly paced drugstore acids. It is also worth it when you want one reliable BHA without experimenting across five cheap bottles.",
          `${shop("The Ordinary Salicylic Acid 2% Anhydrous Solution", TO_BHA)} is the clear cheaper path when budget is the blocker and you are willing to learn a different, more oil-like anhydrous texture. Strength on the label can look similar while vehicles differ — which is why the head-to-head guide [Paula's Choice BHA vs Ordinary salicylic acid](/guides/paulas-choice-bha-vs-ordinary-salicylic-acid) exists. Dupes and comparisons stay useful; this worth-it page stays focused on whether the Paula's Choice bottle deserves your money.`,
          "Value collapses when you buy the bottle and use it daily from night one on a retinoid, or when your real issue is dryness and barrier damage rather than congestion. An unused half bottle of prestige BHA is worse value than a finished drugstore acid you paced well.",
        ],
      },
      {
        heading: "When to skip (and what to try instead)",
        paragraphs: [
          "Skip if your skin is currently peeling from a new retinoid, if you are mid-barrier repair, or if leave-on acids have historically caused lasting burns. Skip as a first product for very dry, reactive beginners who have never tolerated an active — start with cleanser, moisturizer, and SPF, then add BHA when the barrier is calm. See [best BHA exfoliant for beginners](/guides/best-bha-exfoliant-for-beginners) for slower on-ramps.",
          "Skip the prestige spend if The Ordinary salicylic already fits your budget and you only need a functional leave-on. Skip if your breakouts are cystic and deep; a 2% BHA liquid is not a complete medical plan. Keep pregnancy and nursing decisions with your clinician.",
          "Body congestion and back breakouts sometimes use BHA strategies too, but a facial liquid is not always the most economical body solution — see [body and back acne routine](/guides/body-and-back-acne-routine) when the problem lives below the jawline.",
        ],
      },
      {
        heading: "Paula's Choice 2% BHA vs nearby options",
        paragraphs: [
          "Compare jobs and textures before you cart two acids. One well-paced leave-on beats a shelf of half-used exfoliants.",
        ],
        table: {
          caption:
            "Leave-on congestion options. Start slow with any BHA. Pregnancy: ask a clinician before leave-on salicylic — GlowGuide does not clear medical use.",
          headers: [
            "Product",
            "Format",
            "Job",
            "Beginner pacing",
            "Watch-outs",
            "Price band",
          ],
          rows: [
            [
              "Paula's Choice 2% BHA Liquid",
              "Thin leave-on liquid",
              "Clogged pores, blackheads, texture",
              "Few nights per week first",
              "Overuse dries; premium price",
              "$$$",
            ],
            [
              "The Ordinary Salicylic 2% Anhydrous",
              "Oil-like leave-on",
              "Budget congestion treatment",
              "Few nights per week first",
              "Different vehicle; still an acid",
              "$",
            ],
            [
              "Rinse-off BHA cleanser only",
              "Wash-off",
              "Mild support, shorter contact",
              "Daily wash if tolerated",
              "Less contact time than leave-on",
              "$–$$",
            ],
            [
              "Retinoid night (separate)",
              "Leave-on treatment",
              "Cell turnover, acne plans",
              "Alternate — do not stack early",
              "Not a BHA twin; irritation risk if combined too soon",
              "$$–$$$",
            ],
          ],
        },
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [
          "Affiliate disclosure: GlowGuide may earn a commission through Paula's Choice links (CJ) and Amazon Associates (US tag glowguidelove-20; CA tag glowguidelo0a-20 where linked). The price you pay stays the same. Editorial picks are shopping guidance, not a prescription — see [how we pick](/how-we-pick). Check the retailer for live prices and availability.",
        ],
      },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb:
          "Acne-aware routine built around paced leave-on BHA nights.",
      },
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb:
          "Simple stack where one treatment step earns its place before you add more.",
      },
    ],
    relatedGuides: [
      {
        slug: "paulas-choice-bha-vs-ordinary-salicylic-acid",
        label: "Paula's Choice BHA vs Ordinary salicylic",
      },
      {
        slug: "best-bha-exfoliant-for-beginners",
        label: "Best BHA exfoliant for beginners",
      },
      {
        slug: "purging-vs-breakout",
        label: "Purging vs breakout",
      },
      {
        slug: "how-to-get-rid-of-closed-comedones",
        label: "How to get rid of closed comedones",
      },
      {
        slug: "acne-skincare-routine",
        label: "Acne skincare routine",
      },
      {
        slug: "best-paulas-choice-products-for-beginners",
        label: "Best Paula's Choice for beginners",
      },
    ],
    faqs: [
      {
        question: "How often should beginners use Paula's Choice 2% BHA?",
        answer:
          "Start two or three nights a week after cleansing, before moisturizer. Increase only if your skin stays comfortable. More product more often is the fastest way to turn a good exfoliant into a barrier problem.",
      },
      {
        question: "Can I use it with retinol the same night?",
        answer:
          "Most beginners should not. Alternate nights until you know your tolerance. If you eventually combine them, go slowly and moisturize — stop if stinging lasts or the skin cracks.",
      },
      {
        question: "Is The Ordinary salicylic a fair substitute?",
        answer:
          "For many congestion goals, yes as a budget leave-on — especially if price is why you have delayed starting. Vehicles differ, so give the Ordinary texture its own learning curve rather than expecting an identical feel to Paula's Choice.",
      },
    ],
  },
  {
    slug: "is-cerave-moisturizing-cream-worth-it",
    title: "Is CeraVe Moisturizing Cream worth it?",
    description:
      "GlowGuide take on CeraVe Moisturizing Cream: ceramide tub for dry skin, face-and-body use, oily zone strategy, lighter CeraVe PM swap, and how it compares to Toleriane and Protini.",
    eyebrow: "Worth it?",
    intro: `CeraVe Moisturizing Cream is worth buying when dry, tight, or barrier-stressed skin needs a boring, fragrance-free ceramide cream that works on face and body — not when you are very oily and already bounce off thick tub textures. Shop the tub on Amazon (${shop("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)}). For dry-skin context see [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin); for pharmacy-versus-pharmacy texture notes see [CeraVe vs La Roche-Posay moisturizer](/guides/cerave-vs-la-roche-posay-moisturizer). Prestige cream shoppers comparing peptide jars should still read this page before assuming a luxury moisturizer is doing a different job than ceramides and occlusion. Build a fuller plan with the [skin quiz](/quiz) if the tub is only one piece of a dry-skin reset.`,
    quickPicks: [
      pick(
        "Hero cream",
        "CeraVe",
        "Moisturizing Cream",
        "Ceramide tub for dry face and body.",
        CERAVE_CREAM,
        CERAVE_CREAM_CA,
      ),
      pick(
        "Lighter alt",
        "CeraVe",
        "PM Facial Moisturizing Lotion",
        "When the tub feels too rich for daytime face.",
        CERAVE_PM,
      ),
      pick(
        "Clinical lotion alt",
        "La Roche-Posay",
        "Toleriane Double Repair",
        "Lighter barrier lotion with a different pharmacy feel.",
        LRP_TOLERIANE,
      ),
      pick(
        "Prestige compare",
        "Drunk Elephant",
        "Protini Polypeptide Cream",
        "Peptide cream jar when texture and brand story matter more than price.",
        PROTINI,
      ),
    ],
    sections: [
      {
        heading: "The product in plain words",
        paragraphs: [
          "CeraVe Moisturizing Cream is a rich, fragrance-free cream built around ceramides, cholesterol-style barrier support, and humectants such as hyaluronic acid, sealed with emollients and occlusives that slow water loss. The famous tub is utilitarian on purpose: pump-free jar, pharmacy branding, no spa perfume. People buy it because dry skin needs lipids and seal, not because the packaging photographs like a prestige ritual.",
          "Ceramides are lipids that help the barrier hold moisture. When skin feels tight, flaky, or “addicted” to tingling actives, a cream like this is often the missing step — not another serum. Hyaluronic acid pulls water; the richer base keeps that water from evaporating as fast. None of that makes the tub a steroid, a prescription eczema cure, or a reason to ignore cracking that bleeds.",
          `${shop("CeraVe Moisturizing Cream on Amazon", CERAVE_CREAM, CERAVE_CREAM_CA)} is the everyday GlowGuide cart link for US and Canada shoppers. Size up if you use it on body; size down if you only need a face jar trial. Jar hygiene matters: clean hands or a spatula, especially in humid bathrooms.`,
        ],
      },
      {
        heading: "Face, body, and the oily-skin fork",
        paragraphs: [
          "Many people use one tub on face and body: cheeks at night, shins after shower, hands after washing. That dual use is a quiet value feature prestige face jars rarely match. If the face feels coated but legs still drink cream, keep the tub for body and move the face to a lighter lotion.",
          "Fully oily skin often should skip the tub on the whole face — or zone it only on dry patches while the T-zone gets a gel cream. Combination skin in winter may love the tub on cheeks and hate it on the nose in July. Fungal-acne-cautious shoppers who break out in rich creams should patch-test and have a lighter backup ready.",
          `${shop("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)} is the in-family lighter swap when you like the ceramide idea but the tub sits too heavy under sunscreen or makeup. PM is not identical to the cream; it is the “same brand, less density” answer for faces that still want CeraVe’s general approach.`,
        ],
      },
      {
        heading: "Price value against Toleriane and Protini",
        paragraphs: [
          "At drugstore pricing, the cream is usually strong value for dryness relief per ounce — especially large tubs shared with body skin. You are paying for ceramides, occlusion, and boring reliability. You are not paying for a whipped prestige aesthetic or a peptide marketing story.",
          `${shop("La Roche-Posay Toleriane Double Repair", LRP_TOLERIANE)} competes as a lighter pharmacy lotion with its own barrier narrative. Choose Toleriane when you want a face-first lotion feel and already prefer La Roche-Posay textures; choose CeraVe cream when you need richer seal and face-plus-body economy. The comparison guide [CeraVe vs La Roche-Posay moisturizer](/guides/cerave-vs-la-roche-posay-moisturizer) digs into that pharmacy fork without pretending one bottle wins for every climate.`,
          `${shop("Drunk Elephant Protini", PROTINI)} is the prestige peptide cream people compare when they want a jar experience. Protini can feel nicer in the hand; it rarely moisturizes dry skin in a way that makes ceramides obsolete. If dryness is the job and budget matters, CeraVe cream is the smarter default. If you will only moisturize consistently from a prestige jar, Protini’s worth-it math is about habit and texture preference — still compare against the [Protini dupe](/dupes/drunk-elephant-protini-dupe) mindset so you know what you are paying for.`,
        ],
      },
      {
        heading: "How to use it in a real routine",
        paragraphs: [
          "Apply on damp skin after cleansing, morning and night as needed. A pea-to-nickel amount for the face is a starting point; dry winters and retinoid nights may need more. On the body, apply after shower while skin is still slightly damp. Layer order stays simple: water-light serums first, cream last at night; in the morning, cream before sunscreen.",
          "After exfoliant or retinoid nights, the tub earns extra credit as a sealing step. If products sting, pause actives and keep the cream while the barrier settles — see [skin barrier repair routine](/guides/skin-barrier-repair-routine). Stinging that fades in seconds can be residual dryness; stinging that lasts, or a spreading rash, means stop experimenting and consider clinician care.",
          "Travel tip: jar lids leak in pressure changes — decant a small amount for flights if needed. Shelf-life habits still apply: note the open date and retire cream that smells off or separates badly. Pair with a gentle cleanser so you are not stripping skin and then wondering why the cream feels mandatory by noon.",
        ],
      },
      {
        heading: "Who should skip or go lighter",
        paragraphs: [
          "Skip the full-face tub if you are very oily, if rich creams congest you quickly, or if you already bounce off thick textures within a day. Try zoning, switch to CeraVe PM, or move to a gel cream aimed at oily skin. Skip expecting overnight “transformation” photos — this is moisture and barrier support, not a peel.",
          "Reactive shoppers should still patch-test any new moisturizer, even fragrance-free pharmacy cream. “Everyone on the internet uses it” is not a patch test. If you need a clinical lotion with a different emulsifier system, Toleriane or another barrier lotion may agree more than a dense tub.",
          "If your only goal is a lightweight daytime base under makeup in humidity, the tub is often the wrong texture. Save it for night or for body, and pick a lighter face moisturizer for AM. Dry-skin shopping shortlists live in [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin) when you want options beyond one hero cream.",
        ],
      },
      {
        heading: "Cream comparison snapshot",
        paragraphs: [
          "Match density to climate and skin type. Richer is not morally better — it is either relieving or smothering depending on the face in front of the mirror.",
        ],
        table: {
          caption:
            "Moisturizer comparison for dryness and barrier comfort. Read current labels; formulas and pack sizes vary by retailer.",
          headers: [
            "Product",
            "Texture",
            "Standout idea",
            "Best when",
            "Watch-outs",
            "Price band",
          ],
          rows: [
            [
              "CeraVe Moisturizing Cream",
              "Rich cream (tub)",
              "Ceramides + occlusion; face and body",
              "Dry, tight, winter, post-active nights",
              "Heavy for oily zones; jar packaging",
              "$",
            ],
            [
              "CeraVe PM Lotion",
              "Lighter lotion",
              "Ceramide family, less density",
              "Face wants CeraVe without tub weight",
              "May feel thin in deep dry cold",
              "$",
            ],
            [
              "LRP Toleriane Double Repair",
              "Face lotion",
              "Pharmacy barrier lotion alternative",
              "Lighter seal than the CeraVe tub",
              "Not a thick body cream substitute",
              "$$",
            ],
            [
              "Drunk Elephant Protini",
              "Prestige cream jar",
              "Peptide moisturizer experience",
              "Texture and brand ritual matter",
              "Pricey for a moisturizing job ceramides also cover",
              "$$$$",
            ],
          ],
        },
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [
          "Affiliate disclosure: GlowGuide may earn a commission through Amazon Associates links on this page (US tag glowguidelove-20; CA tag glowguidelo0a-20 on Canada URLs). The price you pay stays the same. This is editorial shopping guidance — see [how we pick](/how-we-pick) — not a medical diagnosis or treatment plan. Check the retailer for live prices and availability.",
        ],
      },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb:
          "Dry-leaning routine where a rich ceramide cream earns its place.",
      },
      {
        id: "sensitive-redness-clean",
        title: "The Calm Restore",
        blurb:
          "Barrier-first path when stingy skin needs fewer actives and more seal.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-moisturizer-for-dry-skin",
        label: "Best moisturizer for dry skin",
      },
      {
        slug: "cerave-vs-la-roche-posay-moisturizer",
        label: "CeraVe vs La Roche-Posay moisturizer",
      },
      {
        slug: "skin-barrier-repair-routine",
        label: "Skin barrier repair routine",
      },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
      {
        slug: "dry-skin-routine",
        label: "Dry skin routine",
      },
      {
        slug: "skincare-routine-under-50",
        label: "Skincare routine under $50",
      },
    ],
    faqs: [
      {
        question: "Is CeraVe Moisturizing Cream worth buying over a prestige cream?",
        answer:
          "Often yes if the goal is dryness relief and barrier comfort rather than jar aesthetics. Prestige creams can feel nicer in the hand; ceramides and occlusion still do the core moisturizing job in the CeraVe tub for less money.",
      },
      {
        question: "Can oily or combination skin use the tub?",
        answer:
          "Combination faces sometimes zone it on dry cheeks only. Fully oily skin usually prefers a lotion or gel cream — CeraVe PM is the lighter in-family option when you still want a similar brand approach.",
      },
      {
        question: "Face, body, or both?",
        answer:
          "Many people use the same tub on face and body. If the face feels too heavy, keep the tub for body and use a lighter face lotion in the morning.",
      },
    ],
  },
];
