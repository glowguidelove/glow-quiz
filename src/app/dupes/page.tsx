import type { Metadata } from "next";
import Link from "next/link";
import { dupes } from "@/data/dupes";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Skincare dupes — GlowGuide",
  description:
    "Honest prestige-to-drugstore skincare dupe comparisons: what ingredients and textures actually overlap, what does not, and when to splurge vs save.",
  alternates: {
    canonical: `${SITE}/dupes`,
  },
  openGraph: {
    title: "Skincare Dupes — GlowGuide",
    description:
      "Ingredient-based dupe guides for popular prestige products — without identical-formula claims.",
    type: "website",
    url: `${SITE}/dupes`,
    siteName: "GlowGuide",
  },
};

export default function DupesHubPage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm font-semibold text-primary">Dupes</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
          Prestige products, honest cheaper comparisons
        </h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">
          Each dupe page explains what the original is known for, then compares
          2–4 alternatives by ingredients, texture, and finish. Nothing here is
          claimed identical. Written by Maya Hart for GlowGuide.
        </p>

        <div className="mt-10 flex flex-col gap-4">
          {dupes
            .slice()
            .sort((a, b) => a.title.localeCompare(b.title))
            .map((dupe) => (
              <Link
                key={dupe.slug}
                href={`/dupes/${dupe.slug}`}
                className="block p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-sm transition-all"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {dupe.eyebrow}
                </p>
                <h2 className="mt-2 text-xl font-bold text-foreground">
                  {dupe.title}
                </h2>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {dupe.description}
                </p>
              </Link>
            ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the 60-second quiz
          </Link>
        </div>
      </div>
    </section>
  );
}
