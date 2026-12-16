import type { Metadata } from "next";
import Link from "next/link";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Affiliate Disclosure — GlowGuide",
  description:
    "GlowGuide affiliate disclosure: Amazon, Paula\u2019s Choice, Awin, and Rakuten links may earn a commission. Your price stays the same.",
  alternates: { canonical: `${SITE}/affiliate-disclosure` },
  openGraph: {
    title: "Affiliate Disclosure — GlowGuide",
    description:
      "How GlowGuide earns commissions and why that never changes our picks.",
    type: "website",
    url: `${SITE}/affiliate-disclosure`,
    siteName: "GlowGuide",
  },
  twitter: {
    card: "summary_large_image",
    title: "Affiliate Disclosure — GlowGuide",
    description:
      "How GlowGuide earns commissions and why that never changes our picks.",
  },
};

export default function AffiliateDisclosurePage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <p className="text-sm font-semibold text-primary-ink">Disclosure</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
          Affiliate disclosure
        </h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">
          GlowGuide participates in affiliate programs. Transparent details below.
        </p>

        <div className="mt-10 space-y-6 text-foreground/80 leading-relaxed">
          <p>
            Some links on GlowGuide are affiliate links. When you click and buy,
            we may earn a commission. You do not pay more because of that link.
          </p>
          <p>
            Programs we may use include Amazon Associates (US tag{" "}
            <span className="font-semibold text-foreground">glowguidelove-20</span>
            ; Canada where noted), Paula&apos;s Choice (CJ), Glow Recipe or MISSHA
            (Awin), and Supergoop or Dermstore (Rakuten). Other programs may appear
            when a product is only sold through that retailer.
          </p>
          <p>
            Affiliate relationships do not decide our quiz matches, guide picks, or
            dupe comparisons. We choose products based on ingredients, formulas,
            reviews, and price fit — see{" "}
            <Link
              href="/how-we-pick"
              className="font-semibold text-primary-ink underline underline-offset-2"
            >
              How we pick
            </Link>
            .
          </p>
          <p>
            As an Amazon Associate we earn from qualifying purchases. Amazon and
            other retailers are not responsible for our editorial content.
          </p>
          <p>
            Questions:{" "}
            <Link
              href="/contact"
              className="font-semibold text-primary-ink underline underline-offset-2"
            >
              Contact us
            </Link>{" "}
            or email hello@glowguide.love.
          </p>
        </div>
      </div>
    </section>
  );
}
