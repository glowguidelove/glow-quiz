import type { GuideShopProduct } from "@/data/guides";
import {
  amazonUrl,
  awinGlowRecipeUrl,
  cjPaulasChoiceUrl,
  rakutenSupergoopUrl,
} from "@/lib/affiliate";

const TO_NIACINAMIDE = amazonUrl("B01MDTVZTZ");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_AZELAIC = amazonUrl("B06WD5J8KY");
const TO_NMF = amazonUrl("B07N74F8NP");
const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_FOAMING = amazonUrl("B00NQ3463K");
const CERAVE_PM = amazonUrl("B00365DABC");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const HYDRO_BOOST = amazonUrl("B00NR1YQHM");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const ELTAMD = amazonUrl("B002MSN3QQ");
const ELTAMD_PHYSICAL = amazonUrl("B00C8FVZZY");
const FRESH_SOY = amazonUrl("B00AU9EBTC");
const PROTINI = amazonUrl("B07934S6WK");
const UNSEEN = rakutenSupergoopUrl(
  "/products/unseen-sunscreen-spf-50?variant=41610274275426",
);
const GLOWSCREEN = rakutenSupergoopUrl("/products/glowscreen-spf-40");
const MATTE_SCREEN = rakutenSupergoopUrl(
  "/products/smooth-and-poreless-mattescreen",
);
const PROTECTINT = rakutenSupergoopUrl(
  "/products/protectint-skin-tint-spf-50",
);
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);
const PC_CLEAR_MOIST = cjPaulasChoiceUrl("/clear-oil-free-moisturizer/380.html");
const PC_C15 = cjPaulasChoiceUrl("/c15-brightening-super-booster/808.html");
const DEW = awinGlowRecipeUrl("/products/watermelon-glow-niacinamide-dew-drops");
const PINK = awinGlowRecipeUrl(
  "/products/watermelon-glow-pink-juice-oil-free-refillable-moisturizer",
);
const CERAVE_VIT_C = amazonUrl("B07PNCCLD2");
const ORDINARY_RETINOL = amazonUrl("B077DWJ4H5");
const LRP_ANTHELIOS = amazonUrl("B0CM4JVK6H");

function p(
  category: string,
  brand: string,
  name: string,
  reason: string,
  affiliateUrl: string,
): GuideShopProduct {
  return { category, brand, name, reason, affiliateUrl };
}

/**
 * Shop-this-routine boxes for high-traffic guides.
 * Products are ones each guide already discusses; URLs use existing helpers only.
 */
