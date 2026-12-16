import type { Metadata } from "next";
import Link from "next/link";
import GuidesIndex from "@/components/GuidesIndex";
import HolidayGiftBanner from "@/components/HolidayGiftBanner";
import JsonLd from "@/components/JsonLd";
import { guides } from "@/data/guides";
import { itemListSchema } from "@/lib/schema";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Skincare routine guides — GlowGuide",
  description:
    "What order to apply skincare, plus plain-language routines for acne, dry skin, sensitivity, dark spots, and a budget starter set.",
  alternates: {
    canonical: `${SITE}/guides`,
  },
  openGraph: {
    title: "Skincare Guides — GlowGuide",
    description:
      "Learn how to build effective skincare routines for acne, dry skin, sensitivity, dark spots, and more. Evidence-based guidance without the marketing.",
    type: "website",
    url: `${SITE}/guides`,
    siteName: "GlowGuide",
  },
};

export default function GuidesPage() {
  const sortedGuides = guides
    .slice()
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <>
      <HolidayGiftBanner />
      <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <JsonLd
          data={[
            itemListSchema({
              name: "GlowGuide skincare guides",
              description:
                "Skincare routine guides, gift guides, and Best of 2026 editor's picks.",
              items: sortedGuides.map((guide) => ({
                name: guide.title,
                url: `/guides/${guide.slug}`,
              })),
            }),
          ]}
        />
        <p className="text-sm font-semibold text-primary-ink">Guides</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
          Build a routine before you buy another serum
        </h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">
          Short guides for the searches people actually have. Each one ends
          with a product list you can shop, or you can take the quiz and get
          matched. Written by the GlowGuide team. Looking for prestige-to-drugstore
          comparisons? Browse{" "}
          <Link href="/dupes" className="font-semibold text-primary-ink hover:underline">
            skincare dupes
          </Link>
          .
        </p>

        <div
          id="best-of-2026"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
            Best of 2026
          </p>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            Best skincare products by skin type
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Editor&apos;s 2026 picks for dry, oily, combination, sensitive, and
            acne-prone skin — products we already recommend, with honest reasons
            — honest reasons, not trophy language.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {guides
              .filter((guide) => guide.eyebrow === "Best of 2026")
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((guide) => (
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
        </div>

        <div
          id="gift-guides"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
            Gift guides
          </p>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            Holiday skincare gift ideas
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Last-minute gifts that can still arrive before Christmas, stocking
            stuffers under $15, under-$25 and under-$50 lists, luxury picks,
            gifts for him, plus calm options for sensitive skin and oil-aware
            gifts for acne-prone skin.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {guides
              .filter((guide) => guide.eyebrow === "Gift guide")
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((guide) => (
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
        </div>

        <div
          id="valentines-gifts"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
            Valentine&apos;s Day gifts
          </p>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            Valentine&apos;s Day skincare gift ideas
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Thoughtful skincare for her, for him, couples who share a bathroom
            shelf, and sweet picks that usually land under $30 — same product
            catalog as our holiday guides.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {guides
              .filter((guide) => guide.eyebrow === "Valentine's Day")
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((guide) => (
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
        </div>

        <div
          id="worth-it"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
            Is it worth it?
          </p>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            Honest takes on viral skincare products
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Short verdicts on cult products — who they suit, plain-language
            ingredients, honest cons, and cheaper alternatives linked to our
            dupes and best-of guides. Browse all brand pages on{" "}
            <Link href="/brands" className="font-semibold text-primary-ink hover:underline">
              /brands
            </Link>
            .
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {guides
              .filter((guide) => guide.eyebrow === "Worth it?")
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((guide) => (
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
        </div>

        <div
          id="brand-guides"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
            Brand guides
          </p>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            Best products by brand and concern
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            The Ordinary, CeraVe, La Roche-Posay, Paula&apos;s Choice, COSRX, The
            Inkey List, and a drugstore sensitive map — with affiliate product
            blocks. Full hub:{" "}
            <Link href="/brands" className="font-semibold text-primary-ink hover:underline">
              Brands
            </Link>
            .
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {guides
              .filter((guide) => guide.eyebrow === "Brand guide")
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((guide) => (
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
        </div>

        <div
          id="body-care"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
            Body care
          </p>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            KP, bacne, milia, and more
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Body-focused routines with a see-a-dermatologist section on every
            page, plus links to the quiz, ingredient checker, and routine
            builder.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {guides
              .filter((guide) => guide.eyebrow === "Body care")
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((guide) => (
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
        </div>

        <div
          id="canada"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
            Canada
          </p>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            Shopping skincare in Canada
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Health Canada sunscreen context, drugstore staples with Amazon.ca
            links, and Canadian brands.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {guides
              .filter((guide) => guide.eyebrow === "Canada")
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((guide) => (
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
        </div>

        <div
          id="budget"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
            Budget
          </p>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            Under $25 and under $50 routines
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Skin-type variants for acne-prone, dry, oily, and sensitive skin —
            with links to the quiz and routine builder.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {guides
              .filter((guide) => guide.eyebrow === "Budget")
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((guide) => (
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
        </div>

        <div
          id="audience-routines"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
            Audience routines
          </p>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            Routines by life stage
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Men, teens, 40s, 50s, and a cautious pregnancy outline — short
            AM/PM steps with products we already link. Pregnancy copy is
            general information only; check with your doctor or midwife.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {guides
              .filter((guide) => guide.eyebrow === "Audience")
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((guide) => (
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
        </div>

        <div
          id="by-situation"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
            By situation
          </p>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            Skincare for real-life conditions
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Hard water, humidity, heated apartments, travel, flights, scarf or
            mask friction, plus winter problem guides for chapped lips, cracked
            hands, flaky nose skin, and windburn — short routines that
            cross-link with our winter and barrier guides.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {guides
              .filter((guide) => guide.eyebrow === "By situation")
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((guide) => (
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
        </div>

        <div
          id="sales-guides"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border bg-card p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
            Sales guides
          </p>
          <h2 className="mt-2 text-xl font-bold text-foreground">
            Boxing Day and after-Christmas skincare sales
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Planning guides for Canada and the US — what usually goes on sale,
            what is worth stocking by skin type, and how to spot a real deal.
            Pages update as sales go live.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {guides
              .filter((guide) => guide.eyebrow === "Sales guide")
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((guide) => (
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
        </div>

        <GuidesIndex
          guides={sortedGuides.map((guide) => ({
            slug: guide.slug,
            title: guide.title,
            description: guide.description,
            eyebrow: guide.eyebrow,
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
    </>
  );
}
