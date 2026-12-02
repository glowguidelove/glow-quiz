"use client";

import { useSyncExternalStore } from "react";
import { AFFILIATE_REL, awinSolviUrl } from "@/lib/affiliate";
import { trackAffiliateClick } from "@/lib/gtag";

type SolviCtaProps = {
  /** Path used in affiliate_click analytics (e.g. /quiz/results or /guides/…) */
  page: string;
  /** Optional routine id when shown on results/routine pages */
  routineId?: string;
  /** Tighter spacing when nested under guide content */
  compact?: boolean;
};

const SOLVI_URL = awinSolviUrl();

function subscribeNoop(): () => void {
  return () => {};
}

function getIPhoneSnapshot(): boolean {
  return /iPhone/i.test(navigator.userAgent);
}

function getServerSnapshot(): boolean {
  return false;
}

export default function SolviCta({
  page,
  routineId,
  compact = false,
}: SolviCtaProps) {
  const visible = useSyncExternalStore(
    subscribeNoop,
    getIPhoneSnapshot,
    getServerSnapshot,
  );

  const handleClick = () => {
    trackAffiliateClick({
      product: "Solvi AI skin analysis",
      brand: "Solvi",
      retailer: "Solvi",
      page,
      routine_id: routineId,
      price: "free",
    });
  };

  if (!visible) return null;

  return (
    <section
      className={
        compact
          ? "mt-8 p-5 rounded-2xl border border-border bg-card text-center"
          : "mt-8 p-5 sm:p-6 rounded-2xl border border-border bg-card text-center"
      }
      aria-label="Solvi AI skin analysis"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">
        iPhone only
      </p>
      <h2
        className={
          compact
            ? "mt-2 text-lg font-bold text-foreground"
            : "mt-2 text-xl font-bold text-foreground"
        }
      >
        Want a second opinion?
      </h2>
      <p className="mt-2 text-sm text-muted max-w-md mx-auto leading-relaxed">
        Try Solvi&apos;s free AI skin analysis on your iPhone. It is a shopping
        aid, not a diagnosis or medical advice.
      </p>
      <a
        href={SOLVI_URL}
        target="_blank"
        rel={AFFILIATE_REL}
        onClick={handleClick}
        className="mt-5 inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
      >
        Open Solvi on iPhone
      </a>
      <p className="mt-3 text-xs text-muted max-w-sm mx-auto">
        Affiliate disclosure: we earn commissions on qualifying purchases. Not
        medical advice.
      </p>
    </section>
  );
}