export const shopBoxesBySlug: Record<string, GuideShopProduct[]> = {
  "acne-skincare-routine": [
    p("SPF", "Supergoop!", "Unseen Sunscreen SPF 50", "Clear primer-feel SPF for oily acne days.", UNSEEN),
    p("Cleanser", "CeraVe", "Foaming Facial Cleanser", "Oil-aware daily wash.", CERAVE_FOAMING),
    p("Treatment", "Paula's Choice", "2% BHA Liquid Exfoliant", "Leave-on for clogged pores.", PC_BHA),
    p("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Oil-look support.", TO_NIACINAMIDE),
    p("Moisturizer", "Paula's Choice", "CLEAR Oil-Free Moisturizer", "Light moisture after treatments.", PC_CLEAR_MOIST),
  ],
  "dry-skin-routine": [
    p("Cleanser", "CeraVe", "Hydrating Facial Cleanser", "Non-stripping milky wash.", CERAVE_HYDRATING),
    p("Serum", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Damp-skin hydration.", TO_HA),
    p("Moisturizer", "CeraVe", "Moisturizing Cream", "Ceramide seal for dry cheeks.", CERAVE_CREAM),
    p("Alt cream", "Drunk Elephant", "Protini Polypeptide Cream", "Richer peptide cream option.", PROTINI),
    p("SPF", "CeraVe", "Hydrating Mineral SPF 30", "Mineral SPF dry skin finishes.", CERAVE_MINERAL),
  ],
  "oily-skin-routine": [
    p("Cleanser", "CeraVe", "Foaming Facial Cleanser", "Controls oil without a harsh squeak.", CERAVE_FOAMING),
    p("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Shine and pore look.", TO_NIACINAMIDE),
    p("Treatment", "Paula's Choice", "2% BHA Liquid Exfoliant", "Leave-on for congestion.", PC_BHA),
    p("Moisturizer", "Neutrogena", "Hydro Boost Water Gel", "Gel moisture oily faces keep.", HYDRO_BOOST),
    p("SPF", "Supergoop!", "Unseen Sunscreen SPF 50", "Clear SPF for makeup days.", UNSEEN),
  ],
  "sensitive-skin-routine": [
    p("Cleanser", "Vanicream", "Gentle Facial Cleanser", "Fragrance-free wash.", VANICREAM),
    p("Treatment", "The Ordinary", "Azelaic Acid 10%", "Calm-leaning leave-on — start slow.", TO_AZELAIC),
    p("Moisturizer", "La Roche-Posay", "Toleriane Double Repair", "Ceramide lotion for reactive skin.", LRP_TOLERIANE),
    p("SPF", "EltaMD", "UV Physical SPF 41", "Mineral-forward facial SPF.", ELTAMD_PHYSICAL),
  ],
  "combination-skin-routine": [
    p("SPF", "Supergoop!", "Unseen Sunscreen SPF 50", "One invisible finish across mixed zones.", UNSEEN),
    p("Cleanser", "CeraVe", "Hydrating Facial Cleanser", "Gentle enough for dry cheeks.", CERAVE_HYDRATING),
    p("Serum", "Glow Recipe", "Niacinamide Dew Drops", "Dewy finish for mixed zones.", DEW),
    p("Moisturizer", "Glow Recipe", "Pink Juice Moisturizer", "Oil-free gel cream to zone by amount.", PINK),
    p("Optional BHA", "Paula's Choice", "2% BHA Liquid Exfoliant", "T-zone nights only.", PC_BHA),
  ],
  "anti-aging-skincare-routine": [
    p("Cleanser", "Fresh", "Soy Face Wash", "Soft cleanse before night actives.", FRESH_SOY),
    p("Serum", "Paula's Choice", "C15 Super Booster", "Morning vitamin C step.", PC_C15),
    p("Treatment", "The Ordinary", "Retinol 0.2% in Squalane", "Beginner-friendly retinoid strength.", ORDINARY_RETINOL),
    p("Moisturizer", "Drunk Elephant", "Protini Polypeptide Cream", "Peptide cream after retinoid nights.", PROTINI),
    p("SPF", "Supergoop!", "Unseen Sunscreen SPF 50", "Daily SPF — non-negotiable with retinoids.", UNSEEN),
  ],
  "drugstore-skincare-routine": [
    p("Cleanser", "CeraVe", "Hydrating Facial Cleanser", "Drugstore staple wash.", CERAVE_HYDRATING),
    p("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Budget treatment serum.", TO_NIACINAMIDE),
    p("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Light ceramide lotion.", CERAVE_PM),
    p("SPF", "CeraVe", "Hydrating Mineral SPF 30", "Accessible mineral SPF.", CERAVE_MINERAL),
    p("Optional C", "CeraVe", "Skin Brightening Vitamin C Serum", "Drugstore vitamin C direction.", CERAVE_VIT_C),
  ],
  "retinol-routine-for-beginners": [
    p("Cleanser", "CeraVe", "Hydrating Facial Cleanser", "Boring wash on retinol nights.", CERAVE_HYDRATING),
    p("Treatment", "The Ordinary", "Retinol 0.2% in Squalane", "Low-strength start.", ORDINARY_RETINOL),
    p("Moisturizer", "CeraVe", "Moisturizing Cream", "Buffer and seal after retinol.", CERAVE_CREAM),
    p("SPF", "EltaMD", "UV Clear SPF 46", "Morning SPF while using retinoids.", ELTAMD),
  ],
  "best-bha-exfoliant-for-beginners": [
    p("Exfoliant", "Paula's Choice", "2% BHA Liquid Exfoliant", "The leave-on most beginners mean.", PC_BHA),
    p("Cleanser", "CeraVe", "Foaming Facial Cleanser", "Cleanse before BHA nights.", CERAVE_FOAMING),
    p("Moisturizer", "Paula's Choice", "CLEAR Oil-Free Moisturizer", "Moisture after acids.", PC_CLEAR_MOIST),
    p("SPF", "EltaMD", "UV Clear SPF 46", "Acids increase sun care needs.", ELTAMD),
  ],
  "best-vitamin-c-serum-for-beginners": [
    p("Serum", "CeraVe", "Skin Brightening Vitamin C Serum", "Gentler drugstore vitamin C start.", CERAVE_VIT_C),
    p("Alt serum", "Paula's Choice", "C15 Super Booster", "Stronger C when tolerated.", PC_C15),
    p("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Seal after morning C.", CERAVE_PM),
    p("SPF", "EltaMD", "UV Clear SPF 46", "Vitamin C mornings still need SPF.", ELTAMD),
  ],
  "best-skincare-gifts-under-25": [
    p("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Small, useful, hard to mess up.", TO_NIACINAMIDE),
    p("Cream", "The Ordinary", "Natural Moisturizing Factors + HA", "No-drama daily cream.", TO_NMF),
    p("Cleanser", "CeraVe", "Hydrating Facial Cleanser", "Safe surprise wash.", CERAVE_HYDRATING),
    p("Moisturizer", "Neutrogena", "Hydro Boost Water Gel", "Gel cream gift energy.", HYDRO_BOOST),
  ],
  "best-skincare-gifts-under-50": [
    p("Exfoliant", "Paula's Choice", "2% BHA Liquid Exfoliant", "Cult leave-on in the under-$50 band.", PC_BHA),
    p("SPF", "Supergoop!", "Unseen Sunscreen SPF 50", "SPF people hesitate to buy themselves.", UNSEEN),
    p("Serum", "Glow Recipe", "Niacinamide Dew Drops", "Dewy gift texture.", DEW),
    p("Moisturizer", "Paula's Choice", "CLEAR Oil-Free Moisturizer", "Oil-free moisture gift.", PC_CLEAR_MOIST),
    p("SPF alt", "EltaMD", "UV Clear SPF 46", "Derm-adjacent facial SPF.", ELTAMD),
  ],
  "skincare-gifts-for-acne-prone-skin": [
    p("Exfoliant", "Paula's Choice", "2% BHA Liquid Exfoliant", "Acne-aware leave-on gift.", PC_BHA),
    p("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Stocking-budget oil control.", TO_NIACINAMIDE),
    p("Moisturizer", "Paula's Choice", "CLEAR Oil-Free Moisturizer", "Moisture without heavy cream.", PC_CLEAR_MOIST),
    p("SPF", "EltaMD", "UV Clear SPF 46", "Oil-aware daytime SPF.", ELTAMD),
  ],
  "valentines-day-skincare-gifts-for-her": [
    p("Cleanser", "Fresh", "Soy Makeup Removing Face Wash", "Soft makeup melt-away treat.", FRESH_SOY),
    p("Serum", "Glow Recipe", "Niacinamide Dew Drops", "Dewy Valentine gift texture.", DEW),
    p("Moisturizer", "Drunk Elephant", "Protini Polypeptide Cream", "Peptide cream jar energy.", PROTINI),
    p("SPF", "Supergoop!", "Unseen Sunscreen SPF 50", "Clear SPF she might not buy herself.", UNSEEN),
  ],
  "valentines-day-skincare-gifts-for-him": [
    p("Cleanser", "CeraVe", "Foaming Facial Cleanser", "No-story wash for short routines.", CERAVE_FOAMING),
    p("Moisturizer", "CeraVe", "PM Facial Moisturizing Lotion", "Light cream so he does not skip moisture.", CERAVE_PM),
    p("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "One serum for oil and pores.", TO_NIACINAMIDE),
    p("SPF", "EltaMD", "UV Clear SPF 46", "Facial SPF that does not feel like beach lotion.", ELTAMD),
  ],
  "couples-skincare-gift-ideas": [
    p("Shared cleanser", "CeraVe", "Hydrating Facial Cleanser", "Gentle enough for mixed bathrooms.", CERAVE_HYDRATING),
    p("Shared cream", "CeraVe", "Moisturizing Cream", "Tub both of you can finish.", CERAVE_CREAM),
    p("Shared SPF", "EltaMD", "UV Clear SPF 46", "One facial SPF for the counter.", ELTAMD),
    p("Calm option", "La Roche-Posay", "Toleriane Double Repair", "Barrier lotion when one of you is reactive.", LRP_TOLERIANE),
  ],
  "valentines-skincare-gifts-under-30": [
    p("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Usually well under $30.", TO_NIACINAMIDE),
    p("Hydration", "The Ordinary", "Hyaluronic Acid 2% + B5 (with Ceramides)", "Damp-skin hydrator gift.", TO_HA),
    p("Cream", "The Ordinary", "Natural Moisturizing Factors + HA", "No-drama daily cream.", TO_NMF),
    p("Cleanser", "CeraVe", "Hydrating Facial Cleanser", "Safe surprise wash.", CERAVE_HYDRATING),
    p("Gel cream", "Neutrogena", "Hydro Boost Water Gel", "Gel moisturizer gift energy.", HYDRO_BOOST),
  ],
  "skin-barrier-repair-routine": [
    p("Cleanser", "Vanicream", "Gentle Facial Cleanser", "Stop the strip while repairing.", VANICREAM),
    p("Moisturizer", "CeraVe", "Moisturizing Cream", "Ceramide cream for rebuild weeks.", CERAVE_CREAM),
    p("Alt lotion", "La Roche-Posay", "Toleriane Double Repair", "Quieter clinical lotion.", LRP_TOLERIANE),
    p("SPF", "CeraVe", "Hydrating Mineral SPF 30", "Gentler SPF while reactive.", CERAVE_MINERAL),
  ],
  "best-sunscreen-for-oily-skin": [
    p("SPF", "Supergoop!", "Unseen Sunscreen SPF 50", "Clear primer-feel SPF.", UNSEEN),
    p("SPF alt", "EltaMD", "UV Clear SPF 46", "Oil-aware fluid SPF.", ELTAMD),
    p("SPF lotion", "La Roche-Posay", "Anthelios UV Hydra SPF 50", "Drugstore facial lotion SPF.", LRP_ANTHELIOS),
    p("Moisturizer", "Neutrogena", "Hydro Boost Water Gel", "Light cream under SPF.", HYDRO_BOOST),
  ],
  "best-sunscreen-for-acne-prone-skin": [
    p("SPF", "Supergoop!", "Unseen Sunscreen SPF 50", "Clear gel SPF oily breakout-prone faces rebuy.", UNSEEN),
    p("SPF alt", "EltaMD", "UV Clear SPF 46", "Oil-aware facial SPF many acne routines already use.", ELTAMD),
    p("SPF lotion", "La Roche-Posay", "Anthelios UV Hydra SPF 50", "Drugstore lotion slip.", LRP_ANTHELIOS),
    p("Moisturizer", "Paula's Choice", "CLEAR Oil-Free Moisturizer", "Oil-free seal under SPF.", PC_CLEAR_MOIST),
  ],
  "sunscreen-for-acne-prone-skin": [
    p("SPF", "Supergoop!", "Unseen Sunscreen SPF 50", "Wearable clear SPF so treatment mornings still get coverage.", UNSEEN),
    p("SPF alt", "EltaMD", "UV Clear SPF 46", "Familiar oil-free facial SPF backup.", ELTAMD),
    p("SPF lotion", "La Roche-Posay", "Anthelios UV Hydra SPF 50", "Drugstore face lotion SPF.", LRP_ANTHELIOS),
    p("Moisturizer", "Paula's Choice", "CLEAR Oil-Free Moisturizer", "Light moisture before SPF.", PC_CLEAR_MOIST),
  ],
  "best-sunscreen-for-dry-skin": [
    p("SPF", "Supergoop!", "Glowscreen SPF 40", "Dewy hydrating primer-SPF dry cheeks actually wear.", GLOWSCREEN),
    p("SPF mineral", "CeraVe", "Hydrating Mineral SPF 30", "Drugstore mineral with ceramides.", CERAVE_MINERAL),
    p("SPF alt", "EltaMD", "UV Clear SPF 46", "Lighter fluid over a cream seal.", ELTAMD),
    p("Moisturizer", "CeraVe", "Moisturizing Cream", "Cream under SPF so dry skin does not look dusty.", CERAVE_CREAM),
  ],
  "best-sunscreen-for-dark-spots": [
    p("SPF", "Supergoop!", "Unseen Sunscreen SPF 50", "Invisible daily SPF so pigment routines stay consistent.", UNSEEN),
    p("SPF lotion", "La Roche-Posay", "Anthelios UV Hydra SPF 50", "Drugstore lotion when you want slip without prestige pricing.", LRP_ANTHELIOS),
    p("SPF alt", "EltaMD", "UV Clear SPF 46", "Oil-aware facial SPF many tone routines already use.", ELTAMD),
    p("Serum", "The Ordinary", "Niacinamide 10% + Zinc 1%", "Budget support next to daily SPF.", TO_NIACINAMIDE),
  ],
  "best-tinted-sunscreen": [
    p("SPF", "Supergoop!", "Protec(tint) Daily Skin Tint SPF 50", "Sheer tinted SPF with shade range — no chalky cast.", PROTECTINT),
    p("SPF glow", "Supergoop!", "Glowscreen SPF 40", "Tinted glow-primer SPF for dewy days.", GLOWSCREEN),
    p("SPF mineral", "EltaMD", "UV Physical SPF 41", "100% mineral tinted option for reactive skin.", ELTAMD_PHYSICAL),
    p("SPF clear", "Supergoop!", "Unseen Sunscreen SPF 50", "Clear gel if you add your own sheer tint later.", UNSEEN),
  ],
  "best-mineral-sunscreen-for-sensitive-skin": [
    p("SPF", "Supergoop!", "Mineral Mattescreen SPF 40", "Mineral matte primer-SPF when chemical filters sting.", MATTE_SCREEN),
    p("SPF alt", "EltaMD", "UV Physical SPF 41", "100% mineral tinted derm-favorite backup.", ELTAMD_PHYSICAL),
    p("SPF drugstore", "CeraVe", "Hydrating Mineral SPF 30", "Accessible mineral with ceramides.", CERAVE_MINERAL),
    p("Moisturizer", "La Roche-Posay", "Toleriane Double Repair", "Quiet lotion under mineral SPF.", LRP_TOLERIANE),
  ],
};

/** Resolve shop-box products: curated map first, then optional guide quickPicks. */
export function getShopBoxProducts(
  slug: string,
  quickPicks?: GuideShopProduct[],
): GuideShopProduct[] | null {
  const fromMap = shopBoxesBySlug[slug];
  if (fromMap?.length) return fromMap;
  if (quickPicks?.length) return quickPicks;
  return null;
}

/** Slugs that intentionally ship a shop box (for reporting / tests). */
export const SHOP_BOX_GUIDE_SLUGS = Object.keys(shopBoxesBySlug);
