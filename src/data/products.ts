import { RoutineProfile } from "@/types";
import {
  amazonUrl,
  cjPaulasChoiceUrl,
  dermstoreSearchLink,
  misshaLink,
} from "@/lib/affiliate";

// Affiliate URLs. Synced with docs/affiliate-links-template.md.
// Paula's Choice: CJ, 7% (Beauty on Amazon is 3%).
// Glow Recipe: Awin, 7%.
// MISSHA US: Awin, advertiser 94039.
// Supergoop: Rakuten, 10%.
// Dermstore: Rakuten, 2% (US only) for brands carried there.
// Everything else still uses Amazon Associates store ID glowguidelove-20.
// Batch 7 guide products (ASINs/paths): B0CM4JVK6H Anthelios UV Hydra, B08RJ4ZHXJ Good Molecules
// Discoloration, B09NM9TFF2 CeraVe Resurfacing Retinol, B077DWJ4H5 Ordinary Retinol 0.2%
// (stock varies), PC azelaic 775.html, PC CLINICAL 1% retinol 801.html, Guava via Awin.

export const routineProfiles: RoutineProfile[] = [
  // ──────────────────────────── OILY / ACNE ────────────────────────────
  {
    id: "oily-acne-clinical-budget",
    title: "The Breakout Fighter",
    subtitle: "A targeted routine to clear and control acne-prone skin",
    description:
      "Your oily, acne-prone skin needs oil-free products with proven actives like salicylic acid and niacinamide. This routine controls excess sebum, unclogs pores, and fights breakouts without over-drying.",
    tags: ["oily", "acne", "clinical", "under-30", "30-75"],
    products: [
      {
        step: "Cleanser",
        name: "BHA Liquid Exfoliant",
        brand: "Paula's Choice",
        price: "$37",
        affiliateUrl:
          "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fskin-perfecting-2pct-bha-liquid-exfoliant%2F201.html",
        amazonUrl: amazonUrl("B00949CTQQ"),
        dermstoreUrl: dermstoreSearchLink("Paula's Choice BHA Liquid Exfoliant"),
        imageUrl: "/products/paulas-choice-bha.jpg",
        whyThisProduct:
          "A well-studied leave-on BHA many people use for congested pores. 2% salicylic acid helps dissolve oil and dead skin inside pores without harsh scrubbing.",
      },
      {
        step: "Treatment",
        name: "Niacinamide 10% + Zinc 1%",
        brand: "The Ordinary",
        price: "$6",
        affiliateUrl: "https://www.amazon.com/dp/B01MDTVZTZ?tag=glowguidelove-20",
        imageUrl: "/products/ordinary-niacinamide.jpg",
        whyThisProduct:
          "Helps control the look of oil and may visibly minimize the look of pores. A budget-friendly active serum many routines start with.",
      },
      {
        step: "Moisturizer",
        name: "CLEAR Oil-Free Moisturizer",
        brand: "Paula's Choice",
        price: "$42",
        affiliateUrl:
          "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fclear-oil-free-moisturizer%2F380.html",
        amazonUrl: amazonUrl("B07HZWXGJ7"),
        dermstoreUrl: dermstoreSearchLink("Paula's Choice CLEAR Oil-Free Moisturizer"),
        imageUrl: "/products/paulas-choice-calm.jpg",
        whyThisProduct:
          "Oil-free gel-cream with niacinamide and ceramides — hydrates acne-prone skin without clogging pores. Pairs with your BHA and niacinamide steps.",
      },
      {
        step: "SPF",
        name: "UV Clear Broad-Spectrum SPF 46",
        brand: "EltaMD",
        price: "$41",
        affiliateUrl: "https://www.amazon.com/dp/B002MSN3QQ?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("EltaMD UV Clear SPF 46"),
        imageUrl: "/products/eltamd-spf.jpg",
        whyThisProduct:
          "A frequently recommended facial SPF for acne-prone skin. Oil-free, non-comedogenic, and contains niacinamide that may help calm the look of breakouts.",
      },
    ],
  },
  {
    id: "oily-acne-clean-budget",
    title: "The Gentle Clarifier",
    subtitle: "Clear skin with clean, non-toxic ingredients",
    description:
      "You want to fight breakouts but prefer gentle, clean formulas. This routine uses plant-derived actives and probiotic technology to clear skin without harsh chemicals.",
    tags: ["oily", "acne", "clean", "under-30", "30-75"],
    products: [
      {
        step: "Cleanser",
        name: "Purifying Face Cleanser",
        brand: "TULA",
        price: "$30",
        affiliateUrl: "https://www.amazon.com/dp/B01BQQUFQU?tag=glowguidelove-20",
        imageUrl: "/products/tula-cleanser.jpg",
        whyThisProduct:
          "Probiotic-powered cleanser that removes excess oil and makeup without stripping your skin barrier.",
      },
      {
        step: "Treatment",
        name: "Salicylic Acid 2% Anhydrous Solution",
        brand: "The Ordinary",
        price: "$8",
        affiliateUrl: "https://www.amazon.com/dp/B09NGJ1PRP?tag=glowguidelove-20",
        imageUrl: "/products/ordinary-salicylic.jpg",
        whyThisProduct:
          "2% salicylic acid in a gentle anhydrous base to exfoliate inside pores and calm blemish-prone skin — widely stocked on Amazon and pairs cleanly with the rest of this routine.",
      },
      {
        step: "Moisturizer",
        name: "Watermelon Glow Pink Juice Moisturizer",
        brand: "Glow Recipe",
        price: "$59",
        affiliateUrl:
          "https://www.awin1.com/cread.php?awinmid=64616&awinaffid=2849591&ued=https%3A%2F%2Fwww.glowrecipe.com%2Fproducts%2Fwatermelon-glow-pink-juice-oil-free-refillable-moisturizer",
        amazonUrl: amazonUrl("B079KXNSSL"),
        imageUrl: "/products/glow-recipe-moisturizer.jpg",
        whyThisProduct:
          "Oil-free gel moisturizer with watermelon and hyaluronic acid — lightweight hydration without extra shine for breakout-prone skin.",
      },
      {
        step: "SPF",
        name: "Protect + Glow SPF 30",
        brand: "TULA",
        price: "$38",
        affiliateUrl: "https://www.amazon.com/dp/B086RGJT4F?tag=glowguidelove-20",
        imageUrl: "/products/tula-spf.jpg",
        whyThisProduct:
          "Clean mineral sunscreen that doubles as a primer. Gives a dewy glow without clogging pores.",
      },
    ],
  },

  // ──────────────────────────── DRY / AGING ────────────────────────────
  {
    id: "dry-aging-clinical-premium",
    title: "The Age-Defying Ritual",
    subtitle: "Clinical-strength anti-aging for dry, mature skin",
    description:
      "Your dry skin craves deep hydration, and you want serious anti-aging results. This routine combines high-strength retinol, peptides, and hyaluronic acid to smooth wrinkles and restore moisture.",
    tags: ["dry", "aging", "clinical", "75-150", "150-plus"],
    products: [
      {
        step: "Cleanser",
        name: "Gentle Cleanser",
        brand: "Obagi",
        price: "$55",
        affiliateUrl: "https://www.amazon.com/dp/B00F6XZNLM?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("Obagi Gentle Cleanser"),
        imageUrl: "/products/obagi-cleanser.jpg",
        whyThisProduct:
          "Professional-strength cleanser that removes impurities without stripping moisture. Formulated for dry, aging skin.",
      },
      {
        step: "Serum",
        name: "Professional-C Serum 15%",
        brand: "Obagi",
        price: "$130",
        affiliateUrl: "https://www.amazon.com/dp/B00F6XZVHS?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("Obagi Professional-C Serum 15%"),
        imageUrl: "/products/obagi-vitamin-c.jpg",
        whyThisProduct:
          "A clinical-strength vitamin C serum that may help brighten the look of skin. Apply it in the morning, then moisturizer and sunscreen.",
      },
      {
        step: "Treatment",
        name: "Retinol 1.0",
        brand: "Obagi",
        price: "$90",
        affiliateUrl: "https://www.amazon.com/dp/B00IBDCYWK?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("Obagi Retinol 1.0"),
        imageUrl: "/products/obagi-retinol.jpg",
        whyThisProduct:
          "A high-strength over-the-counter retinol that may help smooth the look of fine lines and uneven tone over time. Use at night only.",
      },
      {
        step: "Moisturizer",
        name: "Hydrate Luxe Moisture-Rich Cream",
        brand: "Obagi",
        price: "$85",
        affiliateUrl: "https://www.amazon.com/dp/B00GR835AG?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("Obagi Hydrate Luxe Moisture-Rich Cream"),
        imageUrl: "/products/obagi-hydrate.jpg",
        whyThisProduct:
          "Ultra-rich cream with shea butter and mango that helps seal in moisture for dry, mature-feeling skin.",
      },
      {
        step: "SPF",
        name: "Sun Shield Mineral Broad Spectrum SPF 50",
        brand: "Obagi",
        price: "$60",
        affiliateUrl: "https://www.amazon.com/dp/B017T7B08M?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("Obagi Sun Shield Mineral SPF 50"),
        imageUrl: "/products/obagi-spf.jpg",
        whyThisProduct:
          "All-mineral zinc + titanium SPF 50 that Obagi keeps stocked more reliably than the Matte formula. Sheer finish; essential when using retinol.",
      },
    ],
  },
  {
    id: "dry-aging-clean-mid",
    title: "The Nourishing Glow",
    subtitle: "Gentle anti-aging hydration with clean ingredients",
    description:
      "Deep hydration meets gentle anti-aging. This routine uses clean, nourishing formulas to plump fine lines and restore your skin's natural radiance without harsh actives.",
    tags: ["dry", "aging", "clean", "no-preference", "30-75", "75-150"],
    products: [
      {
        step: "Cleanser",
        name: "Soy Makeup Removing Face Wash",
        brand: "Fresh",
        price: "$42",
        affiliateUrl: "https://www.amazon.com/dp/B00AU9EBTC?tag=glowguidelove-20",
        imageUrl: "/products/fresh-soy-cleanser.jpg",
        whyThisProduct:
          "Amino acid-rich cleanser that melts away makeup while conditioning dry skin. Leaves face soft, never tight.",
      },
      {
        step: "Serum",
        name: "Bakuchiol Retinol Alternative Serum",
        brand: "Herbivore",
        price: "$54",
        affiliateUrl: "https://www.amazon.com/dp/B09XN69W4M?tag=glowguidelove-20",
        imageUrl: "/products/herbivore-bakuchiol.jpg",
        whyThisProduct:
          "Plant-based retinol alternative that may help smooth the look of fine lines with less irritation for some people. Often a fit for sensitive or dry skin — patch-test first.",
      },
      {
        step: "Moisturizer",
        name: "Protini Polypeptide Cream",
        brand: "Drunk Elephant",
        price: "$68",
        affiliateUrl: "https://www.amazon.com/dp/B07934S6WK?tag=glowguidelove-20",
        imageUrl: "/products/drunk-elephant-protini.jpg",
        whyThisProduct:
          "Peptide-packed moisturizer that may support the look of firmness. Fragrance-free formula without essential oils.",
      },
      {
        step: "SPF",
        name: "Unseen Sunscreen SPF 50",
        brand: "Supergoop!",
        price: "$38",
        affiliateUrl:
          "https://click.linksynergy.com/deeplink?id=YEI5p3yFVoE&mid=45197&murl=https%3A%2F%2Fsupergoop.com%2Fproducts%2Funseen-sunscreen-spf-50%3Fvariant%3D41610274275426",
        amazonUrl: amazonUrl("B0DPNL864S"),
        dermstoreUrl: dermstoreSearchLink("Supergoop Unseen Sunscreen SPF 50"),
        imageUrl: "/products/supergoop-unseen.jpg",
        whyThisProduct:
          "Invisible, weightless SPF that works perfectly under makeup. Clean formula with no white cast.",
      },
    ],
  },

  // ──────────────────────────── COMBINATION / DULLNESS ────────────────────────────
  {
    id: "combo-dullness-clinical",
    title: "The Radiance Booster",
    subtitle: "Brighten and even out your combination skin",
    description:
      "Your combination skin looks tired and uneven. This routine uses vitamin C, AHAs, and targeted hydration to bring back your glow while balancing oil and dry zones.",
    tags: ["combination", "dullness", "clinical", "no-preference", "30-75", "75-150"],
    products: [
      {
        step: "Cleanser",
        name: "CLEAR Pore Normalizing Cleanser",
        brand: "Paula's Choice",
        price: "$28",
        affiliateUrl:
          "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fclear-pore-normalizing-cleanser%2F600.html",
        amazonUrl: amazonUrl("B06ZYNQZKF"),
        dermstoreUrl: dermstoreSearchLink("Paula's Choice CLEAR Pore Normalizing Cleanser"),
        imageUrl: "/products/paulas-choice-cleanser.jpg",
        whyThisProduct:
          "Gently balances combination skin by removing excess oil in the T-zone without over-drying cheeks.",
      },
      {
        step: "Exfoliant",
        name: "25% AHA + 2% BHA Exfoliant Peel",
        brand: "Paula's Choice",
        price: "$49",
        affiliateUrl:
          "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fskin-perfecting-25pct-aha-and-2pct-bha-exfoliant-peel%2F9560.html",
        amazonUrl: amazonUrl("B089973QWM"),
        dermstoreUrl: dermstoreSearchLink("Paula's Choice 25% AHA 2% BHA Exfoliant Peel"),
        imageUrl: "/products/paulas-choice-aha-peel.jpg",
        whyThisProduct:
          "Rinse-off weekly peel with a high-strength AHA blend plus salicylic acid. Use 1x per week to start; don’t layer with retinol the same night.",
      },
      {
        step: "Serum",
        name: "C15 Super Booster",
        brand: "Paula's Choice",
        price: "$59",
        affiliateUrl:
          "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fc15-brightening-super-booster%2F808.html",
        amazonUrl: amazonUrl("B00EYVSOKY"),
        dermstoreUrl: dermstoreSearchLink("Paula's Choice C15 Super Booster"),
        imageUrl: "/products/paulas-choice-vitamin-c.jpg",
        whyThisProduct:
          "15% vitamin C + vitamin E may help brighten the look of dark spots and support daytime antioxidant care. Lightweight for combo skin.",
      },
      {
        step: "Moisturizer",
        name: "Water Drench Cloud Cream",
        brand: "Peter Thomas Roth",
        price: "$54",
        affiliateUrl: "https://www.amazon.com/dp/B00YP4XGOO?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("Peter Thomas Roth Water Drench Cloud Cream"),
        imageUrl: "/products/ptr-water-drench.jpg",
        whyThisProduct:
          "Hyaluronic acid-infused gel-cream that hydrates without heaviness. Balances combo skin perfectly.",
      },
      {
        step: "SPF",
        name: "UV Clear Broad-Spectrum SPF 46",
        brand: "EltaMD",
        price: "$41",
        affiliateUrl: "https://www.amazon.com/dp/B002MSN3QQ?tag=glowguidelove-20",
        imageUrl: "/products/eltamd-spf.jpg",
        whyThisProduct:
          "Lightweight, oil-free SPF with niacinamide that won't make your T-zone shiny or your cheeks flaky.",
      },
    ],
  },

  // ──────────────────────────── SENSITIVE / REDNESS ────────────────────────────
  {
    id: "sensitive-redness-clean",
    title: "The Calm Restore",
    subtitle: "Soothe, protect, and strengthen reactive skin",
    description:
      "Your skin is easily irritated and prone to redness. This ultra-gentle routine uses calming ingredients like centella, ceramides, and probiotics to strengthen your skin barrier and reduce reactivity.",
    tags: ["sensitive", "redness", "clean", "no-preference", "under-30", "30-75", "75-150"],
    products: [
      {
        step: "Cleanser",
        name: "Purifying Face Cleanser",
        brand: "TULA",
        price: "$30",
        affiliateUrl: "https://www.amazon.com/dp/B01BQQUFQU?tag=glowguidelove-20",
        imageUrl: "/products/tula-cleanser.jpg",
        whyThisProduct:
          "pH-balanced, probiotic cleanser that removes impurities without triggering redness or irritation.",
      },
      {
        step: "Treatment",
        name: "Azelaic Acid Suspension 10%",
        brand: "The Ordinary",
        price: "$8",
        affiliateUrl: "https://www.amazon.com/dp/B06WD5J8KY?tag=glowguidelove-20",
        imageUrl: "/products/ordinary-azelaic.jpg",
        whyThisProduct:
          "May help calm the look of redness and uneven tone. Often better tolerated than stronger acids on sensitive-feeling skin — patch-test first.",
      },
      {
        step: "Moisturizer",
        name: "CLEAR Oil-Free Moisturizer",
        brand: "Paula's Choice",
        price: "$42",
        affiliateUrl:
          "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fclear-oil-free-moisturizer%2F380.html",
        amazonUrl: amazonUrl("B07HZWXGJ7"),
        dermstoreUrl: dermstoreSearchLink("Paula's Choice CLEAR Oil-Free Moisturizer"),
        imageUrl: "/products/paulas-choice-calm.jpg",
        whyThisProduct:
          "Lightweight gel-cream with niacinamide and ceramides that hydrates reactive skin without clogging pores — easier to find in stock than older CALM SKUs.",
      },
      {
        step: "SPF",
        name: "UV Physical Broad-Spectrum SPF 41",
        brand: "EltaMD",
        price: "$48",
        affiliateUrl: "https://www.amazon.com/dp/B00C8FVZZY?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("EltaMD UV Physical SPF 41"),
        imageUrl: "/products/eltamd-physical.jpg",
        whyThisProduct:
          "100% mineral sunscreen (zinc oxide + titanium dioxide). No chemical filters that could trigger sensitivity.",
      },
    ],
  },

  // ──────────────────────────── NORMAL / MAINTENANCE ────────────────────────────
  {
    id: "normal-maintenance-any",
    title: "The Everyday Glow",
    subtitle: "A balanced routine to keep great skin great",
    description:
      "Your skin is in good shape — you just need a solid routine to maintain it and prevent future concerns. This simplified K-beauty-leaning set covers cleanse, essence, moisture, and daily SPF.",
    tags: ["normal", "dullness", "no-preference", "clean", "clinical", "30-75"],
    products: [
      {
        step: "Cleanser",
        name: "Super Aqua Ultra Hyalron Cleansing Foam",
        brand: "MISSHA",
        price: "$12",
        affiliateUrl: misshaLink(
          "https://www.misshaus.com/products/super-aqua-ultra-hyalron-cleansing-foam",
        ),
        amazonUrl: amazonUrl("B081NMZNDB"),
        imageUrl: "/products/missha-super-aqua-cleanser.jpg",
        whyThisProduct:
          "A gentle foaming cleanser with multiple hyaluronic acid compounds. Cleans without leaving skin tight — a solid K-beauty starter cleanser.",
      },
      {
        step: "Essence",
        name: "Time Revolution The First Essence 5X",
        brand: "MISSHA",
        price: "$39",
        affiliateUrl: misshaLink(
          "https://www.misshaus.com/products/time-revolution-the-first-essence-5x",
        ),
        amazonUrl: amazonUrl("B09646RFWJ"),
        imageUrl: "/products/missha-first-essence.jpg",
        whyThisProduct:
          "The classic K-beauty first treatment essence: fermented yeast filtrate, niacinamide, and ceramides for hydration and tone. Apply on damp skin after cleansing.",
      },
      {
        step: "Moisturizer",
        name: "Super Aqua Ultra Hyalron Cream",
        brand: "MISSHA",
        price: "$29",
        affiliateUrl: misshaLink(
          "https://www.misshaus.com/products/super-aqua-ultra-hyalron-cream-1",
        ),
        amazonUrl: amazonUrl("B07W5NBTF9"),
        imageUrl: "/products/missha-super-aqua-cream.jpg",
        whyThisProduct:
          "Hyaluronic acid cream that seals in the essence without feeling heavy. Works for normal and combination skin that wants simple hydration.",
      },
      {
        step: "SPF",
        name: "Glow Weightless Priming Sunscreen SPF50+",
        brand: "MISSHA",
        price: "$30",
        affiliateUrl: misshaLink(
          "https://www.misshaus.com/products/missha-official-glow-weightless-priming-sunscreen-spf50-50ml-otc-blurring-primer-sunscreen-pore-smoothing-lightweight-for-oily-skin",
        ),
        amazonUrl: amazonUrl("B0GZSP8VR3"),
        imageUrl: "/products/missha-glow-weightless-spf.jpg",
        whyThisProduct:
          "Lightweight Korean daily SPF 50+ that doubles as a blurring primer. No white cast; easy under makeup for everyday wear.",
      },
    ],
  },

  // ──────────────────────────── DARK SPOTS / HYPERPIGMENTATION ────────────────────────────
  {
    id: "any-darkspots-clinical",
    title: "The Spot Eraser",
    subtitle: "Fade dark spots and even your skin tone",
    description:
      "Hyperpigmentation and uneven skin tone need targeted brightening actives. This routine combines vitamin C, alpha arbutin, and chemical exfoliation to fade dark spots and prevent new ones.",
    tags: ["dark-spots", "clinical", "no-preference", "30-75", "75-150"],
    products: [
      {
        step: "Cleanser",
        name: "CLEAR Pore Normalizing Cleanser",
        brand: "Paula's Choice",
        price: "$28",
        affiliateUrl:
          "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fclear-pore-normalizing-cleanser%2F600.html",
        amazonUrl: amazonUrl("B06ZYNQZKF"),
        dermstoreUrl: dermstoreSearchLink("Paula's Choice CLEAR Pore Normalizing Cleanser"),
        imageUrl: "/products/paulas-choice-cleanser.jpg",
        whyThisProduct:
          "Clean canvas for your actives. Gentle enough for daily use without interfering with your treatment products.",
      },
      {
        step: "Serum",
        name: "Alpha Arbutin 2% + HA",
        brand: "The Ordinary",
        price: "$11",
        affiliateUrl: "https://www.amazon.com/dp/B06XCZFCFZ?tag=glowguidelove-20",
        imageUrl: "/products/ordinary-arbutin.jpg",
        whyThisProduct:
          "Helps improve the look of dark spots and uneven tone over time when paired with daily sunscreen.",
      },
      {
        step: "Treatment",
        name: "C15 Super Booster",
        brand: "Paula's Choice",
        price: "$59",
        affiliateUrl:
          "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fc15-brightening-super-booster%2F808.html",
        amazonUrl: amazonUrl("B00EYVSOKY"),
        imageUrl: "/products/paulas-choice-vitamin-c.jpg",
        whyThisProduct:
          "15% L-ascorbic acid may help brighten the look of dark spots and support antioxidant care under daily sunscreen.",
      },
      {
        step: "Moisturizer",
        name: "CLEAR Oil-Free Moisturizer",
        brand: "Paula's Choice",
        price: "$42",
        affiliateUrl: cjPaulasChoiceUrl("/clear-oil-free-moisturizer/380.html"),
        amazonUrl: amazonUrl("B07HZWXGJ7"),
        dermstoreUrl: dermstoreSearchLink("Paula's Choice CLEAR Oil-Free Moisturizer"),
        imageUrl: "/products/paulas-choice-calm.jpg",
        whyThisProduct:
          "Lightweight gel-cream with niacinamide and ceramides that hydrates while you run brightening serums — and stays on an active affiliate program.",
      },
      {
        step: "SPF",
        name: "Unseen Sunscreen SPF 50",
        brand: "Supergoop!",
        price: "$38",
        affiliateUrl:
          "https://click.linksynergy.com/deeplink?id=YEI5p3yFVoE&mid=45197&murl=https%3A%2F%2Fsupergoop.com%2Fproducts%2Funseen-sunscreen-spf-50%3Fvariant%3D41610274275426",
        amazonUrl: amazonUrl("B0DPNL864S"),
        dermstoreUrl: dermstoreSearchLink("Supergoop Unseen Sunscreen SPF 50"),
        imageUrl: "/products/supergoop-unseen.jpg",
        whyThisProduct:
          "SPF is non-negotiable for dark spots — UV keeps pigment looking darker. Unseen is a clear daily finish many oily and combination faces will actually reapply.",
      },
    ],
  },

  // ──────────────────────────── BUDGET-FRIENDLY UNIVERSAL ────────────────────────────
  {
    id: "any-any-budget",
    title: "The Smart Start",
    subtitle: "Maximum results on a minimal budget",
    description:
      "Great skincare doesn't have to be expensive. This routine mixes The Ordinary treatments with a widely available drugstore SPF — about $50 total MSRP (sales vary).",
    tags: ["under-30", "minimal", "basic"],
    products: [
      {
        step: "Cleanser",
        name: "Squalane Cleanser",
        brand: "The Ordinary",
        price: "$10",
        affiliateUrl: "https://www.amazon.com/dp/B07PSKR85S?tag=glowguidelove-20",
        imageUrl: "/products/ordinary-squalane-cleanser.jpg",
        whyThisProduct:
          "Gentle, non-stripping cleanser that dissolves makeup and impurities. Works for every skin type.",
      },
      {
        step: "Serum",
        name: "Niacinamide 10% + Zinc 1%",
        brand: "The Ordinary",
        price: "$6",
        affiliateUrl: "https://www.amazon.com/dp/B01MDTVZTZ?tag=glowguidelove-20",
        imageUrl: "/products/ordinary-niacinamide.jpg",
        whyThisProduct:
          "A versatile budget serum that may help with the look of pores and oil while supporting a more even-looking complexion.",
      },
      {
        step: "Moisturizer",
        name: "Natural Moisturizing Factors + HA",
        brand: "The Ordinary",
        price: "$10",
        affiliateUrl: "https://www.amazon.com/dp/B07N74F8NP?tag=glowguidelove-20",
        imageUrl: "/products/ordinary-nmf.jpg",
        whyThisProduct:
          "Mimics skin’s natural moisturizing factors for simple, no-frills hydration at a budget-friendly price.",
      },
      {
        step: "SPF",
        name: "Ultra Gentle Daily Facial Moisturizer SPF 30",
        brand: "Neutrogena",
        price: "$22",
        affiliateUrl: "https://www.amazon.com/dp/B0GHD8QSJM?tag=glowguidelove-20",
        imageUrl: "/products/neutrogena-ultra-gentle-spf.jpg",
        whyThisProduct:
          "Broad-spectrum SPF 30, fragrance-free, non-comedogenic, and formulated for sensitive and acne-prone skin — usually easy to buy on Amazon (listing is the 3.4 fl oz twin pack). Reapply every 2 hours in direct sun.",
      },
    ],
  },

  // ──────────────────────────── PREMIUM LUXURY ────────────────────────────
  {
    id: "any-aging-premium-luxury",
    title: "The Luxury Reset",
    subtitle: "High-performance anti-aging for transformative results",
    description:
      "You want the best of the best. This routine combines high-performance formulations with luxurious textures for visible anti-aging results.",
    tags: ["aging", "150-plus", "75-150", "clinical"],
    products: [
      {
        step: "Cleanser",
        name: "Gentle Cleanser",
        brand: "Obagi",
        price: "$55",
        affiliateUrl: "https://www.amazon.com/dp/B00F6XZNLM?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("Obagi Gentle Cleanser"),
        imageUrl: "/products/obagi-cleanser.jpg",
        whyThisProduct:
          "Professional-strength cleansing that prepares your skin to absorb high-performance actives without irritation.",
      },
      {
        step: "Serum",
        name: "Professional-C Serum 20%",
        brand: "Obagi",
        price: "$155",
        affiliateUrl: "https://www.amazon.com/dp/B00F6XZZMY?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("Obagi Professional-C Serum 20%"),
        imageUrl: "/products/obagi-vitamin-c-20.jpg",
        whyThisProduct:
          "A high-strength vitamin C serum that may help brighten and even the look of skin tone over time.",
      },
      {
        step: "Treatment",
        name: "Retinol 1.0",
        brand: "Obagi",
        price: "$90",
        affiliateUrl: "https://www.amazon.com/dp/B00IBDCYWK?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("Obagi Retinol 1.0"),
        imageUrl: "/products/obagi-retinol.jpg",
        whyThisProduct:
          "A high-strength over-the-counter retinol that may help improve the look of fine lines with consistent night use and daily SPF.",
      },
      {
        step: "Eye Cream",
        name: "Elastiderm Eye Cream",
        brand: "Obagi",
        price: "$130",
        affiliateUrl: "https://www.amazon.com/dp/B00303GLXY?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("Obagi Elastiderm Eye Cream"),
        imageUrl: "/products/obagi-eye.jpg",
        whyThisProduct:
          "Formulated with a bi-mineral complex many people use around the eyes for the look of crow’s feet and under-eye crepiness. Results vary; patch-test first.",
      },
      {
        step: "Moisturizer",
        name: "Hydrate Luxe Moisture-Rich Cream",
        brand: "Obagi",
        price: "$85",
        affiliateUrl: "https://www.amazon.com/dp/B00GR835AG?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("Obagi Hydrate Luxe Moisture-Rich Cream"),
        imageUrl: "/products/obagi-hydrate.jpg",
        whyThisProduct:
          "A rich cream that helps seal in treatment products and support lasting moisture for dry, mature-feeling skin.",
      },
      {
        step: "SPF",
        name: "Sun Shield Mineral Broad Spectrum SPF 50",
        brand: "Obagi",
        price: "$60",
        affiliateUrl: "https://www.amazon.com/dp/B017T7B08M?tag=glowguidelove-20",
        dermstoreUrl: dermstoreSearchLink("Obagi Sun Shield Mineral SPF 50"),
        imageUrl: "/products/obagi-spf.jpg",
        whyThisProduct:
          "Critical protection when using retinol and vitamin C. Mineral formula is easier to source than Matte SPF 50 when listings go dark.",
      },
    ],
  },
];
