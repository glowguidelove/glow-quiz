import type { Metadata } from "next";
import Link from "next/link";
import IngredientChecker from "@/components/IngredientChecker";
import LeadMagnetCta from "@/components/LeadMagnetCta";
import {
  DISCLAIMER,
  getAllSeoPairs,
  getIngredient,
} from "@/lib/ingredient-checker";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Skincare Ingredient Conflict Checker — GlowGuide",
  description:
    "Free tool: check whether retinol, vitamin C, niacinamide, AHAs, BHA, benzoyl peroxide, and other actives can be used together — with plain-English timing tips.",
  alternates: {
    canonical: `${SITE}/tools/ingredient-checker`,
  },
  openGraph: {
    title: "Skincare Ingredient Conflict Checker — GlowGuide",
    description:
      "Pick two or more common actives and see Fine together, Use with care, or Avoid layering — plus routine order tips.",
    type: "website",
    url: `${SITE}/tools/ingredient-checker`,
    siteName: "GlowGuide",
  },
};

export default function IngredientCheckerPage() {
  const pairs = getAllSeoPairs();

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
          Skincare ingredient conflict checker
        </h1>
        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
          Select two or more common actives to see whether they&apos;re fine
          together, better on alternate AM/PM schedules, or best not layered.
          Conservative, plain-English guidance — not a diagnosis.
        </p>

        <IngredientChecker />

        <p className="mt-6 text-sm text-foreground/80">
          <Link
            href="/embed"
            className="font-semibold text-primary-ink hover:underline"
          >
            Add this to your site
          </Link>{" "}
          — free iframe embed for blogs.
        </p>
        <p className="mt-2 text-sm text-foreground/80">
          Prefer a deeper read? Browse the{" "}
          <Link
            href="/ingredients"
            className="font-semibold text-primary-ink hover:underline"
          >
            ingredient glossary
          </Link>
          .
        </p>

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-foreground">
            Popular pair guides
          </h2>
          <p className="mt-2 text-sm text-muted">
            Deep-dive pages for high-search combinations.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {pairs.map((pair) => {
              const aName = getIngredient(pair.a)?.shortName ?? pair.a;
              const bName = getIngredient(pair.b)?.shortName ?? pair.b;
              return (
                <li key={pair.slug}>
                  <Link
                    href={`/tools/ingredient-checker/${pair.slug}`}
                    className="block p-4 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors"
                  >
                    <span className="font-semibold text-foreground">
                      {aName} + {bName}
                    </span>
                    <span className="mt-1 block text-sm text-muted">
                      Can you use them together?
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12 p-6 rounded-2xl bg-primary-light/40 text-center">
          <h2 className="text-xl font-bold text-foreground">
            Not sure which products fit your skin?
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

        <p className="mt-8 text-xs text-muted leading-relaxed">{DISCLAIMER}</p>
      </div>
    </section>
  );
}
