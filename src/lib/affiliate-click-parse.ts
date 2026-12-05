import { extractAmazonAsin } from "@/lib/affiliate";

export type AmazonStore = "amazon.com" | "amazon.ca";

export function amazonStoreFromUrl(url: string): AmazonStore | undefined {
  try {
    const host = new URL(url).hostname.toLowerCase();
    if (
      host === "amazon.ca" ||
      host === "www.amazon.ca" ||
      host.endsWith(".amazon.ca")
    ) {
      return "amazon.ca";
    }
    if (
      host === "amazon.com" ||
      host === "www.amazon.com" ||
      host.endsWith(".amazon.com")
    ) {
      return "amazon.com";
    }
  } catch {
    /* fall through */
  }
  if (/amazon\.ca/i.test(url)) return "amazon.ca";
  if (/amazon\.com/i.test(url)) return "amazon.com";
  return undefined;
}

/** Detect affiliate network from outbound URL when known. */
export function affiliateNetworkFromUrl(url: string): string | undefined {
  const lower = url.toLowerCase();
  if (lower.includes("amazon.com") || lower.includes("amazon.ca")) {
    return "amazon";
  }
  if (lower.includes("awin1.com") || lower.includes("awinmid=")) {
    return "awin";
  }
  if (
    lower.includes("anrdoezrs.net") ||
    lower.includes("dpbolvw.net") ||
    lower.includes("jdoqocy.com") ||
    lower.includes("tkqlhce.com")
  ) {
    return "cj";
  }
  // Dermstore Rakuten deep links use mid=53945 (check before generic Rakuten)
  if (lower.includes("dermstore.com") || lower.includes("mid=53945")) {
    return "dermstore";
  }
  if (lower.includes("linksynergy.com") || lower.includes("mid=45197")) {
    return "rakuten";
  }
  if (lower.includes("solvi.club")) {
    return "awin";
  }
  return undefined;
}

/**
 * True when the URL is an outbound affiliate / shop partner link we care about.
 * Prefer pairing with `rel` containing `sponsored` on the anchor.
 */
export function isAffiliateUrl(url: string): boolean {
  if (!url || url.startsWith("/") || url.startsWith("#")) return false;
  let absolute = url;
  try {
    absolute = new URL(url, "https://glowguide.love").href;
  } catch {
    return false;
  }
  const lower = absolute.toLowerCase();
  if (
    lower.includes("glowguide.love") ||
    lower.includes("localhost") ||
    lower.includes("pinterest.com") ||
    lower.includes("facebook.com") ||
    lower.includes("twitter.com") ||
    lower.includes("x.com") ||
    lower.includes("whatsapp.com")
  ) {
    return false;
  }
  if (affiliateNetworkFromUrl(absolute)) return true;
  if (
    /amazon\.(com|ca)/i.test(absolute) &&
    (/[?&]tag=/i.test(absolute) || /\/(?:dp|gp\/product)\//i.test(absolute))
  ) {
    return true;
  }
  return false;
}

export function asinFromAffiliateUrl(url: string): string | undefined {
  return extractAmazonAsin(url) ?? undefined;
}

export function linkDomainFromUrl(url: string): string | undefined {
  try {
    return new URL(url).hostname;
  } catch {
    return undefined;
  }
}

/** Build GA4 / Vercel props from an affiliate URL (pure; no side effects). */
export function affiliateClickParamsFromUrl(url: string): {
  asin?: string;
  store?: AmazonStore;
  network?: string;
  link_domain?: string;
  product_id?: string;
} {
  const asin = asinFromAffiliateUrl(url);
  const store = amazonStoreFromUrl(url);
  const network = affiliateNetworkFromUrl(url);
  const link_domain = linkDomainFromUrl(url);
  return {
    ...(asin ? { asin, product_id: asin } : {}),
    ...(store ? { store } : {}),
    ...(network ? { network } : {}),
    ...(link_domain ? { link_domain } : {}),
  };
}
