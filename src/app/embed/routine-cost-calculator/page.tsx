import type { Metadata } from "next";
import RoutineCostCalculator from "@/components/RoutineCostCalculator";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Routine Cost Calculator Embed — GlowGuide",
  description: "Embeddable GlowGuide skincare routine cost calculator.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: `${SITE}/tools/routine-cost-calculator`,
  },
};

export default function EmbedRoutineCostCalculatorPage() {
  return (
    <div className="px-3 py-4 sm:px-4 sm:py-5">
      <div className="max-w-xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary-ink">
          Free tool
        </p>
        <h1 className="mt-1 text-xl sm:text-2xl font-bold text-foreground tracking-tight">
          Routine cost calculator
        </h1>
        <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
          Enter prices, sizes, and how much you use to estimate cost per day,
          month, and year.
        </p>

        <div className="mt-4">
          <RoutineCostCalculator />
        </div>

        <p className="mt-6 text-[11px] text-muted leading-relaxed">
          Educational estimate only. Results depend on the prices and amounts
          you enter.
        </p>
        <p className="mt-4 text-xs text-foreground/80">
          <a
            href="https://www.glowguide.love/tools/routine-cost-calculator"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-primary-ink hover:underline"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/glowguide-avatar-circle-96.webp"
              alt="GlowGuide circular brand avatar"
              width={20}
              height={20}
              className="h-5 w-5 rounded-full object-cover"
            />
            Powered by GlowGuide
          </a>
        </p>
      </div>
    </div>
  );
}
