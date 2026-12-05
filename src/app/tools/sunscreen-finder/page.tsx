import type { Metadata } from "next";
import Link from "next/link";
import LeadMagnetCta from "@/components/LeadMagnetCta";
import SunscreenFinder from "@/components/SunscreenFinder";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Sunscreen Finder — GlowGuide",
  description:
    "Filter GlowGuide SPF picks by skin type, finish, white cast, mineral or chemical filters, and tint. Free finder with US and Canada shopping links.",
  alternates: {
    canonical: `${SITE}/tools/sunscreen-finder`,
  },
  openGraph: {
    title: "Sunscreen Finder — GlowGuide",
    description:
      "Match facial SPF picks already covered on GlowGuide — oily, dry, sensitive, mineral, tinted, and more.",
    type: "website",
    url: `${SITE}/tools/sunscreen-finder`,
    siteName: "GlowGuide",
  },
};

export default function SunscreenFinderPage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/tools"
          className="text-sm text-muted hover:text-primary-ink transition-colors"
        >
          &larr; All tools
        </Link>
        <p className="mt-6 text-sm font-semibold text-primary-ink">Free tool</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight leading-tight">
          Sunscreen finder
        </h1>
        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
          Filter facial SPF picks already featured in GlowGuide guides and
          routines — by skin feel, finish, white cast, filter family, and tint.
          Attributes only appear when our site copy supports them.
        </p>

        <SunscreenFinder />

        <p className="mt-6 text-sm text-foreground/80">
          <Link
            href="/embed"
            className="font-semibold text-primary-ink hover:underline"
          >
            Add this to your site
          </Link>{" "}
          — free iframe embed for blogs.
        </p>

        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-bold text-foreground">
            How to use these filters
          </h2>
          <p className="text-foreground/80 leading-relaxed">
            Start with skin type and finish. Add mineral vs chemical only if you
            already know which filters agree with you. White cast and tint help
            when chalkiness is the reason you skip SPF. The catalog is curated —
            not every drugstore aisle bottle.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">Related guides</h2>
          <ul className="mt-5 flex flex-col gap-3">
            <li>
              <Link
                href="/guides/best-sunscreen-for-oily-skin"
                className="font-semibold text-primary-ink hover:underline"
              >
                Best sunscreen for oily skin
              </Link>
            </li>
            <li>
              <Link
                href="/guides/best-sunscreen-for-dry-skin"
                className="font-semibold text-primary-ink hover:underline"
              >
                Best sunscreen for dry skin
              </Link>
            </li>
            <li>
              <Link
                href="/guides/best-sunscreen-for-acne-prone-skin"
                className="font-semibold text-primary-ink hover:underline"
              >
                Best sunscreen for acne-prone skin
              </Link>
            </li>
            <li>
              <Link
                href="/guides/best-mineral-sunscreen-for-sensitive-skin"
                className="font-semibold text-primary-ink hover:underline"
              >
                Best mineral sunscreen for sensitive skin
              </Link>
            </li>
            <li>
              <Link
                href="/guides/best-sunscreens-you-can-buy-in-canada"
                className="font-semibold text-primary-ink hover:underline"
              >
                Best sunscreens you can buy in Canada
              </Link>
            </li>
          </ul>
        </section>

        <p className="mt-10 text-xs text-muted leading-relaxed">
          Educational shopping guidance only — not medical advice. Patch new SPF
          on the jaw first. Affiliate links may earn commissions; the price you
          pay stays the same.
        </p>

        <section className="mt-12 p-6 rounded-2xl bg-primary-light/40 text-center">
          <h2 className="text-xl font-bold text-foreground">
            Want SPF matched with cleanser and cream?
          </h2>
          <p className="mt-2 text-sm text-foreground/70">
            Seven questions. Full routine on the next screen.
          </p>
          <Link
            href="/quiz"
            className="mt-5 inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the quiz
          </Link>
        </section>

        <LeadMagnetCta href="/quiz" compact />
      </div>
    </section>
  );
}
