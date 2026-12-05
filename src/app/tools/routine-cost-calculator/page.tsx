import type { Metadata } from "next";
import Link from "next/link";
import LeadMagnetCta from "@/components/LeadMagnetCta";
import RoutineCostCalculator from "@/components/RoutineCostCalculator";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Skincare Routine Cost Calculator — GlowGuide",
  description:
    "Enter what you paid, bottle size, and how much you use to estimate cost per day, month, and year. Free GlowGuide tool with dupe and budget-routine links.",
  alternates: {
    canonical: `${SITE}/tools/routine-cost-calculator`,
  },
  openGraph: {
    title: "Skincare Routine Cost Calculator — GlowGuide",
    description:
      "Calculate your own routine cost from the prices you enter — then browse dupes and under-$50 plans.",
    type: "website",
    url: `${SITE}/tools/routine-cost-calculator`,
    siteName: "GlowGuide",
  },
};

export default function RoutineCostCalculatorPage() {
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
          Routine cost calculator
        </h1>
        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
          Add each product with the price you paid, the bottle size, how often
          you use it, and an editable amount per use. See cost per day, month,
          and year — and which step is driving the total.
        </p>

        <RoutineCostCalculator />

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
            Why amount per use matters
          </h2>
          <p className="text-foreground/80 leading-relaxed">
            A serum that lasts three months at two drops is a different cost
            story than a moisturizer you scoop twice a day. The calculator
            starts with a small editable default so you can tune it to your real
            pumps and dollops.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">Related guides</h2>
          <ul className="mt-5 flex flex-col gap-3">
            <li>
              <Link
                href="/guides/skincare-routine-under-25"
                className="font-semibold text-primary-ink hover:underline"
              >
                Skincare routine under $25
              </Link>
            </li>
            <li>
              <Link
                href="/guides/skincare-routine-under-50"
                className="font-semibold text-primary-ink hover:underline"
              >
                Skincare routine under $50
              </Link>
            </li>
            <li>
              <Link
                href="/dupes"
                className="font-semibold text-primary-ink hover:underline"
              >
                Browse skincare dupes
              </Link>
            </li>
            <li>
              <Link
                href="/guides/drugstore-skincare-routine"
                className="font-semibold text-primary-ink hover:underline"
              >
                Drugstore skincare routine
              </Link>
            </li>
          </ul>
        </section>

        <p className="mt-10 text-xs text-muted leading-relaxed">
          Educational estimate only. You enter the prices — results depend on
          your inputs and how much product you actually use.
        </p>

        <section className="mt-12 p-6 rounded-2xl bg-primary-light/40 text-center">
          <h2 className="text-xl font-bold text-foreground">
            Want a short routine matched to your skin?
          </h2>
          <p className="mt-2 text-sm text-foreground/70">
            Seven questions. Product list on the next screen.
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
