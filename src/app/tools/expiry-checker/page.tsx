import type { Metadata } from "next";
import Link from "next/link";
import ExpiryChecker from "@/components/ExpiryChecker";
import LeadMagnetCta from "@/components/LeadMagnetCta";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Skincare Expiry Checker — GlowGuide",
  description:
    "Estimate when to replace opened or unopened skincare — sunscreen, vitamin C, retinol, and more. Free GlowGuide tool with PAO and printed-expiry support.",
  alternates: {
    canonical: `${SITE}/tools/expiry-checker`,
  },
  openGraph: {
    title: "Skincare Expiry Checker — GlowGuide",
    description:
      "Opened-date and printed-expiry guidance for sunscreen, serums, and other leave-ons — educational, not medical advice.",
    type: "website",
    url: `${SITE}/tools/expiry-checker`,
    siteName: "GlowGuide",
  },
};

export default function ExpiryCheckerPage() {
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
          Skincare expiry checker
        </h1>
        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
          Pick a product type, add the date you opened it (and a printed PAO or
          expiry when you have one), and see a toss-by window with storage tips.
          Sunscreen checks emphasize the printed date on the package.
        </p>

        <ExpiryChecker />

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
            How to read PAO and printed dates
          </h2>
          <p className="text-foreground/80 leading-relaxed">
            The open-jar symbol with a number and M is period-after-opening —
            months after you break the seal. A printed expiry or manufacture
            date on the carton is separate. Prefer the printed expiry for
            sunscreen when both exist, and discard anything that smells or looks
            wrong sooner.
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
                href="/guides/retinol-routine-for-beginners"
                className="font-semibold text-primary-ink hover:underline"
              >
                Retinol routine for beginners
              </Link>
            </li>
            <li>
              <Link
                href="/guides/best-vitamin-c-serum-for-beginners"
                className="font-semibold text-primary-ink hover:underline"
              >
                Best vitamin C serum for beginners
              </Link>
            </li>
          </ul>
        </section>

        <p className="mt-10 text-xs text-muted leading-relaxed">
          Educational guidance only — not a lab assay, diagnosis, or product
          warranty. When in doubt, follow the label and replace compromised
          formulas.
        </p>

        <section className="mt-12 p-6 rounded-2xl bg-primary-light/40 text-center">
          <h2 className="text-xl font-bold text-foreground">
            Want a fresh routine shortlist?
          </h2>
          <p className="mt-2 text-sm text-foreground/70">
            Seven questions. You see the product list immediately.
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
