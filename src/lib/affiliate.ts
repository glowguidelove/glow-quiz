/**
 * Centralized affiliate link management for GlowGuide
 * Amazon Associates US tag: glowguidelove-20
 * Amazon Associates CA tag: glowguidelo0a-20
 * Awin publisher ID: 2849591
 */

const AMAZON_TAG = "glowguidelove-20";
const AMAZON_CA_TAG = "glowguidelo0a-20";
const AWIN_PUBLISHER_ID = "2849591";

// CJ affiliate ID for Paula's Choice
const CJ_PUBLISHER_ID = "101724771";
const CJ_SUBID = "glowguide";

// Rakuten affiliate ID for Supergoop
const RAKUTEN_PUBLISHER_ID = "YEI5p3yFVoE";

/**
 * Formats an Amazon.com product URL with the US affiliate tag
 * @param asin - Amazon Standard Identification Number (10 characters)
 * @returns Full Amazon affiliate URL
 */
export function amazonUrl(asin: string): string {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}

/**
 * Formats an Amazon.ca product URL with the CA affiliate tag
 * @param asin - Amazon Standard Identification Number (10 characters)
 * @returns Full Amazon.ca affiliate URL
 */
export function amazonCaUrl(asin: string): string {
  return `https://www.amazon.ca/dp/${asin}?tag=${AMAZON_CA_TAG}`;
}

/** Pull a 10-character ASIN from an Amazon product URL when present. */
export function extractAmazonAsin(url: string): string | null {
  const match = url.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
  return match ? match[1].toUpperCase() : null;
}

/**
 * US Amazon ASINs that do not have a reliable Amazon.ca buy box.
 * Map each to a working Canadian shopping option (same ASIN on .ca when
 * verified, otherwise CJ / Awin / brand site).
 *
 * Verified Dec 2026:
 * - B09NM9TFF2 CeraVe Resurfacing Retinol — sells on Amazon.ca (same ASIN)
 * - B07HZWXGJ7 Paula's Choice CLEAR Oil-Free Moisturizer — .ca 404 → CJ
 * - B0GZSP8VR3 MISSHA Glow Weightless Priming SPF — .ca 404 → Awin MISSHA
 * - B07W5NBTF9 MISSHA Super Aqua Ultra Hyalron Cream — .ca page exists but
 *   currently unavailable → Awin MISSHA
 * - B086RGJT4F TULA Protect + Glow SPF 30 — .ca 404 → brand site
 */
const AMAZON_CA_OPTIONS: Record<string, { label: string; url: string }> = {
  B09NM9TFF2: {
    label: "Amazon.ca",
    url: `https://www.amazon.ca/dp/B09NM9TFF2?tag=${AMAZON_CA_TAG}`,
  },
  B07HZWXGJ7: {
    label: "Paula's Choice",
    url: `https://www.anrdoezrs.net/click-${CJ_PUBLISHER_ID}-15259361?sid=${CJ_SUBID}&url=${encodeURIComponent("https://www.paulaschoice.com/clear-oil-free-moisturizer/380.html")}`,
  },
  B0GZSP8VR3: {
    label: "MISSHA",
    url: `https://www.awin1.com/cread.php?awinmid=94039&awinaffid=${AWIN_PUBLISHER_ID}&ued=${encodeURIComponent("https://www.misshaus.com/products/missha-official-glow-weightless-priming-sunscreen-spf50-50ml-otc-blurring-primer-sunscreen-pore-smoothing-lightweight-for-oily-skin")}`,
  },
  B07W5NBTF9: {
    label: "MISSHA",
    url: `https://www.awin1.com/cread.php?awinmid=94039&awinaffid=${AWIN_PUBLISHER_ID}&ued=${encodeURIComponent("https://www.misshaus.com/products/super-aqua-ultra-hyalron-cream-1")}`,
  },
  B086RGJT4F: {
    label: "TULA",
    url: "https://tula.com/products/protect-and-glow",
  },
};

/**
 * Canada shopping option for a US Amazon ASIN that was audited as missing a
 * usable Amazon.ca listing (or that has a confirmed .ca PDP under the same ID).
 * Returns null when the ASIN is not in the curated map.
 */
export function canadaOptionForAsin(
  asin: string,
): { label: string; url: string } | null {
  return AMAZON_CA_OPTIONS[asin.toUpperCase()] ?? null;
}

/**
 * If `url` is an amazon.com PDP for a curated ASIN, return the Canada option.
 * Used by product cards / shop boxes so Canadian visitors are not stuck on a
 * dead .ca ASIN or a US-only secondary link.
 */
export function canadaOptionForAmazonUrl(
  url: string,
): { label: string; url: string } | null {
  if (!url.includes("amazon.com")) return null;
  const asin = extractAmazonAsin(url);
  if (!asin) return null;
  return canadaOptionForAsin(asin);
}

/**
 * Formats an Awin affiliate URL for Glow Recipe
 * @param productPath - The path to the product on glowrecipe.com
 * @returns Full Awin affiliate deep link
 */
export function awinGlowRecipeUrl(productPath: string): string {
  const merchantId = "64616"; // Glow Recipe on Awin
  const encodedUrl = encodeURIComponent(`https://www.glowrecipe.com${productPath}`);
  return `https://www.awin1.com/cread.php?awinmid=${merchantId}&awinaffid=${AWIN_PUBLISHER_ID}&ued=${encodedUrl}`;
}

