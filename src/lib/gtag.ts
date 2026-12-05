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

/** Fire once when a visitor builds a routine in the routine builder */
export function trackRoutineBuild(slotCount: number): void {
  trackGaEvent("routine_build", {
    event_category: "engagement",
    event_label: "routine_builder",
    slot_count: slotCount,
  });
}

export function trackExpiryCheck(productType: string): void {
  trackGaEvent("expiry_check", {
    event_category: "engagement",
    event_label: "expiry_checker",
    product_type: productType,
  });
}

export function trackSunscreenFinder(resultCount: number): void {
  trackGaEvent("sunscreen_finder", {
    event_category: "engagement",
    event_label: "sunscreen_finder",
    result_count: resultCount,
  });
}

export function trackRoutineCostCalc(productCount: number): void {
  trackGaEvent("routine_cost_calc", {
    event_category: "engagement",
    event_label: "routine_cost_calculator",
    product_count: productCount,
  });
}
