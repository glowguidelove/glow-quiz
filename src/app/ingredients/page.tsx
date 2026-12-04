import type { Metadata } from "next";
import Link from "next/link";
import ContentCardGrid from "@/components/ContentCardGrid";
import JsonLd from "@/components/JsonLd";
import {
  getAllIngredientGlossary,
  glossaryPath,
} from "@/lib/ingredient-glossary";
import {
  breadcrumbListSchema,
  itemListSchema,
} from "@/lib/schema";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Skincare Ingredient Glossary — GlowGuide",
  description:
    "Plain-English guides to niacinamide, retinol, vitamin C, AHAs, BHA, ceramides, and more — benefits, skin types, how to use, and what not to mix.",
  alternates: { canonical: `${SITE}/ingredients` },
  openGraph: {
    title: "Skincare Ingredient Glossary — GlowGuide",
    description:
      "Browse high-search skincare ingredients with conservative how-to tips, mix rules, and product picks.",
    type: "website",
    url: `${SITE}/ingredients`,
    siteName: "GlowGuide",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skincare Ingredient Glossary — GlowGuide",
    description:
      "Browse high-search skincare ingredients with conservative how-to tips, mix rules, and product picks.",
  },
};

export default function IngredientsHubPage() {
  const entries = getAllIngredientGlossary();

  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <JsonLd
          data={[
            breadcrumbListSchema([
              { name: "Home", path: "/" },
              { name: "Ingredients", path: "/ingredients" },
            ]),
            itemListSchema({
              name: "Skincare ingredient glossary",
              description:
                "GlowGuide ingredient guides with benefits, use tips, and mix rules.",
              items: entries.map((entry) => ({
                name: entry.name,
                url: glossaryPath(entry.slug),
              })),
            }),
          ]}
        />

        <p className="text-sm font-semibold text-primary-ink">Ingredient glossary</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight leading-tight">
          Skincare ingredients, explained simply
        </h1>
        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
          What each active does, who it tends to suit, how to use it, and what
          not to layer — pulled from the same rules as our{" "}
          <Link
            href="/tools/ingredient-checker"
            className="font-semibold text-primary-ink underline underline-offset-2"
          >
            ingredient checker
          </Link>
          . Building a full AM/PM stack? Try the{" "}
          <Link
            href="/tools/routine-builder"
            className="font-semibold text-primary-ink underline underline-offset-2"
          >
            routine builder
          </Link>
          . Conservative copy only — not medical advice.
        </p>
        <p className="mt-3 text-sm text-muted">
          By the <span className="font-semibold text-foreground">GlowGuide</span>{" "}
          team
        </p>

        <ContentCardGrid
          items={entries.map((entry) => ({
            href: glossaryPath(entry.slug),
            title: entry.name,
            description: entry.summary,
            eyebrow: "Ingredient",
            imageSrc: `/pins/${entry.slug}.png`,
          }))}
        />

        <section className="mt-14 p-6 rounded-2xl bg-primary-light/40 text-center">
          <h2 className="text-xl font-bold text-foreground">
            Check two actives before you layer
          </h2>
          <p className="mt-2 text-sm text-foreground/70">
            Free conflict checker for retinol, vitamin C, acids, and more.
          </p>
          <Link
            href="/tools/ingredient-checker"
            className="mt-5 inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Open ingredient checker
          </Link>
        </section>
      </div>
    </section>
  );
}
