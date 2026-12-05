"use client";

import { useEffect } from "react";
import {
  isAffiliateAnchor,
  syncAffiliateDebugFromUrl,
  trackAffiliateClick,
} from "@/lib/trackAffiliateClick";

function productNameFromAnchor(anchor: HTMLAnchorElement): string | undefined {
  const fromData =
    anchor.dataset.productName?.trim() ||
    anchor.getAttribute("data-product-name")?.trim();
  if (fromData) return fromData.slice(0, 120);
  const text = anchor.textContent?.replace(/\s+/g, " ").trim();
  if (text && text.length > 0 && text.length <= 120) return text;
  if (text) return text.slice(0, 120);
  return undefined;
}

function shouldTrackMouseEvent(event: MouseEvent): boolean {
  // Left-click (incl. ctrl/meta/shift for new tab) and middle-click.
  if (event.type === "auxclick") return event.button === 1;
  if (event.type === "click") return event.button === 0;
  return false;
}

/**
 * Site-wide affiliate outbound click tracking via event delegation.
 * Covers markdown guide links, shop boxes, quiz cards, tools, and any
 * client-rendered anchors — including middle-click / modified clicks.
 */
export default function AffiliateClickTracker() {
  useEffect(() => {
    syncAffiliateDebugFromUrl();

    const onPointer = (event: MouseEvent) => {
      if (!shouldTrackMouseEvent(event)) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (!isAffiliateAnchor(anchor)) return;

      const url = anchor.href;
      if (!url) return;

      trackAffiliateClick({
        url,
        page: window.location.pathname || "/",
        placement: anchor.dataset.placement,
        productName: productNameFromAnchor(anchor),
        productId: anchor.dataset.productId,
      });
    };

    // Capture phase so we record before navigation / other handlers.
    document.addEventListener("click", onPointer, true);
    document.addEventListener("auxclick", onPointer, true);
    return () => {
      document.removeEventListener("click", onPointer, true);
      document.removeEventListener("auxclick", onPointer, true);
    };
  }, []);

  return null;
}
