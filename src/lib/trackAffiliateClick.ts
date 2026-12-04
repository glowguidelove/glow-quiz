import { track } from "@vercel/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type AmazonStore = "amazon.com" | "amazon.ca";

function asinFromAmazonUrl(url: string): string | undefined {
  const match = url.match(
    /amazon\.(?:com|ca)\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i,
  );
  return match?.[1];
}

function amazonStoreFromUrl(url: string): AmazonStore | undefined {
  if (/amazon\.ca\//i.test(url) || /amazon\.ca\?/i.test(url)) {
    return "amazon.ca";
  }
  if (/amazon\.com\b/i.test(url)) {
    return "amazon.com";
  }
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
  if (lower.includes("dermstore.com") || lower.includes("mid=53945")) {
    return "dermstore";
  }
  if (lower.includes("linksynergy.com") || lower.includes("mid=45197")) {
    return "rakuten";
  }
  return undefined;
}

/**
 * Fire affiliate_click to Vercel Analytics and GA4 (gtag).
 * Safe when gtag is undefined (no consent / not loaded).
 * Optional `placement` (e.g. `shop_box`) tags where on the page the click happened.
 */
export function trackAffiliateClick(params: {
  url: string;
  page: string;
  placement?: string;
}): void {
  const { url, page, placement } = params;
  const asin = asinFromAmazonUrl(url);
  const store = amazonStoreFromUrl(url);
  const network = affiliateNetworkFromUrl(url);

  const vercelProps: Record<string, string> = { page };
  if (asin) vercelProps.asin = asin;
  if (store) vercelProps.store = store;
  if (network) vercelProps.network = network;
  if (placement) vercelProps.placement = placement;
  track("affiliate_click", vercelProps);

  if (typeof window === "undefined") return;
  const gtag = window.gtag;
  if (typeof gtag !== "function") return;

  const gaParams: Record<string, string> = {
    page_path: page,
    link_url: url,
    transport_type: "beacon",
  };
  if (asin) gaParams.asin = asin;
  if (store) gaParams.store = store;
  if (network) gaParams.network = network;
  if (placement) gaParams.placement = placement;

  gtag("event", "affiliate_click", gaParams);
}
