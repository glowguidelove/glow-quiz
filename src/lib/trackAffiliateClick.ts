import { track } from "@vercel/analytics";
import {
  affiliateClickParamsFromUrl,
  isAffiliateUrl,
  type AmazonStore,
} from "@/lib/affiliate-click-parse";
import { COOKIE_CONSENT_STORAGE_KEY } from "@/lib/cookie-consent";

export type { AmazonStore };
export {
  affiliateNetworkFromUrl,
  amazonStoreFromUrl,
  isAffiliateUrl,
} from "@/lib/affiliate-click-parse";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    __ggAffiliateDebug?: boolean;
  }
}

const DEBUG_QUERY = "gg_debug_affiliate";
const DEBUG_STORAGE_KEY = "gg_debug_affiliate";

/** Pending GA events while gtag loads after consent. */
const gaQueue: Record<string, string>[] = [];
let flushTimer: ReturnType<typeof setTimeout> | null = null;

export function isAffiliateDebugEnabled(): boolean {
  if (typeof window === "undefined") return false;
  if (window.__ggAffiliateDebug) return true;
  try {
    if (localStorage.getItem(DEBUG_STORAGE_KEY) === "1") return true;
  } catch {
    /* private mode */
  }
  try {
    return new URLSearchParams(window.location.search).get(DEBUG_QUERY) === "1";
  } catch {
    return false;
  }
}

/** Enable via `?gg_debug_affiliate=1` (persists) or `localStorage.gg_debug_affiliate=1`. */
export function syncAffiliateDebugFromUrl(): void {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get(DEBUG_QUERY) === "1") {
      localStorage.setItem(DEBUG_STORAGE_KEY, "1");
      window.__ggAffiliateDebug = true;
      debugLog("debug mode on — affiliate_click will log to console");
    } else if (params.get(DEBUG_QUERY) === "0") {
      localStorage.removeItem(DEBUG_STORAGE_KEY);
      window.__ggAffiliateDebug = false;
    }
  } catch {
    /* ignore */
  }
}

function debugLog(message: string, payload?: unknown): void {
  if (!isAffiliateDebugEnabled()) return;
  if (payload !== undefined) {
    // Single-string log so DevTools / Playwright capture full JSON (not [object Object])
    console.info(
      `[affiliate_click] ${message} ${JSON.stringify(payload)}`,
    );
  } else {
    console.info(`[affiliate_click] ${message}`);
  }
}

function hasAnalyticsConsent(): boolean {
  try {
    return localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY) === "accepted";
  } catch {
    return false;
  }
}

export function isAffiliateAnchor(anchor: HTMLAnchorElement): boolean {
  const href = anchor.getAttribute("href");
  if (!href || href.startsWith("#") || href.startsWith("mailto:")) return false;
  if (/\bsponsored\b/i.test(anchor.rel)) return true;
  try {
    const absolute = anchor.href;
    if (!absolute || absolute.startsWith(window.location.origin)) return false;
    return isAffiliateUrl(absolute);
  } catch {
    return isAffiliateUrl(href);
  }
}

function scheduleGaFlush(): void {
  if (flushTimer != null) return;
  let attempts = 0;
  const tick = () => {
    flushTimer = null;
    if (typeof window.gtag === "function") {
      while (gaQueue.length > 0) {
        const params = gaQueue.shift();
        if (params) {
          window.gtag!("event", "affiliate_click", params);
          debugLog("flushed queued event", params);
        }
      }
      return;
    }
    attempts += 1;
    if (attempts < 40 && gaQueue.length > 0) {
      flushTimer = setTimeout(tick, 50);
    } else if (gaQueue.length > 0) {
      debugLog(`dropped ${gaQueue.length} queued event(s): gtag never loaded`);
      gaQueue.length = 0;
    }
  };
  flushTimer = setTimeout(tick, 0);
}

function sendGaAffiliateClick(gaParams: Record<string, string>): void {
  if (!hasAnalyticsConsent()) {
    debugLog("skipped GA (no cookie consent)", gaParams);
    return;
  }
  if (typeof window.gtag === "function") {
    window.gtag("event", "affiliate_click", gaParams);
    debugLog("sent to gtag", gaParams);
    return;
  }
  gaQueue.push(gaParams);
  debugLog("queued until gtag loads", gaParams);
  scheduleGaFlush();
}

/**
 * Fire affiliate_click to Vercel Analytics and GA4 (gtag).
 * Safe when gtag is undefined (no consent / not loaded yet).
 * Optional `placement` (e.g. `shop_box`) tags where on the page the click happened.
 * Uses gtag `transport_type: beacon` so the hit survives navigation / new tabs.
 */
export function trackAffiliateClick(params: {
  url: string;
  page: string;
  placement?: string;
  productName?: string;
  productId?: string;
}): void {
  const { url, page, placement, productName, productId } = params;
  const parsed = affiliateClickParamsFromUrl(url);
  const resolvedProductId = productId ?? parsed.product_id;

  const vercelProps: Record<string, string> = { page };
  if (parsed.asin) vercelProps.asin = parsed.asin;
  if (parsed.store) vercelProps.store = parsed.store;
  if (parsed.network) vercelProps.network = parsed.network;
  if (placement) vercelProps.placement = placement;
  if (productName) vercelProps.product_name = productName;
  if (resolvedProductId) vercelProps.product_id = resolvedProductId;
  track("affiliate_click", vercelProps);

  if (typeof window === "undefined") return;

  const gaParams: Record<string, string> = {
    page_path: page,
    link_url: url,
    transport_type: "beacon",
  };
  if (parsed.link_domain) gaParams.link_domain = parsed.link_domain;
  if (parsed.asin) gaParams.asin = parsed.asin;
  if (parsed.store) gaParams.store = parsed.store;
  if (parsed.network) gaParams.network = parsed.network;
  if (placement) gaParams.placement = placement;
  if (productName) gaParams.product_name = productName;
  if (resolvedProductId) gaParams.product_id = resolvedProductId;

  sendGaAffiliateClick(gaParams);
}
