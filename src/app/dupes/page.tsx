import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { dupes } from "@/data/dupes";
import { itemListSchema } from "@/lib/schema";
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
    images: [
      {
        url: `${SITE}/pins/dupes.png`,
        width: 1000,
        height: 1500,
        alt: "Skincare Dupes Worth Trying",
      },
    ],
  },
};

export default function DupesHubPage() {
  const sortedDupes = dupes
    .slice()
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <JsonLd
          data={[
            itemListSchema({
              name: "GlowGuide skincare dupes",
              description:
                "Honest prestige-to-drugstore skincare dupe comparisons.",
              items: sortedDupes.map((dupe) => ({
                name: dupe.title,
                url: `/dupes/${dupe.slug}`,
              })),
            }),
          ]}
        />
        <p className="text-sm font-semibold text-primary">Dupes</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
          Prestige products, honest cheaper comparisons
        </h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">
          Each dupe page explains what the original is known for, then compares
          2–4 alternatives by ingredients, texture, and finish. Nothing here is
          claimed identical. Written by Maya Hart for GlowGuide.
        </p>
        <img
          src="/pins/dupes.png"
          alt="Skincare Dupes Worth Trying"
          width={1000}
          height={1500}
          className="mt-8 w-full max-w-sm rounded-2xl"
        />
        <a
          href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(`${SITE}/dupes`)}&media=${encodeURIComponent(`${SITE}/pins/dupes.png`)}&description=${encodeURIComponent("Skincare Dupes Worth Trying. Take the free GlowGuide quiz.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex text-sm font-semibold text-primary hover:underline"
        >
          Save this on Pinterest
        </a>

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
