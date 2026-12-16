import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuideRichText from "@/components/GuideRichText";
import GuideSectionTable from "@/components/GuideSectionTable";
import JsonLd from "@/components/JsonLd";
import LeadMagnetCta from "@/components/LeadMagnetCta";
import SourcesBlock from "@/components/SourcesBlock";
import UpdatedDate from "@/components/UpdatedDate";
import { dupes, getDupe } from "@/data/dupes";
import { getDupeDates } from "@/data/page-dates";
import { SITE_CONTENT_UPDATED } from "@/lib/content-dates";
import {
  articleSchema,
  breadcrumbListSchema,
  faqPageSchema,
} from "@/lib/schema";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

interface DupePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return dupes.map((dupe) => ({ slug: dupe.slug }));
}

export async function generateMetadata({
  params,
}: DupePageProps): Promise<Metadata> {
  const { slug } = await params;
  const dupe = getDupe(slug);
  if (!dupe) return { title: "Dupe — GlowGuide" };

  return {
    title: `${dupe.title} — GlowGuide`,
    description: dupe.description,
    alternates: { canonical: `${SITE}/dupes/${dupe.slug}` },
    openGraph: {
      title: dupe.title,
      description: dupe.description,
      type: "article",
      url: `${SITE}/dupes/${dupe.slug}`,
      siteName: "GlowGuide",
      images: [
        {
          url: `${SITE}/pins/${dupe.slug}.png`,
          width: 1000,
          height: 1500,
          alt: dupe.title,
        },
      ],
    },
  };
}

export default async function DupeDetailPage({ params }: DupePageProps) {
  const { slug } = await params;
  const dupe = getDupe(slug);
  if (!dupe) notFound();

  const path = `/dupes/${dupe.slug}`;
  const dates = getDupeDates(dupe.slug);
  const published = dates?.published ?? SITE_CONTENT_UPDATED;
  const reviewed = dates?.reviewed;
  const dateModified = reviewed ?? published;

  return (
    <article className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <JsonLd
          data={[
            articleSchema({
              headline: dupe.title,
              description: dupe.description,
              path,
              imagePath: `/pins/${dupe.slug}.png`,
              datePublished: published,
              dateModified,
              citations: dupe.sources,
            }),
            breadcrumbListSchema([
              { name: "Home", path: "/" },
              { name: "Dupes", path: "/dupes" },
              { name: dupe.title, path },
            ]),
            faqPageSchema(dupe.faqs),
          ]}
        />
        <Link
          href="/dupes"
          className="text-sm text-muted hover:text-primary-ink transition-colors"
        >
          &larr; All dupes
        </Link>
        <p className="mt-6 text-sm font-semibold text-primary-ink">{dupe.eyebrow}</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight leading-tight">
          {dupe.title}
        </h1>
        <p className="mt-3 text-sm text-muted">
          By the{" "}
          <span className="font-semibold text-foreground">GlowGuide</span> team
        </p>
        <UpdatedDate published={published} reviewed={reviewed} />
        <p className="mt-2 text-sm text-muted">
          Comparing:{" "}
          <span className="font-medium text-foreground">{dupe.originalName}</span>
        </p>
        <img
          src={`/pins/${dupe.slug}.png`}
          alt={`Pinterest graphic for ${dupe.title}: cheaper alternatives to ${dupe.originalName}`}
          width={1000}
          height={1500}
          className="mt-8 w-full max-w-sm rounded-2xl"
        />
        <GuideRichText
          text={dupe.intro}
          className="mt-5 text-lg text-foreground/80 leading-relaxed"
        />
        <a
          href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(`${SITE}/dupes/${dupe.slug}`)}&media=${encodeURIComponent(`${SITE}/pins/${dupe.slug}.png`)}&description=${encodeURIComponent(`${dupe.title}. Take the free GlowGuide quiz.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex text-sm font-semibold text-primary-ink hover:underline"
        >
          Save this dupe on Pinterest
        </a>

        <div className="mt-10 space-y-8">
          {dupe.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold text-foreground">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <GuideRichText
                    key={paragraph.slice(0, 80)}
                    text={paragraph}
                    className="text-foreground/80 leading-relaxed"
                  />
                ))}
              </div>
              {section.table ? <GuideSectionTable table={section.table} /> : null}
            </section>
          ))}
        </div>

        {dupe.sources && dupe.sources.length > 0 && (
          <SourcesBlock sources={dupe.sources} />
        )}

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">
            Frequently asked questions
          </h2>
          <div className="mt-5 space-y-5">
            {dupe.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="text-lg font-semibold text-foreground">
                  {faq.question}
                </h3>
                <p className="mt-2 text-foreground/80 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {dupe.relatedDupes.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-foreground">Related dupes</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {dupe.relatedDupes.map((related) => (
                <li key={related.slug}>
                  <Link
                    href={`/dupes/${related.slug}`}
                    className="font-semibold text-primary-ink hover:underline"
                  >
                    {related.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {dupe.relatedGuides.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-foreground">
              Related guides
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {dupe.relatedGuides.map((related) => (
                <li key={related.slug}>
                  <Link
                    href={`/guides/${related.slug}`}
                    className="font-semibold text-primary-ink hover:underline"
                  >
                    {related.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-12 rounded-2xl bg-card border border-border p-6 text-center">
          <h2 className="text-xl font-bold text-foreground">
            Want a full routine, not one bottle?
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Take the free quiz and get a matched cleanser, treatment,
            moisturizer, and SPF list.
          </p>
          <Link
            href="/quiz"
            className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the 60-second quiz
          </Link>
        </div>

        <div className="mt-8">
          <LeadMagnetCta />
        </div>
      </div>
    </article>
  );
}
