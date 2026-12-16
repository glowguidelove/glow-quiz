import type { Metadata } from "next";
import ExpiryChecker from "@/components/ExpiryChecker";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Expiry Checker Embed — GlowGuide",
  description: "Embeddable GlowGuide skincare expiry checker.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: `${SITE}/tools/expiry-checker`,
  },
};

export default function EmbedExpiryCheckerPage() {
  return (
    <div className="px-3 py-4 sm:px-4 sm:py-5">
      <div className="max-w-xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary-ink">
          Free tool
        </p>
        <h1 className="mt-1 text-xl sm:text-2xl font-bold text-foreground tracking-tight">
          Skincare expiry checker
        </h1>
        <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
          Estimate a toss-by date from opened date, PAO, or printed expiry —
          with storage tips for each product type.
        </p>

        <div className="mt-4">
          <ExpiryChecker />
        </div>

        <p className="mt-6 text-[11px] text-muted leading-relaxed">
          Educational guidance only. Prefer printed PAO and expiry dates on the
          package.
        </p>
        <p className="mt-4 text-xs text-foreground/80">
          <a
            href="https://www.glowguide.love/tools/expiry-checker"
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
