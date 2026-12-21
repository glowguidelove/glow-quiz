import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuideRichText from "@/components/GuideRichText";
import GuideVideoEmbed from "@/components/GuideVideoEmbed";
import IngredientPairProducts from "@/components/IngredientPairProducts";
import LeadMagnetCta from "@/components/LeadMagnetCta";
import SourcesBlock from "@/components/SourcesBlock";
import UpdatedDate from "@/components/UpdatedDate";
import { getToolPairVideo } from "@/data/guide-videos";
import { getPairDates } from "@/data/page-dates";
import { SITE_CONTENT_UPDATED } from "@/lib/content-dates";
import {
  DISCLAIMER,
  VERDICT_LABELS,
  buildPairFaqs,
  getAllSeoPairs,
  getProductRecommendations,
  getRelatedGuides,
  getSeoPair,
  pairDisplayNames,
  resolveConflict,
} from "@/lib/ingredient-checker";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

interface PairPageProps {
  params: Promise<{ pair: string }>;
}

const verdictStyles = {
  fine: {
    badge: "bg-sage-light text-sage",
    panel: "border-sage/40 bg-sage-light/30",
  },
  caution: {
    badge: "bg-accent-light text-accent",
    panel: "border-accent/40 bg-accent-light/40",
  },
  avoid: {
    badge: "bg-primary-light text-primary-dark",
    panel: "border-primary/40 bg-primary-light/30",
  },
} as const;

export function generateStaticParams() {
  return getAllSeoPairs().map((page) => ({ pair: page.slug }));
}

export async function generateMetadata({
  params,
}: PairPageProps): Promise<Metadata> {
  const { pair } = await params;
  const page = getSeoPair(pair);
  if (!page) return { title: "Ingredient pair — GlowGuide" };

  const { aName, bName } = pairDisplayNames(page);
  const title = `Can you use ${aName} with ${bName}?`;
  const description =
    page.intro?.slice(0, 155) ??
    `Plain-English answer: how to combine ${aName} and ${bName} in a skincare routine — verdict, timing tips, and when to alternate AM/PM.`;

  return {
    title: `${title} — GlowGuide`,
    description,
    alternates: {
      canonical: `${SITE}/tools/ingredient-checker/${page.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${SITE}/tools/ingredient-checker/${page.slug}`,
      siteName: "GlowGuide",
    },
  };
}

export default async function IngredientPairPage({ params }: PairPageProps) {
  const { pair } = await params;
  const page = getSeoPair(pair);
  if (!page) notFound();

  const conflict = resolveConflict(page.a, page.b);
  if (!conflict) notFound();

  const { aName, bName } = pairDisplayNames(page);
  const faqs = buildPairFaqs(page, conflict);
  const guides = getRelatedGuides(page);
  const products = getProductRecommendations(page);
  const styles = verdictStyles[conflict.verdict];
  const otherPairs = getAllSeoPairs()
    .filter((p) => p.slug !== page.slug)
    .slice(0, 6);
  const pairVideo = getToolPairVideo(page.slug);
  const dates = getPairDates(page.slug);
  const published = dates?.published ?? SITE_CONTENT_UPDATED;
  const reviewed = dates?.reviewed;
  const sections = page.sections ?? [];
  const sources = page.sources ?? [];

  return (
    <article className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/tools/ingredient-checker"
          className="text-sm text-muted hover:text-primary-ink transition-colors"
        >
          &larr; Ingredient checker
        </Link>
        <p className="mt-6 text-sm font-semibold text-primary-ink">
          Ingredient pair guide
        </p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight leading-tight">
          Can you use {aName} with {bName}?
        </h1>
        <UpdatedDate published={published} reviewed={reviewed} />
        {page.intro ? (
          <GuideRichText
            text={page.intro}
            className="mt-4 text-lg text-foreground/80 leading-relaxed"
          />
        ) : (
          <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
            A conservative, plain-English take on combining {aName} and {bName}{" "}
            in the same skincare routine.
          </p>
        )}

        {pairVideo && <GuideVideoEmbed video={pairVideo} />}

        <div
          className={`mt-8 p-6 rounded-2xl border ${styles.panel} animate-fade-in`}
        >
          <div className="flex flex-wrap items-center gap-3 justify-between">
            <h2 className="text-xl font-bold text-foreground">Verdict</h2>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${styles.badge}`}
            >
              {VERDICT_LABELS[conflict.verdict]}
            </span>
          </div>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            {conflict.reason}
          </p>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            <span className="font-semibold text-foreground">
              Suggested order / timing:{" "}
            </span>
            {conflict.routineTip}
          </p>
        </div>

        {sections.length > 0 && (
          <div className="mt-12 space-y-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold text-foreground">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <GuideRichText
                      key={paragraph.slice(0, 48)}
                      text={paragraph}
                      className="text-foreground/80 leading-relaxed"
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            }),
          }}
        />

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">FAQ</h2>
          <div className="mt-5 space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-5 rounded-2xl border border-border bg-card"
              >
                <h3 className="font-bold text-foreground">{faq.question}</h3>
                <GuideRichText
                  text={faq.answer}
                  className="mt-2 text-sm text-foreground/80 leading-relaxed"
                />
              </div>
            ))}
          </div>
        </section>

        <IngredientPairProducts recommendations={products} />

        {guides.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-foreground">
              Related GlowGuide reads
            </h2>
            <div className="mt-5 flex flex-col gap-3">
              {guides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="block p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors"
                >
                  <h3 className="font-bold text-foreground">{guide.title}</h3>
                  <p className="mt-1 text-sm text-muted line-clamp-2">
                    {guide.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {sources.length > 0 && <SourcesBlock sources={sources} />}

        <section className="mt-12 p-6 rounded-2xl bg-primary-light/40 text-center">
          <h2 className="text-xl font-bold text-foreground">
            Build a routine around your skin — not just one pair
          </h2>
          <p className="mt-2 text-sm text-foreground/70">
            Take the free quiz for a matched product list.
          </p>
          <Link
            href="/quiz"
            className="mt-5 inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the quiz
          </Link>
        </section>

        <LeadMagnetCta href="/quiz" compact />

        <section className="mt-12">
          <h2 className="text-xl font-bold text-foreground">More pair checks</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {otherPairs.map((other) => {
              const names = pairDisplayNames(other);
              return (
                <li key={other.slug}>
                  <Link
                    href={`/tools/ingredient-checker/${other.slug}`}
                    className="block p-4 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors text-sm font-medium text-foreground"
                  >
                    {names.aName} + {names.bName}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/tools/ingredient-checker"
            className="mt-5 inline-flex text-sm font-semibold text-primary-ink hover:underline"
          >
            Open the interactive checker →
          </Link>
        </section>

        <p className="mt-8 text-xs text-muted leading-relaxed">{DISCLAIMER}</p>
      </div>
    </article>
  );
}
