import { dupesBatch2 } from "@/data/dupes-batch2";
import type { GuideSource, GuideTable } from "@/data/guides";
import { getDupeSources } from "@/data/guide-sources";
import { getDupeDates } from "@/data/page-dates";
import {
  amazonUrl,
  awinGlowRecipeUrl,
  cjPaulasChoiceUrl,
  dermstoreLink,
  dermstoreSearchLink,
  misshaLink,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

export interface DupeSection {
  heading: string;
  paragraphs: string[];
  /** Side-by-side comparison or size/price table. */
  table?: GuideTable;
}

export interface DupeFaq {
  question: string;
  answer: string;
}

export interface DupeRelatedLink {
  slug: string;
  label: string;
}

export interface DupePage {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  originalName: string;
  intro: string;
  sections: DupeSection[];
  relatedDupes: DupeRelatedLink[];
  relatedGuides: DupeRelatedLink[];
  faqs: DupeFaq[];
  /** Verifiable citations (PubMed/PMC, AAD, brand product/INCI pages). */
  sources?: GuideSource[];
  published?: string;
  reviewed?: string;
}

const DEW = awinGlowRecipeUrl("/products/watermelon-glow-niacinamide-dew-drops");
const PINK = awinGlowRecipeUrl(
  "/products/watermelon-glow-pink-juice-oil-free-refillable-moisturizer",
);
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const MISSHA_WEIGHTLESS = misshaLink(
  "https://www.misshaus.com/products/missha-official-glow-weightless-priming-sunscreen-spf50-50ml-otc-blurring-primer-sunscreen-pore-smoothing-lightweight-for-oily-skin",
);
const PC_CLEAR = cjPaulasChoiceUrl("/clear-oil-free-moisturizer/380.html");
const PC_C15 = cjPaulasChoiceUrl("/c15-brightening-super-booster/808.html");
const PC_AHA = cjPaulasChoiceUrl("/skin-perfecting-8pct-aha-gel/190.html");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);

const DISCLOSURE =
  "Affiliate disclosure: product links may earn commissions through Amazon Associates (tag glowguidelove-20), Paula's Choice (CJ), Glow Recipe or MISSHA (Awin), and Supergoop or Dermstore (Rakuten). The price you pay stays the same. Dupes are ingredient- and texture-based comparisons — not identical formulas.";

