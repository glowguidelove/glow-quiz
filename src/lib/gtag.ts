import { COOKIE_CONSENT_STORAGE_KEY } from "@/lib/cookie-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";

export function isGaConfigured(): boolean {
  return Boolean(GA_ID && GA_ID.startsWith("G-"));
}

/** Fire a GA4 event only if analytics cookies were accepted and gtag is loaded */
export function trackGaEvent(
  name: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === "undefined") return;
  try {
    if (localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY) !== "accepted") return;
  } catch {
    return;
  }
  if (typeof window.gtag !== "function") return;
  window.gtag("event", name, params ?? {});
}

/**
 * Track quiz start event
 */
export function trackQuizStart(): void {
  trackGaEvent("quiz_start", {
    event_category: "engagement",
    event_label: "quiz_started",
  });
}

/**
 * Track quiz completion event
 */
export function trackQuizComplete(skinType?: string, concern?: string): void {
  trackGaEvent("quiz_complete", {
    event_category: "engagement",
    event_label: "quiz_completed",
    skin_type: skinType ?? "unknown",
    concern: concern ?? "unknown",
  });
}

/**
 * Track email signup event
 */
export function trackEmailSignup(context: string): void {
  trackGaEvent("email_signup", {
    event_category: "engagement",
    event_label: "email_captured",
    signup_context: context,
  });
}

/**
 * Track affiliate link click event
 */
export function trackAffiliateClick(params: {
  product: string;
  brand: string;
  retailer: string;
  page: string;
  routine_id?: string;
  price?: string;
}): void {
  trackGaEvent("affiliate_click", {
    event_category: "monetization",
    event_label: "affiliate_link_clicked",
    product_name: params.product,
    product_brand: params.brand,
    retailer: params.retailer,
    page_path: params.page,
    routine_id: params.routine_id ?? "unknown",
    product_price: params.price ?? "unknown",
  });
}

/**
 * Track share of a public quiz result card
 */
export function trackShareResult(params: {
  platform: string;
  routineId: string;
  skinType: string;
  concern: string;
}): void {
  trackGaEvent("share_result", {
    event_category: "engagement",
    event_label: "result_card_share",
    share_platform: params.platform,
    routine_id: params.routineId,
    skin_type: params.skinType,
    concern: params.concern,
  });
}