/**
 * Formats an Awin affiliate URL for MISSHA US
 * @param url - Full misshaus.com URL (product, collection, or homepage)
 * @returns Full Awin affiliate deep link
 */
export function misshaLink(url: string): string {
  const merchantId = "94039"; // MISSHA US on Awin
  const encodedUrl = encodeURIComponent(url);
  return `https://www.awin1.com/cread.php?awinmid=${merchantId}&awinaffid=${AWIN_PUBLISHER_ID}&ued=${encodedUrl}`;
}

/**
 * Formats an Awin affiliate URL for Solvi (AI skin-analysis iOS app).
 * Commission is US iOS–oriented — gate the CTA to iPhone clients in the UI.
 * @param destinationUrl - Full solvi.club URL (defaults to the start page)
 * @returns Full Awin affiliate deep link
 */
export function awinSolviUrl(
  destinationUrl: string = "https://solvi.club/start",
): string {
  const merchantId = "128849"; // Solvi on Awin
  const encodedUrl = encodeURIComponent(destinationUrl);
  return `https://www.awin1.com/cread.php?awinmid=${merchantId}&awinaffid=${AWIN_PUBLISHER_ID}&ued=${encodedUrl}`;
}

/**
 * Formats a CJ affiliate URL for Paula's Choice
 * @param productPath - The path to the product on paulaschoice.com
 * @returns Full CJ affiliate deep link
 */
export function cjPaulasChoiceUrl(productPath: string): string {
  const encodedUrl = encodeURIComponent(`https://www.paulaschoice.com${productPath}`);
  return `https://www.anrdoezrs.net/click-${CJ_PUBLISHER_ID}-15259361?sid=${CJ_SUBID}&url=${encodedUrl}`;
}

/**
 * Formats a Rakuten affiliate URL for Supergoop
 * @param productPath - The path to the product on supergoop.com
 * @returns Full Rakuten affiliate deep link
 */
export function rakutenSupergoopUrl(productPath: string): string {
  const merchantId = "45197";
  const encodedUrl = encodeURIComponent(`https://supergoop.com${productPath}`);
  return `https://click.linksynergy.com/deeplink?id=${RAKUTEN_PUBLISHER_ID}&mid=${merchantId}&murl=${encodedUrl}`;
}

/**
 * Formats a Rakuten affiliate URL for Dermstore
 * @param url - Full dermstore.com product or brand page URL
 * @returns Full Rakuten affiliate deep link
 */
export function dermstoreLink(url: string): string {
  const merchantId = "53945";
  const encodedUrl = encodeURIComponent(url);
  return `https://click.linksynergy.com/deeplink?id=${RAKUTEN_PUBLISHER_ID}&mid=${merchantId}&murl=${encodedUrl}`;
}

/**
 * Formats a Rakuten affiliate URL for Dermstore search
 * @param query - Search query (apostrophes and special chars are properly encoded)
 * @returns Full Rakuten affiliate deep link to Dermstore search results
 */
export function dermstoreSearchLink(query: string): string {
  const searchUrl = `https://www.dermstore.com/search?q=${encodeURIComponent(query)}`;
  return dermstoreLink(searchUrl);
}

/**
 * Returns the proper rel attribute for affiliate links
 * Per FTC and Amazon Associates requirements
 */
export const AFFILIATE_REL = "sponsored nofollow noopener";

/**
 * Brands that need affiliate program approval or setup
 * (These currently link through Amazon or need network approval)
 */
export const BRANDS_NEEDING_APPROVAL = [
  {
    brand: "TULA",
    currentApproach: "Amazon Associates",
    recommendedAction: "Apply for TULA's direct affiliate program or verify Awin/Impact availability"
  },
  {
    brand: "EltaMD",
    currentApproach: "Amazon Associates",
    recommendedAction: "Apply for EltaMD's direct affiliate program or verify available networks"
  },
  {
    brand: "The Ordinary",
    currentApproach: "Amazon Associates",
    recommendedAction: "Currently optimal (The Ordinary/DECIEM products widely available on Amazon)"
  },
  {
    brand: "Obagi",
    currentApproach: "Amazon Associates",
    recommendedAction: "Verify Obagi direct affiliate program availability"
  },
  {
    brand: "Fresh",
    currentApproach: "Amazon Associates",
    recommendedAction: "Apply for Sephora/Fresh affiliate programs via available networks"
  },
  {
    brand: "Herbivore",
    currentApproach: "Amazon Associates",
    recommendedAction: "Apply for Herbivore's direct affiliate program or verify Sephora affiliate"
  },
  {
    brand: "Drunk Elephant",
    currentApproach: "Amazon Associates",
    recommendedAction: "Apply for Sephora or Drunk Elephant direct affiliate programs"
  },
  {
    brand: "Peter Thomas Roth",
    currentApproach: "Amazon Associates",
    recommendedAction: "Verify PTR direct affiliate program or Sephora affiliate availability"
  },
  {
    brand: "IMAGE Skincare",
    currentApproach: "Amazon Associates",
    recommendedAction: "Apply for IMAGE Skincare direct affiliate program"
  },
  {
    brand: "Neutrogena",
    currentApproach: "Amazon Associates",
    recommendedAction: "Currently optimal (widely available via Amazon Associates)"
  }
] as const;
