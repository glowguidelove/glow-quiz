"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  COOKIE_CONSENT_ACCEPT_EVENT,
  COOKIE_CONSENT_STORAGE_KEY,
} from "@/lib/cookie-consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, "accepted");
    document.dispatchEvent(new Event(COOKIE_CONSENT_ACCEPT_EVENT));
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, "declined");
    setVisible(false);
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("consent", "revoke");
    }
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 border-t border-border bg-card/95 backdrop-blur-sm shadow-[0_-4px_24px_rgba(45,45,45,0.08)] animate-slide-up"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex flex-row items-center gap-3">
        <p className="flex-1 min-w-0 text-xs sm:text-sm text-foreground/80 leading-snug">
          We use cookies and analytics to improve GlowGuide.{" "}
          <Link
            href="/privacy"
            className="text-primary-ink font-medium underline underline-offset-2"
          >
            Privacy
          </Link>
        </p>
        <div className="flex gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={decline}
            className="px-3 py-1.5 text-xs sm:text-sm font-medium text-muted border border-border rounded-lg hover:bg-background transition-colors"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={accept}
            className="px-3 py-1.5 text-xs sm:text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-dark transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
