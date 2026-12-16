import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContentCardGrid from "@/components/ContentCardGrid";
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
        <p className="text-sm font-semibold text-primary-ink">Dupes</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
          Prestige products, honest cheaper comparisons
        </h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">
          Each dupe page explains what the original is known for, then compares
          2–4 alternatives by ingredients, texture, and finish. Nothing here is
          claimed identical. Written by the GlowGuide team.
        </p>
        <div className="relative mt-8 w-full max-w-sm aspect-[2/3]">
          <Image
            src="/pins/dupes.png"
            alt="Pinterest graphic: Skincare Dupes Worth Trying — prestige products with cheaper comparisons"
            fill
            sizes="(max-width: 640px) 90vw, 384px"
            className="rounded-2xl object-cover"
            priority={false}
          />
        </div>
        <a
          href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(`${SITE}/dupes`)}&media=${encodeURIComponent(`${SITE}/pins/dupes.png`)}&description=${encodeURIComponent("Skincare Dupes Worth Trying. Take the free GlowGuide quiz.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex text-sm font-semibold text-primary-ink underline underline-offset-2"
        >
          Save this on Pinterest
        </a>

        <ContentCardGrid
          items={sortedDupes.map((dupe) => ({
            href: `/dupes/${dupe.slug}`,
            title: dupe.title,
            description: dupe.description,
            eyebrow: dupe.eyebrow,
            imageSrc: `/pins/${dupe.slug}.png`,
          }))}
        />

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
