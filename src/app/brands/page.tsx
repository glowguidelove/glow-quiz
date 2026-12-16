import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContentCardGrid from "@/components/ContentCardGrid";
import JsonLd from "@/components/JsonLd";
import { bodyGuides } from "@/data/body-guides";
import { brandGuides } from "@/data/brand-guides";
import { canadaGuides } from "@/data/canada-guides";
import { guides } from "@/data/guides";
import { itemListSchema } from "@/lib/schema";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

const brandComparisons = guides.filter(
  (guide) =>
    guide.eyebrow === "Comparison" &&
    /(cerave|la-roche|paulas-choice|ordinary|supergoop|glow-recipe)/i.test(
      guide.slug,
    ),
);

const worthItBrandPages = guides.filter((guide) => guide.eyebrow === "Worth it?");

export const metadata: Metadata = {
  title: "Skincare brands — GlowGuide",
  description:
    "Brand best-product guides, brand-vs-brand comparisons, and honest is-it-worth-it takes — GlowGuide shopping guidance without fake ratings.",
  alternates: {
    canonical: `${SITE}/brands`,
  },
  openGraph: {
    title: "Skincare Brands — GlowGuide",
    description:
      "Best-of lists by brand and concern, plus comparisons and worth-it pages for products people actually ask about.",
    type: "website",
    url: `${SITE}/brands`,
    siteName: "GlowGuide",
    images: [
      {
        url: `${SITE}/pins/brands.png`,
        width: 1000,
        height: 1500,
        alt: "GlowGuide skincare brand guides",
      },
    ],
  },
};

export default function BrandsHubPage() {
  const brandBest = brandGuides
    .slice()
    .sort((a, b) => a.title.localeCompare(b.title));
  const comparisons = brandComparisons
    .slice()
    .sort((a, b) => a.title.localeCompare(b.title));
  const worthIt = worthItBrandPages
    .slice()
    .sort((a, b) => a.title.localeCompare(b.title));
  const body = bodyGuides.slice().sort((a, b) => a.title.localeCompare(b.title));
  const canada = canadaGuides.slice().sort((a, b) => a.title.localeCompare(b.title));

  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <JsonLd
          data={[
            itemListSchema({
              name: "GlowGuide brand guides",
              description:
                "Best-product brand guides, brand comparisons, and worth-it pages.",
              items: [
                ...brandBest.map((guide) => ({
                  name: guide.title,
                  url: `/guides/${guide.slug}`,
                })),
                ...comparisons.map((guide) => ({
                  name: guide.title,
                  url: `/guides/${guide.slug}`,
                })),
                ...worthIt.map((guide) => ({
                  name: guide.title,
                  url: `/guides/${guide.slug}`,
                })),
              ],
            }),
          ]}
        />
        <p className="text-sm font-semibold text-primary-ink">Brands</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
          Brand guides without the hype stack
        </h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">
          Short best-product lists by brand and concern, plus our brand-vs-brand
          comparisons and honest is-it-worth-it pages. Written by the GlowGuide
          team. Prefer a matched
          routine?{" "}
          <Link href="/quiz" className="font-semibold text-primary-ink hover:underline">
            Take the quiz
          </Link>
          .
        </p>
        <div className="relative mt-8 w-full max-w-sm aspect-[2/3]">
          <Image
            src="/pins/brands.png"
            alt="Pinterest graphic: GlowGuide skincare brand guides for The Ordinary, CeraVe, and more"
            fill
            sizes="(max-width: 640px) 90vw, 384px"
            className="rounded-2xl object-cover"
            priority={false}
          />
        </div>

        <h2 className="mt-12 text-2xl font-bold text-foreground tracking-tight">
          Best products by brand
        </h2>
        <p className="mt-2 text-muted leading-relaxed">
          The Ordinary, CeraVe, La Roche-Posay, Paula&apos;s Choice, COSRX, The
          Inkey List, Supergoop sunscreens by skin type, and a drugstore
          sensitive map.
        </p>
        <ContentCardGrid
          items={brandBest.map((guide) => ({
            href: `/guides/${guide.slug}`,
            title: guide.title,
            description: guide.description,
            eyebrow: guide.eyebrow,
            imageSrc: `/pins/${guide.slug}.png`,
          }))}
        />

        <h2 className="mt-14 text-2xl font-bold text-foreground tracking-tight">
          Brand vs brand
        </h2>
        <p className="mt-2 text-muted leading-relaxed">
          Side-by-side product comparisons we already publish under Guides.
        </p>
        <ul className="mt-4 flex flex-col gap-2">
          {comparisons.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}`}
                className="font-semibold text-primary-ink hover:underline"
              >
                {guide.title}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-2xl font-bold text-foreground tracking-tight">
          Is it worth it?
        </h2>
        <p className="mt-2 text-muted leading-relaxed">
          Honest takes on viral single products — who they suit, plain-language
          ingredients, and cheaper alternatives.
        </p>
        <ul className="mt-4 flex flex-col gap-2">
          {worthIt.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}`}
                className="font-semibold text-primary-ink hover:underline"
              >
                {guide.title}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-2xl font-bold text-foreground tracking-tight">
          Body care guides
        </h2>
        <p className="mt-2 text-muted leading-relaxed">
          KP, bacne, milia, perioral dermatitis–prone care, rough elbows, and
          razor bumps — each with a see-a-dermatologist section.
        </p>
        <ContentCardGrid
          items={body.map((guide) => ({
            href: `/guides/${guide.slug}`,
            title: guide.title,
            description: guide.description,
            eyebrow: guide.eyebrow,
            imageSrc: `/pins/${guide.slug}.png`,
          }))}
        />

        <h2 className="mt-14 text-2xl font-bold text-foreground tracking-tight">
          Shopping in Canada
        </h2>
        <p className="mt-2 text-muted leading-relaxed">
          Drugstore maps, Health Canada sunscreen context, and Canadian brands.
        </p>
        <ContentCardGrid
          items={canada.map((guide) => ({
            href: `/guides/${guide.slug}`,
            title: guide.title,
            description: guide.description,
            eyebrow: guide.eyebrow,
            imageSrc: `/pins/${guide.slug}.png`,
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