export const dupes: DupePage[] = [
  {
    slug: "glow-recipe-dew-drops-dupe",
    title: "Glow Recipe Dew Drops dupe",
    description:
      "Glow Recipe Watermelon Glow Niacinamide Dew Drops alternatives: niacinamide strength, dewy emulsion finish, cheaper serums and moisturizers, and when the original still makes sense.",
    eyebrow: "Dupe",
    originalName: "Glow Recipe Watermelon Glow Niacinamide Dew Drops",
    intro:
      "Glow Recipe Watermelon Glow Niacinamide Dew Drops sit in that crowded space between serum and makeup prep. People reach for them when they want a soft, reflective finish, a little slip under foundation, and niacinamide in a lower-strength emulsion rather than a stark 10% watery dropper. GlowGuide compares that experience to options that share niacinamide or a gel-cream habit without pretending any bottle is a clone of Glow Recipe’s watermelon scent, pearlescent glow, or exact emulsion chassis. This is ingredient- and texture-based guidance for shoppers, not medical advice. If you want a direct niacinamide showdown, start with [Glow Recipe Dew Drops vs Ordinary niacinamide](/guides/glow-recipe-dew-drops-vs-ordinary-niacinamide). If you are still picking a first niacinamide product, [best niacinamide serum for beginners](/guides/best-niacinamide-serum-for-beginners) walks through percentages and layering. Take the GlowGuide quiz when you want a full routine match instead of a single swap.",
    sections: [
      {
        heading: "Why Dew Drops became a makeup-drawer staple",
        paragraphs: [
          `Watermelon Glow Niacinamide Dew Drops are marketed as a hybrid glow serum: modest niacinamide plus hyaluronic acid, watermelon fruit extract, and mica-style luminosity in a cushy emulsion. They land in Glow Recipe’s mid-to-prestige price band, which means you are paying partly for finish and sensory branding, not only for niacinamide grams per dollar. Fragrance is part of the product identity for many fans, so reactive skin should patch test on the jaw before committing to daily face use. Shop the official listing when you want the current INCI and size options ([shop on Glow Recipe](${DEW})).`,
          "Dew Drops are not a prescription brightening treatment, a pore eraser, or a replacement for dermatology when pigment shifts suddenly. They behave like a radiance-forward treatment step that plays nicely with makeup when your skin tolerates the formula. That matters because a lot of disappointment comes from buying them as a clinical niacinamide tank when you really wanted a subtle highlight serum.",
          "If oil control and visible pores are your main niacinamide goals, pairing education with product choice helps. [Niacinamide for oily skin and pores](/guides/niacinamide-for-oily-skin-and-pores) explains what niacinamide can and cannot do in a daily routine without turning this page into a treatment promise.",
        ],
      },
      {
        heading: "Budget niacinamide options that overlap on paper",
        paragraphs: [
          `The Ordinary Niacinamide 10% + Zinc 1% remains the classic budget move when you want a fragrance-free, watery treatment serum and you are comfortable with a higher labeled percentage ([shop on Amazon](${amazonUrl("B01MDTVZTZ")})). It overlaps with Dew Drops on the idea of niacinamide for oil and uneven tone support, but it does not overlap on finish: there is no pearlescent emulsion, no makeup-grip slip, and zinc can feel chalky if you use too many drops under silicone primer.`,
          `CeraVe PM Facial Moisturizing Lotion is the opposite direction: niacinamide tucked inside a lightweight night lotion with ceramides and hyaluronic acid ([shop on Amazon](${amazonUrl("B00365DABC")})). Choose it when you want fewer bottles and a lotion finish rather than a glow-forward serum. You still get niacinamide, but you should not expect the same glass-skin highlight or watermelon sensory profile.`,
          `Glow Recipe Watermelon Glow Pink Juice Oil-Free Moisturizer is not a universal money saver, yet it belongs on this list when you liked the watermelon family and you want moisture more than a serum-highlighter hybrid ([shop on Glow Recipe](${PINK})). It is an oil-free gel-cream moisturizer step, not a niacinamide spotlight at the same percentage story, but it can replace Dew Drops in a minimalist routine if glow was optional and hydration was the real gap.`,
        ],
      },
      {
        heading: "Texture, scent, and where dupes diverge",
        paragraphs: [
          "Similar shopping goal: a daily niacinamide-forward step that may help with the appearance of oil, pores, or dullness when your skin agrees with the formula. Different experience: Dew Drops sell a scented, emollient, slightly shimmery emulsion; The Ordinary sells a utilitarian treatment serum; CeraVe PM sells barrier-comfort lotion with niacinamide as a supporting actor.",
          "Layering order matters for all three. Dew Drops often sit after watery serums and before moisturizer if you use a separate cream, or alone under SPF on lighter days. The Ordinary usually wants a moisturizer on top to buffer the higher percentage. CeraVe PM is already the moisturizer for many people, which can simplify night routines dramatically.",
          "Do not expect a 10% watery serum to behave like a dewy primer. Do not expect Dew Drops to feel as clinically stripped-down as pharmacy niacinamide. Mismatching those expectations is the fastest route to calling a good product a failed dupe.",
        ],
      },
      {
        heading: "Gaps the drugstore bottle will not close",
        paragraphs: [
          "No budget alternative in this comparison recreates Glow Recipe’s exact emulsion: the specific slip, the watermelon-forward scent, the subtle mica luminosity, and the brand’s curated serum-to-makeup timing. You can match niacinamide as an ingredient class and you can approximate a pleasant gel-cream moisturized base, but you cannot photocopy the sensory bundle at drugstore pricing.",
          "Niacinamide itself is well studied for cosmetic goals like the appearance of oil and pores, yet it is not a medical treatment for melasma, sudden dark patches, or cystic acne. If your concern jumped quickly or hurts, pause shopping and speak with a clinician.",
          "Fragrance and plant extracts in Dew Drops can irritate some faces even when niacinamide is usually well tolerated. Budget fragrance-free options exist partly because they remove that variable, not because they are weaker serums by default.",
        ],
      },
      {
        heading: "Still worth paying for Glow Recipe",
        paragraphs: [
          "Keep Dew Drops on the list when the dewy emulsion finish is why you open the bottle every morning, not when you are hunting the highest niacinamide percentage per dollar. If makeup artists on your feed convinced you with lit-from-within skin that still looks like skin, that finish is the product.",
          "Splurge logic also applies when fragrance and sensory ritual keep you consistent. Skincare only helps when you use it; a product you reach for because it feels luxurious can beat a cheaper serum that sits half full.",
          "Stay with Glow Recipe when you have patch tested successfully and you want one hybrid step instead of layering a separate niacinamide serum plus a separate glow primer. The convenience tax is real, but so is the cabinet space savings.",
        ],
      },
      {
        heading: "At-a-glance: Dew Drops vs The Ordinary niacinamide",
        table: {
          caption:
            "Original vs primary budget swap (ingredient labels vary by region; check current packaging).",
          headers: ["", "Glow Recipe Dew Drops", "The Ordinary Niacinamide 10% + Zinc"],
          rows: [
            [
              "Key actives",
              "Lower-strength niacinamide emulsion; HA; watermelon extract; luminosity",
              "Niacinamide 10%; zinc PCA 1%",
            ],
            ["Texture", "Dewy pearlescent emulsion", "Thin watery serum"],
            ["Finish", "Radiance + makeup slip", "Matte-leaning treatment; not a primer glow"],
            ["Typical size", "~40 ml serum bottle", "30 ml dropper"],
            ["Price per ml/oz band", "Prestige serum ($$$ per oz)", "Budget serum ($ per oz)"],
          ],
        },
        paragraphs: [
          "Use the table as a shopping compass, not a scorecard. Your skin may prefer a lower-strength emulsion even when a 10% serum looks stronger on the label.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Keep expectations grounded",
        paragraphs: [
          "GlowGuide compares publicly listed ingredients and textures; we do not claim secret lab testing or dermatologist sign-off on these dupes.",
          "Dupes here mean similar goals and overlapping actives, not identical formulas. Patch test when trying any new niacinamide product, especially if you rotate acids or retinoids.",
          "When in doubt, simplify: one niacinamide step, one moisturizer, one SPF, then add glow products only if the base routine already feels stable.",
        ],
      },
    ],
    relatedDupes: [
      { slug: "tatcha-water-cream-dupe", label: "Tatcha Water Cream dupe" },
      { slug: "glossier-futuredew-dupe", label: "Glossier Futuredew dupe" },
      { slug: "supergoop-unseen-sunscreen-dupe", label: "Supergoop Unseen dupe" },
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
      {
        slug: "niacinamide-for-oily-skin-and-pores",
        label: "Niacinamide for oily skin and pores",
      },
    ],
    faqs: [
      {
        question: "Can The Ordinary niacinamide replace Dew Drops in a makeup routine?",
        answer:
          "It can cover the niacinamide treatment step, but it will not duplicate the pearlescent emulsion or primer-like glow. Many people use Ordinary at night and keep Dew Drops for daytime makeup days, or they add a separate subtle highlighter if they dropped the Glow Recipe bottle.",
      },
      {
        question: "Is CeraVe PM enough if I only wanted Dew Drops for niacinamide?",
        answer:
          "Often yes for night, especially if you wanted barrier support alongside niacinamide. You lose the highlight finish and the serum texture, so daytime makeup prep may still want a different product.",
      },
      {
        question: "Will Pink Juice moisturizer behave like Dew Drops?",
        answer:
          "Pink Juice is a gel-cream moisturizer, not a niacinamide glow serum. It can feel like the same brand family on skin, but it is a separate step with a different ingredient emphasis. Use it when hydration mattered more than radiance.",
      },
    ],
  },
  {
    slug: "supergoop-unseen-sunscreen-dupe",
    title: "Supergoop Unseen sunscreen dupe",
    description:
      "Supergoop Unseen SPF 50 alternatives: clear primer-like chemical sunscreen, drugstore lotions, K-beauty priming SPF, and when Unseen still wins on finish.",
    eyebrow: "Dupe",
    originalName: "Supergoop Unseen Sunscreen SPF 50",
    intro:
      "Supergoop Unseen Sunscreen SPF 50 built its reputation on a clear, velvety gel that feels more like a makeup primer than beach sunscreen. On oily and combination faces, that invisible finish and broad spectrum SPF 50 chemical filter story is why people rebuy even when drugstore aisles are full of cheaper facial SPF. GlowGuide maps Unseen to other lightweight facial sunscreens we already link on this site, with clear notes on finish, filter type, and price bands. None of these bottles is a guaranteed clone of Unseen’s silicone-gel slip. This page is shopping guidance, not medical advice. For wear notes on oily skin, read [Supergoop Unseen sunscreen for oily skin](/guides/supergoop-unseen-sunscreen-for-oily-skin). For a wider shortlist, see [best sunscreen for oily skin](/guides/best-sunscreen-for-oily-skin) and [best sunscreen for acne-prone skin](/guides/best-sunscreen-for-acne-prone-skin). Take the GlowGuide quiz if you want SPF matched to your full routine.",
    sections: [
      {
        heading: "Unseen Sunscreen in everyday routines",
        paragraphs: [
          `Unseen is an oil-free chemical sunscreen with a clear, primer-adjacent finish and SPF 50 PA-style marketing depending on market. It sits in Supergoop’s prestige facial SPF pricing, which reflects brand, texture R&D, and the “invisible on all skin tones” positioning more than a single filter ingredient. Shop verified listings rather than random marketplace sellers ([shop on Supergoop](${UNSEEN}); [search Dermstore](${dermstoreSearchLink("Supergoop Unseen Sunscreen SPF 50")}); [also on Amazon](${amazonUrl("B0DPNL864S")})).`,
          "Key ideas shoppers mention: no white cast on many deep skin tones, makeup grips well, T-zones stay matte-leaning compared with heavy lotion SPF. It is not a mineral zinc sunscreen, not a dedicated moisturizer for dry cheeks, and not a substitute for enough product volume at the beach if you under-apply because it feels like primer.",
          "Chemical filters annoy some sensitive faces. If sting, watering eyes, or flushing appear consistently, pivot guides like [mineral vs chemical sunscreen for sensitive skin](/guides/mineral-vs-chemical-sunscreen-for-sensitive-skin) matter more than hunting a clear-gel twin.",
        ],
      },
      {
        heading: "Lightweight facial SPFs in the same conversation",
        paragraphs: [
          `La Roche-Posay Anthelios UV Hydra Sunscreen SPF 50 is a solid drugstore-leaning lotion when you want daily facial SPF 50 without a clear gel chassis ([shop on Amazon](${amazonUrl("B0CM4JVK6H")})). It overlaps on “wearable face SPF” and broad spectrum goals. It diverges on texture: lotion spread, different finish, not the same gripping primer vibe.`,
          `MISSHA Glow Weightless Priming Sunscreen SPF50+ targets makeup days with a soft-blur, priming story from K-beauty filter traditions ([shop on MISSHA](${MISSHA_WEIGHTLESS}); [also on Amazon](${amazonUrl("B0GZSP8VR3")})). It can feel like Unseen when you want SPF that multitasks as first makeup layer, but it is not universally clear/invisible in the same silicone-gel sense, and filter systems read differently on skin.`,
          `EltaMD UV Clear Broad-Spectrum SPF 46 is the familiar facial fluid many oily, redness-prone, or acne-adjacent routines already know ([shop on Amazon](${amazonUrl("B002MSN3QQ")}); [search Dermstore](${dermstoreSearchLink("EltaMD UV Clear")})). It is not a clear gel primer; it is a lighter lotion-fluid with niacinamide in the brand story. Choose it when tolerance and calm appearance matter more than glassy primer slip.`,
        ],
      },
      {
        heading: "Clear gel vs lotion vs priming filters",
        paragraphs: [
          "Similar goal: a facial sunscreen you will apply every morning before work or school, not just on vacation. Different execution: Unseen chases a clear, velvety base; Anthelios Hydra chases comfortable lotion spread; MISSHA chases pore-softening primer language; EltaMD chases clinic-famous fluid texture with mineral/chemical blend depending on market listing.",
          "Makeup compatibility is personal. Unseen fans often report fewer pilling issues with silicone primers because the sunscreen already feels silicone-forward. Lotion SPF can pill if you stack too many water-based serums underneath without dry-down time.",
          "Reapplication is the uncomfortable equalizer. A primer-like SPF that feels beautiful at 7 a.m. still needs reapplication according to your outdoor exposure. No dupe removes that habit.",
        ],
      },
      {
        heading: "What cheaper SPFs usually miss",
        paragraphs: [
          "True clear-gel, prestige-finish matches at drugstore price points are rare. Most affordable alternatives are lighter lotions, fluids, or milks that solve daily wear but not the exact gripping invisibility Unseen fans describe.",
          "Filter systems differ across countries and SKUs. A Korean priming SPF, a French pharmacy lotion, and a U.S. prestige gel may all say SPF 50 while feeling nothing alike on your face.",
          "SPF mathematics only helps when you apply enough product to the full face and neck. A beautiful texture you under-use is worse than a chalkier mineral you apply generously.",
        ],
      },
      {
        heading: "When Supergoop still earns the shelf space",
        paragraphs: [
          "Stay with Unseen when you have tried drugstore lotions and you still hate how sunscreen sits under foundation. The finish is the product for many rebuyers, not the number on the front label alone.",
          "Keep Unseen when chemical filters do not irritate your eyes or cheeks and you want one clear step that replaces primer on rushed mornings. That time savings can be worth the prestige price if it beats skipping SPF.",
          "Rebuy the original when deeper skin tones in your household share one bottle and white cast has been a dealbreaker with mineral options. Unseen’s marketing centers on invisibility; if that proved true for you, alternatives may feel like a step backward even when they are cheaper.",
        ],
      },
      {
        heading: "Snapshot: Unseen vs MISSHA Weightless priming SPF",
        table: {
          caption: "Original vs closest priming-texture swap among linked alternatives.",
          headers: ["", "Supergoop Unseen SPF 50", "MISSHA Glow Weightless SPF50+"],
          rows: [
            [
              "Key actives",
              "Chemical UV filters (market-specific INCI)",
              "Chemical UV filters; blurring/polish cosmetic technology",
            ],
            ["Texture", "Clear velvety gel", "Lightweight priming lotion-cream"],
            ["Finish", "Primer-grip, matte-velvet", "Soft-focus blur, makeup-friendly"],
            ["Typical size", "Often 1.7 oz / 50 ml class", "50 ml tube"],
            ["Price per ml/oz band", "Prestige face SPF ($$$ per oz)", "Mid K-beauty SPF ($$ per oz)"],
          ],
        },
        paragraphs: [
          "Compare finishes on a clean face, then again over your real serum stack. Priming SPF behaves differently when underlying products are water-heavy versus oil-heavy.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Reality check on SPF shopping",
        paragraphs: [
          "GlowGuide does not run filter stability labs or individual wear tests on every dupe named here. We connect verified retailer links with texture and ingredient themes from public labels.",
          "Sunscreen allergies and photosensitivity questions belong with clinicians, not with blog comparisons.",
          "The best sunscreen remains the one you wear at full dose, reapply when your day demands it, and remove gently at night.",
        ],
      },
    ],
    relatedDupes: [
      { slug: "glow-recipe-dew-drops-dupe", label: "Glow Recipe Dew Drops dupe" },
      { slug: "tatcha-water-cream-dupe", label: "Tatcha Water Cream dupe" },
    ],
    relatedGuides: [
      {
        slug: "supergoop-unseen-sunscreen-for-oily-skin",
        label: "Supergoop Unseen for oily skin",
      },
      {
        slug: "best-sunscreen-for-oily-skin",
        label: "Best sunscreen for oily skin",
      },
      {
        slug: "best-sunscreen-for-acne-prone-skin",
        label: "Best sunscreen for acne-prone skin",
      },
    ],
    faqs: [
      {
        question: "Why is it hard to find a clear drugstore dupe for Unseen?",
        answer:
          "Clear, primer-like gels with prestige finish are still uncommon at the lowest price tiers. Most drugstore face SPFs are lotions or fluids. MISSHA and similar priming SPFs get closer in makeup-friendly blur, but they are not identical clear gels.",
      },
      {
        question: "Should dry skin skip Unseen entirely?",
        answer:
          "Not always, but dry cheeks sometimes want a hydrating cream or a dewier SPF first. Anthelios UV Hydra or a moisturizer-under-SPF strategy may feel less tight by afternoon. Let your barrier comfort decide, not internet oily-skin defaults.",
      },
      {
        question: "Is EltaMD UV Clear a texture match for Unseen?",
        answer:
          "It is a frequent recommendation for acne-adjacent and redness-prone faces, but the finish is a lighter fluid, not a clear gripping gel. Many people use EltaMD when eyes sting from chemical gel primers, even if makeup grip changes.",
      },
    ],
  },
  {
    slug: "drunk-elephant-protini-dupe",
    title: "Drunk Elephant Protini dupe",
    description:
      "Drunk Elephant Protini polypeptide cream alternatives: peptide serums, ceramide creams, texture differences, and when Protini stays worth the prestige price.",
    eyebrow: "Dupe",
    originalName: "Drunk Elephant Protini Polypeptide Cream",
    intro:
      `Drunk Elephant Protini Polypeptide Cream is a prestige moisturizer shoppers reach for when they want a peptide-forward story inside a cushiony cream rather than a separate serum step. Marketing highlights a multi-peptide blend with amino acids and supporting hydrators in a fragrance-free-leaning brand voice, though you should always read the current jar label before buying. GlowGuide compares Protini to the cheaper moisturizers and peptide serums we already link on this site, grouped by whether you care about peptides, barrier lipids, or simply a reliable daily cream. None of these options copies Protini’s exact peptide cocktail or chassis. This is not medical advice. For dryness-led shopping, pair this page with [best moisturizer for dry skin](/guides/best-moisturizer-for-dry-skin) and [best ceramide moisturizer for sensitive skin](/guides/best-ceramide-moisturizer-for-sensitive-skin). For routine context, see [anti-aging skincare routine](/guides/anti-aging-skincare-routine). Locate Protini on Amazon when you want that listing ([shop on Amazon](${amazonUrl("B07934S6WK")})).`,
    sections: [
      {
        heading: "Protini’s peptide-forward positioning",
        paragraphs: [
          "Protini lives in Drunk Elephant’s prestige moisturizer tier. The brand story centers on nine signal peptides, pygmy water lily stem cell extract, amino acids, and supportive humectants in a medium-rich cream. Shoppers often describe a bouncy, cushioned texture that feels more upscale than a plain drugstore tub, even before debating whether peptides in a moisturizer change long-term appearance.",
          "Protini is not a retinoid, not a medical firming prescription, and not a substitute for professional procedures. It is a daily moisturizer category product with peptide marketing on top. Expect comfort, hydration, and gradual cosmetic support at best.",
          "Fragrance positioning matters for sensitive shoppers. Drunk Elephant markets many products as without essential oils or fragrance; still verify each SKU because brands reformulate.",
        ],
      },
      {
        heading: "Alternatives grouped by shopping goal",
        paragraphs: [
          `The Ordinary Multi-Peptide + HA Serum (often searched under the older Buffet name) is the budget peptide stack when you want multiple peptides and hyaluronic acid in a watery serum ([shop on Amazon](${amazonUrl("B0BLHW7JZM")})). Overlap: peptide-forward anti-aging cosmetic goal. Divergence: it is a serum, not Protini’s rich cream; you still need a separate moisturizer for most skin types.`,
          `CeraVe Moisturizing Cream is the drugstore answer when dryness and barrier repair overshadow peptide counts ([shop on Amazon](${amazonUrl("B087GNBPXT")})). Overlap: rich cream nightly comfort. Divergence: ceramides, cholesterol, and fatty acids are the heroes, not a multi-peptide showcase.`,
          `CeraVe PM Facial Moisturizing Lotion covers lighter daily use with niacinamide and ceramides in a lotion ([shop on Amazon](${amazonUrl("B00365DABC")})). Overlap: consistent moisturizer habit. Divergence: thinner texture when Protini feels heavy or greasy on combination zones.`,
        ],
      },
      {
        heading: "Cream chassis vs serum add-ons",
        paragraphs: [
          "Similar goal: a moisturizer step people hope will support firmer-looking, comfortable skin over time. Different architecture: Protini merges peptides into the cream itself. The Ordinary splits peptides into a serum layer, which can be powerful for customization but adds steps.",
          "If your skin is genuinely dehydrated, ceramides and occlusive cream behavior may change your appearance faster than peptide marketing. That is why CeraVe enters the conversation even though it is not a peptide clone.",
          "Combination faces sometimes use Protini on dry cheeks only. The lotion dupes make that zoning easier because the lighter texture feels less risky on an oily T-zone.",
        ],
      },
      {
        heading: "Shortfalls of budget peptide steps",
        paragraphs: [
          "No linked drugstore cream reproduces Protini’s exact peptide blend, bounce texture, and Drunk Elephant brand chassis. The Ordinary covers peptides without the cream experience; CeraVe covers cream without the peptide spotlight.",
          "Peptide moisturizers are cosmetic products. GlowGuide does not assign clinical victory scores between Protini and CeraVe because published head-to-head data for your face does not exist in a shopping blog format.",
          "If peptides irritate or disappoint, barrier support and sunscreen still dominate sensible aging routines. Peptides are optional seasoning, not the whole meal.",
        ],
      },
      {
        heading: "Who benefits from the prestige jar",
        paragraphs: [
          "Keep Protini when you sampled it, tolerated it, and the cushiony cream texture is what makes you moisturize twice a day. Consistency beats bargain hunting if bargain products sit idle.",
          "Stay with Protini when you want one jar that signals peptides without layering a separate peptide serum. The convenience premium is real for busy routines.",
          "Rebuy the original when fragrance-heavy luxury creams have irritated you and you want a cleaner-leaning prestige option that still feels special in the hand. Emotional reward is a valid skincare motivator when the budget allows.",
        ],
      },
      {
        heading: "Comparison: Protini vs CeraVe Moisturizing Cream",
        table: {
          caption: "Original vs primary barrier-rich drugstore swap linked on this page.",
          headers: ["", "Drunk Elephant Protini", "CeraVe Moisturizing Cream"],
          rows: [
            [
              "Key actives",
              "Multi-peptide blend; amino acids; hydrators",
              "Ceramides; hyaluronic acid; barrier lipids",
            ],
            ["Texture", "Cushioned medium-rich cream", "Dense rich cream"],
            ["Finish", "Cosmetic springy cream", "Occlusive barrier seal"],
            ["Typical size", "50 ml / 1.7 oz class jar", "Large tub (often 12–16 oz)"],
            ["Price per ml/oz band", "Prestige cream ($$$ per oz)", "Drugstore tub ($ per oz)"],
          ],
        },
        paragraphs: [
          "Many households use the tub on body and cheeks while keeping Protini as a face-only treat. Compare per-ounce math with how much you realistically apply.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Peptide moisturizers without hype",
        paragraphs: [
          "GlowGuide references publicly listed ingredients and typical shopper goals. We do not claim dermatologist review of every comparison on this page.",
          "See a clinician for sudden volume loss, deep lines that bother you medically, or rashes tied to new moisturizers.",
          "When budget tightens, a peptide serum plus drugstore ceramide cream often covers both shopping urges without pretending to be Protini.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "drunk-elephant-lala-retro-dupe",
        label: "Drunk Elephant Lala Retro dupe",
      },
      {
        slug: "la-mer-moisturizing-cream-dupe",
        label: "La Mer Moisturizing Cream dupe",
      },
      { slug: "tatcha-water-cream-dupe", label: "Tatcha Water Cream dupe" },
    ],
    relatedGuides: [
      {
        slug: "best-moisturizer-for-dry-skin",
        label: "Best moisturizer for dry skin",
      },
      {
        slug: "best-ceramide-moisturizer-for-sensitive-skin",
        label: "Best ceramide moisturizer for sensitive skin",
      },
      {
        slug: "anti-aging-skincare-routine",
        label: "Anti-aging skincare routine",
      },
    ],
    faqs: [
      {
        question: "Is layering The Ordinary Multi-Peptide plus CeraVe the closest Protini split?",
        answer:
          "For many shoppers, yes: peptides in the serum step and barrier cream on top approximate the two jobs Protini merges. Texture still differs, and you must enjoy layering.",
      },
      {
        question: "Can I use Protini and retinol in the same week?",
        answer:
          "Many schedules alternate retinoid nights with gentler moisturizer nights, or they buffer retinoids with cream on dry zones. Patch test and slow down if stinging appears. This is general cosmetic layering talk, not personalized medical instruction.",
      },
      {
        question: "Why pick CeraVe PM instead of the tub if Protini felt heavy?",
        answer:
          "CeraVe PM is lighter and includes niacinamide, which some combination skin prefers on full-face application. The tub is richer and often better when flakes are the main complaint.",
      },
    ],
  },
  {
    slug: "la-mer-moisturizing-cream-dupe",
    title: "La Mer Moisturizing Cream dupe",
    description:
      "La Mer Moisturizing Cream alternatives: rich ceramide moisturizers, lighter clinical lotions, luxury ritual vs drugstore barrier repair, and when La Mer still makes sense.",
    eyebrow: "Dupe",
    originalName: "La Mer Moisturizing Cream",
    intro:
      `La Mer Moisturizing Cream is one of the best-known luxury moisturizers: dense, pampering, and wrapped in Miracle Broth ferment storytelling as much as transparent INCI simplicity. Shoppers buy it for deep moisture, a sensory ritual, and brand status, even when dermatology-friendly drugstore creams could address dryness with ceramides at a fraction of the price. GlowGuide compares La Mer to the richer creams and lotions we already link in our dupe library, with emphasis on barrier lipids, texture, and finish rather than duplicating a proprietary ferment complex. No drugstore jar is La Mer with a different label. This page is not medical advice. For seasonal dryness routines, read [winter skincare routine for dry skin](/guides/winter-skincare-routine-for-dry-skin). To compare pharmacy giants directly, see [CeraVe vs La Roche-Posay moisturizer](/guides/cerave-vs-la-roche-posay-moisturizer). Find La Mer through verified search when you want current sizing ([search Dermstore](${dermstoreSearchLink("La Mer Moisturizing Cream")})).`,
    sections: [
      {
        heading: "Luxury rich cream: what you are buying",
        paragraphs: [
          "La Mer’s Moisturizing Cream occupies a top luxury price band. Marketing centers on fermented kelp Miracle Broth, rich emollients, and a heavy cream texture that can feel like a blanket on windburned or dehydrated skin. Formulas evolve; read the jar you actually purchase instead of relying on decade-old reviews.",
          "The experience includes scent and ritual for many users: warming the cream between fingers, pressing rather than rubbing, pairing with other La Mer steps. That ceremony is part of the value calculation, separate from whether ceramides alone could fix tightness.",
          "La Mer is not a prescription eczema therapy. Severe cracking, bleeding, or spreading rash needs professional care, not a richer luxe jar.",
        ],
      },
      {
        heading: "Drugstore barrier creams that hydrate seriously",
        paragraphs: [
          `CeraVe Moisturizing Cream is the workhorse ceramide tub for face and body dryness when you want occlusive barrier support without luxury pricing ([shop on Amazon](${amazonUrl("B087GNBPXT")})). Overlap: rich cream that seals water in. Divergence: transparent ceramide/cholesterol/fatty acid focus instead of ferment broth narrative; usually fragrance-free.`,
          `La Roche-Posay Toleriane Double Repair Face Moisturizer is a clinical-leaning daily lotion with ceramides and niacinamide when La Mer feels suffocating ([shop on Amazon](${amazonUrl("B01N9SPQHQ")})). Overlap: barrier-minded moisturizer. Divergence: lighter lotion slip for daytime SPF and makeup stacks.`,
          `CeraVe PM Facial Moisturizing Lotion is the night lotion alternative when you want ceramides without diving into a dense tub cream ([shop on Amazon](${amazonUrl("B00365DABC")})). Overlap: everyday moisturizer habit. Divergence: niacinamide-forward lotion rather than ultra-rich luxury texture.`,
        ],
      },
      {
        heading: "Ferment story vs ceramide math",
        paragraphs: [
          "Similar goal: stop tight, flaky, uncomfortable dryness with a richer moisturizer step. Different story: La Mer sells proprietary ferment mystique and spa-like sensory payoff. CeraVe and Toleriane sell recognizable barrier lipids at scales easy to repeat every month.",
          "Fragrance can be the hidden divider. Luxury creams often include scent profiles fans adore and reactive skin hates. Drugstore fragrance-free tubs remove that risk even when they feel less glamorous.",
          "Oily or acne-prone zones may rebel against the densest luxury creams. Zone moisturizing or lighter lotions prevents clogging panic while still fixing real dryness on cheeks.",
        ],
      },
      {
        heading: "Where dupes stop matching the jar",
        paragraphs: [
          "No linked drugstore cream copies La Mer’s exact ferment complex, scent architecture, or ultra-premium emollient blend. Dupes here address dryness and barrier repair, not status ritual.",
          "Rich creams can look shiny in photos and feel greasy if you over-apply on combination skin. That is true for luxury and pharmacy alike.",
          "Hyaluronic acid serums underneath help, but they do not replace a sealing cream. You can pair drugstore HA with drugstore cream and skip luxury entirely if the seal is what your barrier needed.",
        ],
      },
      {
        heading: "Why some people rebuy La Mer anyway",
        paragraphs: [
          "Stay with La Mer when the sensory ritual keeps you consistent through brutal winter months and your budget absorbs the cost. Emotional compliance is underrated in skincare.",
          "Rebuy when drugstore creams fixed flaking but never felt enjoyable, and you know you will use the luxe jar twice daily because it feels rewarding.",
          "Keep La Mer when fragrance is pleasant to you and pharmacy fragrance-free creams felt clinical enough that you skipped moisturizer. Enjoyment matters for adherence.",
        ],
      },
      {
        heading: "Side-by-side: La Mer vs CeraVe Moisturizing Cream",
        table: {
          caption: "Original vs primary drugstore barrier cream linked in this dupe guide.",
          headers: ["", "La Mer Moisturizing Cream", "CeraVe Moisturizing Cream"],
          rows: [
            [
              "Key actives",
              "Ferment broth complex; rich emollients (check label)",
              "Ceramides; hyaluronic acid; petrolatum blend",
            ],
            ["Texture", "Very rich luxury cream", "Dense barrier cream"],
            ["Finish", "Occlusive glow; scented experience", "Protective seal; typically fragrance-free"],
            ["Typical size", "Small luxury jar (1–2 oz class)", "Large tub (12–16 oz common)"],
            ["Price per ml/oz band", "Ultra-luxury ($$$$ per oz)", "Drugstore ($ per oz)"],
          ],
        },
        paragraphs: [
          "If your goal is strictly reducing transepidermal water loss overnight, the tub often wins on economics. If your goal is luxury ritual, La Mer remains in its own category.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: [DISCLOSURE],
      },
      {
        heading: "Rich cream limits for oily or reactive skin",
        paragraphs: [
          "GlowGuide compares public ingredient narratives; we do not claim independent La Mer ferment testing or laboratory equivalence studies.",
          "Eczema, perioral dermatitis, and painful fissures deserve clinical evaluation rather than escalating moisturizer price alone.",
          "Start with patch tests when jumping from scented luxury to fragrance-free tubs, even when both are marketed for dryness.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "drunk-elephant-protini-dupe",
        label: "Drunk Elephant Protini dupe",
      },
      {
        slug: "kiehls-ultra-facial-cream-dupe",
        label: "Kiehl's Ultra Facial Cream dupe",
      },
      { slug: "tatcha-dewy-skin-cream-dupe", label: "Tatcha Dewy Skin Cream dupe" },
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
        slug: "winter-skincare-routine-for-dry-skin",
        label: "Winter skincare routine for dry skin",
      },
    ],
    faqs: [
      {
        question: "Does CeraVe Moisturizing Cream replace La Mer for winter dryness?",
        answer:
          "For many people with basic dryness and a healthy barrier, the tub provides ceramides and occlusion at far lower cost. You give up ferment marketing, luxury scent, and the emotional ritual, not necessarily comfortable skin.",
      },
      {
        question: "When should I choose Toleriane Double Repair instead of the CeraVe tub?",
        answer:
          "When La Mer felt heavy but you still want ceramides and niacinamide in a lighter lotion for under sunscreen. It is a daytime-friendly direction compared with the densest jars.",
      },
      {
        question: "Can I use hyaluronic acid instead of buying La Mer?",
        answer:
          "Hyaluronic acid attracts water; it does not replace a sealing cream. Pair humectants with CeraVe or Toleriane rather than expecting a serum alone to mimic La Mer’s occlusive finish.",
      },
    ],
  },

  {
    slug: "skinceuticals-ce-ferulic-dupe",
    title: "SkinCeuticals C E Ferulic dupe",
    description:
      "GlowGuide compares SkinCeuticals C E Ferulic to Paula's Choice C15, CeraVe vitamin C, and Timeless-style CE serums: actives, texture, price per ounce, and where cheaper bottles fall short.",
    eyebrow: "Dupe",
    originalName: "SkinCeuticals C E Ferulic",
    intro:
      `SkinCeuticals C E Ferulic is the prestige morning serum people cite when they want a high-strength L-ascorbic acid formula with vitamin E and ferulic acid in one water-light dropper. It is not a moisturizer, not a prescription pigment treatment, and not magic in a week. GlowGuide built this page for shoppers who like the idea behind that trio but not the repeat cost — especially when vitamin C already oxidizes if you leave the cap off or store the bottle on a sunny windowsill. We compare directions that share a similar shopping job on paper. None of them are proven identical copies, and label details change by batch. Locate the original on Dermstore when you want to verify the current INCI and percentage claims ([shop on Dermstore](${dermstoreLink("https://www.dermstore.com/p/skinceuticals-c-e-ferulic-with-15-l-ascorbic-acid-vitamin-c-serum-30ml/11289609/")})). If you are still picking your first bottle, start with [best vitamin C serum for beginners](/guides/best-vitamin-c-serum-for-beginners) before you chase the strongest acid on the shelf. Pair morning vitamin C with sunscreen every day — see [best sunscreen for dark spots](/guides/best-sunscreen-for-dark-spots) when uneven color is the main motivator. This is ingredient- and texture-based shopping guidance from GlowGuide, not a diagnosis or treatment plan. Take the [quiz](/quiz) if you want the rest of your routine matched to your skin type and goals.`,
    sections: [
      {
        heading: "Why the C E Ferulic trio gets copied so often",
        paragraphs: [
          "C E Ferulic is usually discussed as a water-based antioxidant serum built around pure L-ascorbic acid at a high percentage, buffered with vitamin E and ferulic acid. That combination is the reason the name travels: ferulic and vitamin E are often described as supporting stability and antioxidant activity in vitamin C formulas, which matters because L-ascorbic acid is famously finicky. The finish is typically light and slightly tacky until moisturizer and SPF go on top, and many people feel a short sting on first use — especially if their barrier is already compromised from retinoids or over-exfoliation.",
          "Prestige clinical branding, amber glass, and a price that hurts when you pour oxidized product down the drain are part of the package too. Shoppers are not only buying actives; they are buying a ritual they will repeat most mornings. GlowGuide treats “dupe” as shorthand for a similar morning antioxidant step, not a certificate that two dropper bottles share the same pH, preservative system, and six-month stability once opened.",
          "Strong L-ascorbic acid can irritate reactive skin. If stinging lasts beyond a minute, you develop a rash, or pigment is changing quickly, pause the serum and talk to a clinician about your goals. For everyday dullness support without diving straight into the deepest end of the pool, drugstore stabilized vitamin C or a moderate booster is often the smarter first purchase.",
        ],
      },
      {
        heading: "SkinCeuticals C E Ferulic vs Paula's Choice C15 Super Booster",
        paragraphs: [
          `Paula's Choice C15 Super Booster is the closest match on this page for shoppers who want a high-strength vitamin C treatment energy without the SkinCeuticals receipt. It is a booster format: a few drops mixed into serum or moisturizer, which changes how the product feels on skin compared with applying a finished serum straight from a pipette. C15 is not marketed as the exact C E Ferulic ratio, and Paula's Choice uses its own supporting blend — still, it is the primary swap we return to when people ask for a mid-range alternative they can buy through our Paula's Choice helper ([shop Paula's Choice](${PC_C15}); [also on Amazon](${amazonUrl("B00EYVSOKY")})).`,
          `CeraVe Skin Brightening Vitamin C Serum sits farther away on the chemistry chart. It leans on a stabilized vitamin C form plus ceramides and niacinamide for a cushioned drugstore morning step ([shop on Amazon](${amazonUrl("B07PNCCLD2")})). It is a strong pick when sting history or barrier repair matters more than matching L-ascorbic acid percentage on the label. Timeless-style CE Ferulic serums are another common comparison online; stock and formula revisions shift, so use Dermstore search when you want that retailer on the day you buy ([search Dermstore](${dermstoreSearchLink("Timeless CE Ferulic")})).`,
          "Use the table below as a shopping map, not a scorecard. Price per milliliter bands shift with sales, bundle sets, and country — confirm size and shelf price on the listing you actually open.",
        ],
        table: {
          caption:
            "Original vs primary swap on this GlowGuide page. Strengths follow brand labeling; texture and price bands are shopping guidance.",
          headers: [
            "Product",
            "Key actives",
            "Texture",
            "Finish",
            "Typical size",
            "Price per ml/oz band",
          ],
          rows: [
            [
              "SkinCeuticals C E Ferulic",
              "High-strength L-ascorbic acid with vitamin E + ferulic acid (confirm % on label)",
              "Water-light serum",
              "Slightly tacky until layered; clinical serum feel",
              "~30 ml / ~1 fl oz",
              "$$$$ (prestige clinical)",
            ],
            [
              "Paula's Choice C15 Super Booster",
              "~15% vitamin C booster with supporting antioxidants (not identical CE trio)",
              "Thin booster liquid",
              "Depends on mixer; often silky when blended into cream",
              "~20 ml / ~0.67 fl oz (verify listing)",
              "$$–$$$ (mid-range treatment)",
            ],
          ],
        },
      },
      {
        heading: "Where affordable vitamin C serums usually fall short",
        paragraphs: [
          "Packaging and oxidation: L-ascorbic acid rewards opaque, air-restrictive packaging and cool storage. A budget serum in a clear bottle may darken faster, which does not automatically mean it never worked — but it does mean you may finish fewer usable mornings per bottle than you planned.",
          "pH and sting: High-strength L-ascorbic acid formulas are often formulated at a lower pH, which is part of why they tingle. Stabilized drugstore vitamin C forms trade some of that intensity for gentler daily use. If your goal is minimum sting, CeraVe's direction is usually easier than C15 or C E Ferulic on week one.",
          "Ferulic prestige narrative: Timeless-style CE products may echo the marketing story, yet batch freshness, dropper quality, and how long a bottle sat in a warehouse still change your experience. GlowGuide does not treat any third-party bottle as a licensed clone of SkinCeuticals.",
          "Finish under makeup: C E Ferulic's light tack can grip foundation nicely once you wait sixty seconds. Booster formats vary with whatever moisturizer you mix into — great if you love customization, frustrating if you want one-and-done texture every morning.",
        ],
      },
      {
        heading: "When C E Ferulic still deserves the cart",
        paragraphs: [
          "Stay with SkinCeuticals when you have already patch-tested high-strength L-ascorbic acid, you finish bottles before they oxidize, and the specific serum finish is what keeps you consistent. Consistency plus sunscreen moves the needle more than cycling through five 'almost dupes' that each sting or pill under SPF.",
          "Splurge-minded shoppers who want a single finished serum — no mixing, no guesswork — often prefer the original dropper workflow over a booster. If you travel often, the original's reputation for stability in proper storage may matter more than saving ten dollars on a replacement that turned orange in six weeks.",
          "Save with Paula's Choice C15 when you want a credible high-strength vitamin C step at a mid-range price and you are willing to blend drops into your existing moisturizer. Save with CeraVe when you want ceramide cushioning and a gentler vitamin C form at drugstore pricing. Search Timeless on Dermstore only when you explicitly want that CE-style positioning and you will read the current label before checkout.",
          "For a wider drugstore shortlist beyond this dupe page, see [best drugstore vitamin C serum](/guides/best-drugstore-vitamin-c-serum). When dark spots are the headline concern, layer expectations with [best serum for dark spots](/guides/best-serum-for-dark-spots) so you are not expecting vitamin C alone to erase years of sun in one month.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: ["[DISCLOSURE]"],
      },
      {
        heading: "Vitamin C shopping without miracle claims",
        paragraphs: [
          "We compare published ingredient stories, typical textures, and price bands using the same Amazon, Paula's Choice, and Dermstore helpers as the rest of glowguide.love. We do not run independent chemistry testing or say any linked serum is formula-identical to SkinCeuticals C E Ferulic.",
          "Vitamin C may support a brighter, more even appearance for some people when paired with sunscreen. It is not a substitute for prescription hydroquinone, laser plans, or medical workups for melasma.",
          "Stop using a serum that burns, welts, or leaves persistent peeling. A dermatologist or other licensed clinician can help when pigment is deep, spreading, or tied to hormone shifts.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "skinceuticals-phloretin-cf-dupe",
        label: "SkinCeuticals Phloretin CF dupe",
      },
      {
        slug: "sunday-riley-good-genes-dupe",
        label: "Sunday Riley Good Genes dupe",
      },
      {
        slug: "glow-recipe-dew-drops-dupe",
        label: "Glow Recipe Dew Drops dupe",
      },
    ],
    relatedGuides: [
      {
        slug: "best-vitamin-c-serum-for-beginners",
        label: "Best vitamin C serum for beginners",
      },
      {
        slug: "best-drugstore-vitamin-c-serum",
        label: "Best drugstore vitamin C serum",
      },
      {
        slug: "best-serum-for-dark-spots",
        label: "Best serum for dark spots",
      },
    ],
    faqs: [
      {
        question: "Why did my vitamin C serum turn brown — is it still safe to use?",
        answer:
          "Oxidation often shows up as amber or brown liquid, especially with L-ascorbic acid. Many people replace the bottle when color shifts dramatically or smell changes, because potency and irritation risk are harder to trust. Store tightly closed, away from heat and light, and write an open date on the box.",
      },
      {
        question: "Can I use Paula's Choice C15 booster straight instead of mixing it?",
        answer:
          "Paula's Choice markets C15 as a booster meant to blend into another product. Some people apply drops alone after patch testing, but sting can increase without a cushioning moisturizer. Follow the brand directions on the current packaging and scale up slowly.",
      },
      {
        question: "Does C E Ferulic replace sunscreen?",
        answer:
          "No. Vitamin C is a morning antioxidant step; broad-spectrum SPF is still what defends against new UV damage. Use serum first, moisturizer if needed, then sunscreen as the last step.",
      },
    ],
  },
  {
    slug: "tatcha-water-cream-dupe",
    title: "Tatcha Water Cream dupe",
    description:
      "GlowGuide compares Tatcha The Water Cream to Neutrogena Hydro Boost, Paula's Choice CLEAR, and Glow Recipe Pink Juice: gel-cream texture, oil-free moisture, and where budget jars differ.",
    eyebrow: "Dupe",
    originalName: "Tatcha The Water Cream",
    intro:
      "Tatcha The Water Cream is a prestige oil-free gel cream shoppers reach for when combination skin wants moisture without a heavy occlusive film. The marketing leans on Japanese botanicals, a water-burst sensory story, and a jar that looks lovely on a vanity. GlowGuide is not here to recreate that ritual — we map lighter gel creams that can moisturize a similar skin type using products already linked on this site. None of them duplicate Tatcha's full botanical complex, fragrance character, or packaging experience. If you are building a combination routine from scratch, read [best moisturizer for combination skin](/guides/best-moisturizer-for-combination-skin) before you buy three jars that fight each other under sunscreen. Oily T-zones that still need hydration can cross-check [best lightweight moisturizer for oily skin](/guides/best-lightweight-moisturizer-for-oily-skin) and [best moisturizer for oily skin](/guides/best-moisturizer-for-oily-skin). Gel creams hydrate and soften; they do not replace acne prescriptions or extract clogged pores by themselves. This page is GlowGuide shopping context — not medical advice. Take the [quiz](/quiz) when you want a full routine shortlist instead of guessing at moisturizers alone.",
    sections: [
      {
        heading: "The Water Cream finish shoppers pay luxury prices to keep",
        paragraphs: [
          "The Water Cream sits in Tatcha's prestige moisturizer range. On skin, it is known for a lightweight, oil-free gel-cream slip that spreads easily and dries down without the waxiness some barrier creams leave behind. Brand copy emphasizes pores and balancing moisture for combination faces; check the current ingredient list for fragrance, botanical extracts, and any actives if you are reactive.",
          "It is a moisturizer step — not a niacinamide treatment at serum strength, not an SPF, and not a substitute for acne medication when breakouts are inflammatory. People love it for how it layers under makeup on days when a rich cream would slide off by noon.",
          "Prestige pricing buys consistent texture batch to batch for many loyal users, plus the sensory experience of a water-release gel. When that experience is what makes you moisturize every night, a drugstore gel is not a fair trade emotionally — even if humectants overlap on a spreadsheet.",
        ],
      },
      {
        heading: "Tatcha Water Cream vs Neutrogena Hydro Boost Water Gel",
        paragraphs: [
          `Neutrogena Hydro Boost Water Gel is the primary budget comparison on this page: a widely available water-gel moisturizer with hyaluronic acid marketing that combination and oily shoppers already know ([shop on Amazon](${amazonUrl("B00NR1YQHM")})). It captures the broad job of light, oil-free hydration without Tatcha's botanical story or jar aesthetic. You get drugstore pricing and a simpler INCI — which can be a feature if fragrance-heavy prestige creams sting your cheeks.`,
          `Paula's Choice CLEAR Oil-Free Moisturizer is the pick when breakouts and clogged pores ride along with your combination pattern ([shop Paula's Choice](${PC_CLEAR}); [also on Amazon](${amazonUrl("B07HZWXGJ7")})). It is still oil-free gel-cream territory, but the formula speaks to acne-adjacent routines with niacinamide and ceramides in a clinical CLEAR line — a different vibe from a ritual jar on a vanity tray.`,
          `Glow Recipe Watermelon Glow Pink Juice Oil-Free Moisturizer overlaps on oil-free gel-cream energy with a fruit-fragrance personality ([shop on Glow Recipe](${PINK})). It is not cheaper than Tatcha for everyone, but it is a useful same-category comparison when you want glowy gel moisture from a brand that also sells niacinamide dew products.`,
          "The table contrasts the original with Hydro Boost as the main save option. Confirm exact ounces on the Amazon or retailer listing you use — Hydro Boost sells multiple variants and refill pods.",
        ],
        table: {
          caption:
            "Tatcha vs Neutrogena Hydro Boost on this page. Price bands are typical US Amazon/list ranges and move with promos.",
          headers: [
            "Product",
            "Key actives / focus",
            "Texture",
            "Finish",
            "Typical size",
            "Price per ml/oz band",
          ],
          rows: [
            [
              "Tatcha The Water Cream",
              "Oil-free gel cream; botanical + hydration story (see label)",
              "Water-cream gel",
              "Soft, often semi-matte once set; makeup-friendly",
              "~50 ml / ~1.7 oz jar (verify SKU)",
              "$$$$ (prestige moisturizer)",
            ],
            [
              "Neutrogena Hydro Boost Water Gel",
              "Hyaluronic acid-forward water gel (variant-dependent)",
              "Clear-ish water gel",
              "Light, sometimes slightly tacky until dry",
              "~48 ml / ~1.7 oz (verify variant)",
              "$ (drugstore)",
            ],
          ],
        },
      },
      {
        heading: "Paula's Choice CLEAR and Pink Juice when Hydro Boost is not enough",
        paragraphs: [
          "Choose CLEAR when your moisturizer must play nice with benzoyl peroxide, retinoids, or daily BHA — you want oil-free moisture without heavy lipids that trap sweat. CLEAR is not a pore strip; it is a supportive gel cream while you treat breakouts elsewhere in the routine.",
          "Choose Pink Juice when you tolerate fragrance and want a slightly more glow-forward gel cream from a prestige-adjacent K-beauty-inspired line. Patch test if watermelon or essential oils have stung you before.",
          "If fragrance is a dealbreaker, Hydro Boost and CLEAR are usually safer bets than scented gel creams. For sunscreen pilling, reduce moisturizer amount, wait ninety seconds, then apply SPF in thin layers — see combination guides if the issue persists.",
        ],
      },
      {
        heading: "What Tatcha still does that dupes rarely match",
        paragraphs: [
          "Sensory branding: The Water Cream's water-burst feel and curated scent profile are deliberate. Drugstore gels hydrate; they do not copy Japanese botanical storytelling or luxury jar heft.",
          "Combination-skin marketing cohesion: Tatcha sells an entire ritual — cleansers, essences, SPF partners — that makes the Water Cream feel like one chapter in a novel. Hydro Boost is an excellent single chapter, not the same narrative.",
          "Very dry zones: Flaking cheeks or eczema-prone patches may need a richer cream layered over gel on dry areas only. Water creams can feel insufficient alone in winter; pair with [winter skincare routine for dry skin](/guides/winter-skincare-routine-for-dry-skin) ideas if that is your pattern.",
          "Pore expectations: No gel cream permanently shrinks pores. Exfoliants and retinoids address texture over weeks; moisturizer keeps the barrier comfortable while you treat.",
        ],
      },
      {
        heading: "Who should keep Tatcha — and who should grab Hydro Boost",
        paragraphs: [
          "Keep Tatcha when you have patch-tested the formula, the texture makes you moisturize twice a day without skipping, and the brand experience matters to your routine adherence. Adherence beats owning a cheap jar you avoid because it feels boring.",
          "Grab Neutrogena Hydro Boost when you want straightforward water-gel hydration at drugstore cost and you do not need prestige botanicals to enjoy skincare.",
          "Grab Paula's Choice CLEAR when oil-free moisture during active acne care is the priority. Grab Glow Recipe Pink Juice when you want an oil-free gel cream with fragrance and glow marketing from a line you already like.",
          "Related prestige comparisons on GlowGuide include [Glow Recipe Dew Drops dupe](/dupes/glow-recipe-dew-drops-dupe) for dewy serum layers and [Supergoop Unseen dupe](/dupes/supergoop-unseen-sunscreen-dupe) when your combination routine needs a lightweight SPF that grips makeup.",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: ["[DISCLOSURE]"],
      },
      {
        heading: "GlowGuide boundaries for moisturizer dupes",
        paragraphs: [
          "We link only products already used on this dupe page through GlowGuide's Amazon, Paula's Choice, and Glow Recipe helpers. Ingredient lists change; always read the box you receive.",
          "Moisturizers support barrier comfort. Persistent acne, pain, or swelling deserves professional care rather than endless jar swaps.",
          "Patch test new gel creams along the jaw when botanicals or fragrance are present — especially if you already react to essential oils.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "glow-recipe-dew-drops-dupe",
        label: "Glow Recipe Dew Drops dupe",
      },
      {
        slug: "supergoop-unseen-sunscreen-dupe",
        label: "Supergoop Unseen dupe",
      },
    ],
    relatedGuides: [
      {
        slug: "best-moisturizer-for-combination-skin",
        label: "Best moisturizer for combination skin",
      },
      {
        slug: "best-lightweight-moisturizer-for-oily-skin",
        label: "Best lightweight moisturizer for oily skin",
      },
      {
        slug: "best-moisturizer-for-oily-skin",
        label: "Best moisturizer for oily skin",
      },
    ],
    faqs: [
      {
        question: "Can I use Water Cream and Hydro Boost interchangeably?",
        answer:
          "They can play the same moisturizer step for many combination routines, but feel, fragrance, and supporting ingredients differ. Swap when you want lighter billing, not because you expect identical skin results in one week.",
      },
      {
        question: "Why does my gel moisturizer pill under sunscreen?",
        answer:
          "Too much product, incompatible silicones, or layering too quickly often cause pilling. Use a pea- to dime-sized amount, let it absorb, then apply SPF in a thin coat. If pilling continues, try CLEAR or a different SPF texture from our oily-skin guides.",
      },
      {
        question: "Is an oil-free gel cream enough for dehydrated combination skin?",
        answer:
          "Dehydration is lack of water, not only lack of oil. Gel creams help, but you may also need a hydrating toner or serum with humectants, then seal with this moisturizer. If skin still feels tight, combine approaches from our combination and lightweight moisturizer guides.",
      },
    ],
  },
  {
    slug: "sunday-riley-good-genes-dupe",
    title: "Sunday Riley Good Genes dupe",
    description:
      "GlowGuide compares Sunday Riley Good Genes to The Ordinary lactic acid, Paula's Choice 8% AHA gel, and 2% BHA liquid: exfoliant strength, texture, and when to keep the prestige bottle.",
    eyebrow: "Dupe",
    originalName: "Sunday Riley Good Genes",
    intro:
      `Sunday Riley Good Genes is a prestige leave-on treatment shoppers buy when they want chemical exfoliation with a smoother, brighter surface over time — usually powered by lactic acid in a silky treatment texture rather than a watery toner. GlowGuide compares other exfoliants we already link on this page so you can decide whether the Sunday Riley bottle is paying for results you will actually use, or for a finish you can approximate elsewhere. Good Genes is not a moisturizer, not a retinoid, and not gentle enough for nightly use for most beginners. Acids increase sun sensitivity, so morning SPF is non-negotiable the day after an exfoliant night. Read [aha vs bha for dull skin](/guides/aha-vs-bha-for-dull-skin) when you are unsure whether your dullness is surface texture or clogged pores. Schedule acids responsibly with [skin cycling routine for beginners](/guides/skin-cycling-routine-for-beginners). Locate the current Sunday Riley listing through Dermstore search when you want to verify acid percentage on the label ([search Dermstore](${dermstoreSearchLink("Sunday Riley Good Genes")})). This is GlowGuide product guidance, not medical advice. Take the [quiz](/quiz) for a matched routine if you are stacking acids with retinol.`,
    sections: [
      {
        heading: "What Good Genes promises in a prestige dropper",
        paragraphs: [
          "Good Genes is positioned as a lactic-acid-driven treatment in Sunday Riley's top shelf price band, often paired with supporting ingredients that make the serum feel more like a silky lotion than The Ordinary's thin acids. Brand messaging targets dullness, uneven texture, and lack of radiance — confirm the exact acid percentage and companion actives on the packaging you receive, because Sunday Riley has revised formulas over the years.",
          "Texture is a huge part of why people rebuy: a cushioned spread that feels treatment-grade without the grit of a scrub. That sensory experience is difficult to clone with a budget watery serum, even when the acid family overlaps.",
          "Overuse shows up fast as shine followed by sting, then flaky barriers. If you are already using retinol, benzoyl peroxide, or daily vitamin C at high strength, adding an acid every night is usually too much without a plan.",
        ],
      },
      {
        heading: "Sunday Riley Good Genes vs The Ordinary Lactic Acid 10% + HA",
        paragraphs: [
          `The Ordinary Lactic Acid 10% + HA is the primary budget comparison here: a straightforward lactic exfoliant with hyaluronic acid in a watery serum ([shop on Amazon](${amazonUrl("B07NDNPCKW")})). It shares the broad acid family with Good Genes but not the prestige base, added botanicals, or silky treatment glide. Many shoppers tolerate it well when they start two nights weekly and buffer with moisturizer if sting appears.`,
          `Paula's Choice Skin Perfecting 8% AHA Gel shifts the chemistry to glycolic in a leave-on gel ([shop Paula's Choice](${PC_AHA})). Pick it when your dullness feels like dead surface cells rather than clogged pores, and you prefer gel delivery over Sunday Riley's lotion-like treatment. It is still an AHA, not a byte-for-byte Good Genes replacement.`,
          `Paula's Choice 2% BHA Liquid belongs on the same page because texture confusion sends shoppers to the wrong acid ([shop Paula's Choice](${PC_BHA}); [also on Amazon](${amazonUrl("B00949CTQQ")})). BHA penetrates oil in pores; lactic and glycolic AHAs work more on surface renewal. If blackheads dominate, BHA may outrank Good Genes for your goal even though it is not an AHA dupe.`,
          "Compare Good Genes and The Ordinary in the table, then read where each falls short before you buy three acids at once.",
        ],
        table: {
          caption:
            "Original vs primary lactic swap on GlowGuide. Acid percentages follow product labels; introduce slowly.",
          headers: [
            "Product",
            "Key actives",
            "Texture",
            "Finish",
            "Typical size",
            "Price per ml/oz band",
          ],
          rows: [
            [
              "Sunday Riley Good Genes",
              "Lactic acid treatment (confirm % on label) + supporting blend",
              "Silky treatment serum",
              "Satin, often fast-absorbing",
              "~50 ml / ~1.7 oz (verify SKU)",
              "$$$$ (prestige treatment)",
            ],
            [
              "The Ordinary Lactic Acid 10% + HA",
              "Lactic acid 10% with hyaluronic acid",
              "Watery serum",
              "Light, can feel tacky until layered",
              "~30 ml / ~1 fl oz",
              "$ (budget acid)",
            ],
          ],
        },
      },
      {
        heading: "Glycolic gel and BHA when lactic is not the right tool",
        paragraphs: [
          "Paula's Choice 8% AHA Gel is the pivot when you want a leave-on glycolic gel with a decade-long fan base rather than lactic acid specifically. Glycolic molecules are smaller than lactic, which can mean more tingle for some faces — patch test along the jaw and keep frequency low at first.",
          "Paula's Choice 2% BHA is the pivot when pores clog with sebum and you see blackheads or closed comedones alongside dullness. It will not mimic Good Genes' surface-smoothing story, but it may solve the complaint you actually look in the mirror for.",
          "Do not stack 8% AHA gel, Good Genes, and BHA on the same night without a dermatologist-level plan. GlowGuide prefers spaced nights — see skin cycling — so your barrier keeps accepting treatment months from now, not just one aggressive week.",
        ],
      },
      {
        heading: "Where budget acids miss the Good Genes experience",
        paragraphs: [
          "Texture and slip: The Ordinary is thin and utilitarian. Good Genes feels like a single silky step you want to apply — that matters if you skip watery products on busy nights.",
          "Supporting ingredients: Sunday Riley bundles additional brightening and soothing story beyond raw acid percentage. Budget serums may list fewer companion actives, which changes how skin feels even when acid strength looks similar on paper.",
          "Scent and sensitization: Prestige treatments often include fragrance or essential oils. If those irritate you, a plain Ordinary bottle may outperform an expensive rebuy you dread.",
          "Expectation timing: AHAs help texture gradually. None of these products erase indented scars or treat melasma alone. Combine realistic timelines with [how to fix dull skin](/guides/how-to-fix-dull-skin) habits like SPF and gentler cleansing.",
        ],
      },
      {
        heading: "When Sunday Riley still wins the checkout",
        paragraphs: [
          "Stay with Good Genes when you have calibrated frequency, your skin tolerates lactic acid at the labeled strength, and the treatment texture keeps you compliant month after month. Paying more per ounce is rational if a budget acid sits unused in a drawer.",
          "Switch to The Ordinary Lactic Acid 10% when you want the simplest lactic step and you are willing to buffer and schedule nights carefully. Switch to Paula's Choice 8% AHA Gel when glycolic in a gel sounds more pleasant than lactic in a watery dropper. Switch to 2% BHA when pores — not surface grain — are the main texture issue.",
          "If you also chase morning antioxidant support, compare [SkinCeuticals C E Ferulic dupe](/dupes/skinceuticals-ce-ferulic-dupe) for vitamin C directions that pair with exfoliant nights spaced apart. For peptide moisturizer context after acids, see [Drunk Elephant Protini dupe](/dupes/drunk-elephant-protini-dupe).",
        ],
      },
      {
        heading: "Affiliate disclosure",
        paragraphs: ["[DISCLOSURE]"],
      },
      {
        heading: "GlowGuide safety notes for acid swaps",
        paragraphs: [
          "Patch test new acids behind the ear or along the jaw. Introduce one product at a time so you know what caused a reaction.",
          "Stop exfoliating when skin feels fiery, looks glossy in a painful way, or flakes in sheets. Rebuild with gentle cleanser and moisturizer before reintroducing acids.",
          "See a licensed clinician for pigmentation that does not shift with sunscreen and steady home care, or for cystic breakouts that acids aggravate instead of calm.",
        ],
      },
    ],
    relatedDupes: [
      {
        slug: "skinceuticals-ce-ferulic-dupe",
        label: "SkinCeuticals C E Ferulic dupe",
      },
      {
        slug: "drunk-elephant-protini-dupe",
        label: "Drunk Elephant Protini dupe",
      },
    ],
    relatedGuides: [
      { slug: "aha-vs-bha-for-dull-skin", label: "AHA vs BHA for dull skin" },
      { slug: "how-to-fix-dull-skin", label: "How to fix dull skin" },
      {
        slug: "skin-cycling-routine-for-beginners",
        label: "Skin cycling routine for beginners",
      },
    ],
    faqs: [
      {
        question: "How many nights per week should a Good Genes substitute run?",
        answer:
          "Many beginners start with one or two acid nights weekly, then increase only if skin stays calm. If you already use retinol, treat acids as alternating nights, not doubles, unless a clinician told you otherwise.",
      },
      {
        question: "Is lactic or glycolic closer to Good Genes?",
        answer:
          "Good Genes is built around lactic acid on its label, so The Ordinary Lactic Acid is the closer acid family match. Paula's Choice 8% AHA Gel is glycolic — still an AHA, but a different molecule with its own sting profile.",
      },
      {
        question: "Can I apply moisturizer on top of lactic acid?",
        answer:
          "Yes, when tolerated. Buffering with moisturizer reduces sting for reactive skin. Wait a minute or two after the acid if the brand directions suggest leave-on treatment before sealing.",
      },
    ],
  },
  ...dupesBatch2,
];

function withDupeMeta(dupe: DupePage): DupePage {
  const dates = getDupeDates(dupe.slug);
  const sources = dupe.sources ?? getDupeSources(dupe.slug);
  return {
    ...dupe,
    ...(sources?.length ? { sources } : {}),
    ...(dates?.published ? { published: dupe.published ?? dates.published } : {}),
    ...(dates?.reviewed || dupe.reviewed
      ? { reviewed: dupe.reviewed ?? dates?.reviewed }
      : {}),
  };
}

export const dupesWithMeta: DupePage[] = dupes.map(withDupeMeta);

export function getDupe(slug: string): DupePage | undefined {
  return dupesWithMeta.find((dupe) => dupe.slug === slug) ??
    dupes.find((dupe) => dupe.slug === slug);
}
