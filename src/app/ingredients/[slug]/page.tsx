import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuideRichText from "@/components/GuideRichText";
import JsonLd from "@/components/JsonLd";
import LeadMagnetCta from "@/components/LeadMagnetCta";
import ShopThisRoutine from "@/components/ShopThisRoutine";
import SourcesBlock from "@/components/SourcesBlock";
import UpdatedDate from "@/components/UpdatedDate";
import {
  INGREDIENT_GLOSSARY_DISCLOSURE,
} from "@/data/ingredient-glossary";
import { DISCLAIMER, VERDICT_LABELS } from "@/lib/ingredient-checker";
import { getIngredientDates } from "@/data/page-dates";
import {
  getAllIngredientGlossary,
  getGlossaryConflicts,
  getGlossaryPairLinks,
  getGlossaryRelatedDupes,
  getGlossaryRelatedGuides,
  getIngredientGlossary,
  glossaryPath,
  glossarySlugForCheckerId,
} from "@/lib/ingredient-glossary";
import { SITE_CONTENT_UPDATED } from "@/lib/content-dates";
import {
  articleSchema,
  breadcrumbListSchema,
  faqPageSchema,
} from "@/lib/schema";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllIngredientGlossary().map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getIngredientGlossary(slug);
  if (!entry) return { title: "Ingredient — GlowGuide" };

  const title = `${entry.name}: benefits, use & pairings | GlowGuide`;
  const description = entry.summary;

  return {
    title,
    description,
    alternates: { canonical: `${SITE}${glossaryPath(entry.slug)}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${SITE}${glossaryPath(entry.slug)}`,
      siteName: "GlowGuide",
      images: [
        {
          url: `${SITE}/ingredients/${entry.slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: entry.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function IngredientGlossaryPage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getIngredientGlossary(slug);
  if (!entry) notFound();

  const path = glossaryPath(entry.slug);
  const conflicts = getGlossaryConflicts(entry);
  const pairLinks = getGlossaryPairLinks(entry);
  const relatedGuides = getGlossaryRelatedGuides(entry);
  const relatedDupes = getGlossaryRelatedDupes(entry);
  const headline = `${entry.name}: benefits, use & pairings`;
  const dates = getIngredientDates(entry.slug);
  const published = dates?.published ?? SITE_CONTENT_UPDATED;
  const reviewed = dates?.reviewed;
  const dateModified = reviewed ?? published;

  return (
    <article className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <JsonLd
          data={[
            articleSchema({
              headline,
              description: entry.summary,
              path,
              imagePath: `/ingredients/${entry.slug}/opengraph-image`,
              datePublished: published,
              dateModified,
            }),
            breadcrumbListSchema([
              { name: "Home", path: "/" },
              { name: "Ingredients", path: "/ingredients" },
              { name: entry.name, path },
            ]),
            faqPageSchema(entry.faqs),
          ]}
        />

        <Link
          href="/ingredients"
          className="text-sm text-muted hover:text-primary-ink underline-offset-2 hover:underline transition-colors"
        >
          &larr; All ingredients
        </Link>

        <p className="mt-6 text-sm font-semibold text-primary-ink">
          Ingredient glossary
        </p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight leading-tight">
          {entry.name}
        </h1>
        <p className="mt-3 text-sm text-muted">
          By the{" "}
          <span className="font-semibold text-foreground">GlowGuide</span> team
        </p>
        <UpdatedDate published={published} reviewed={reviewed} />
        {entry.alsoKnownAs.length > 0 && (
          <p className="mt-2 text-sm text-muted">
            Also known as: {entry.alsoKnownAs.join(", ")}
          </p>
        )}

        <p className="mt-5 text-lg text-foreground/80 leading-relaxed">
          {entry.summary}
        </p>

        {entry.comparisonNote ? (
          <aside className="mt-6 p-5 rounded-2xl border border-border bg-card">
            <h2 className="text-lg font-bold text-foreground">
              How this compares
            </h2>
            <GuideRichText
              text={entry.comparisonNote}
              className="mt-2 text-sm text-foreground/80 leading-relaxed"
            />
          </aside>
        ) : null}

        {entry.quickPicks.length > 0 && (
          <ShopThisRoutine
            products={entry.quickPicks}
            title={`Shop ${entry.name} picks`}
          />
        )}

        <div className="relative mt-10 w-full max-w-sm aspect-[2/3]">
          <Image
            src={`/pins/${entry.slug}.png`}
            alt={`Pinterest graphic explaining ${entry.name}: ingredient tip card with GlowGuide branding`}
            fill
            sizes="(max-width: 640px) 90vw, 384px"
            className="rounded-2xl object-cover"
            loading="lazy"
          />
        </div>

        <a
          href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(`${SITE}${path}`)}&media=${encodeURIComponent(`${SITE}/pins/${entry.slug}.png`)}&description=${encodeURIComponent(`${entry.name} explained. Take the free GlowGuide quiz.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex text-sm font-semibold text-primary-ink underline underline-offset-2"
        >
          Save this guide on Pinterest
        </a>

        <div className="mt-10 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-foreground">Benefits</h2>
            <ul className="mt-3 list-disc pl-5 space-y-2 text-foreground/80 leading-relaxed">
              {entry.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">
              Who it tends to suit
            </h2>
            <p className="mt-3 text-foreground/80 leading-relaxed">
              {entry.suits}
            </p>
            <p className="mt-3 text-foreground/80 leading-relaxed">
              <span className="font-semibold text-foreground">Caution: </span>
              {entry.caution}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">How to use it</h2>
            <dl className="mt-3 space-y-3 text-foreground/80 leading-relaxed">
              <div>
                <dt className="font-semibold text-foreground">Timing</dt>
                <dd className="mt-1">{entry.howToUse.timing}</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Strength</dt>
                <dd className="mt-1">{entry.howToUse.strength}</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Tips</dt>
                <dd className="mt-1">{entry.howToUse.tips}</dd>
              </div>
            </dl>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">
              What not to mix it with
            </h2>
            <p className="mt-3 text-sm text-muted leading-relaxed">
              Rules below come from the{" "}
              <Link
                href="/tools/ingredient-checker"
                className="font-semibold text-primary-ink hover:underline"
              >
                GlowGuide ingredient checker
              </Link>
              . Introduce one new active at a time.
            </p>
            {conflicts.length === 0 ? (
              <p className="mt-4 text-foreground/80 leading-relaxed">
                No strong “avoid layering” pairing stands out for this
                ingredient in our checker. Still keep SPF in the morning and
                avoid stacking every strong active on the same night.
              </p>
            ) : (
              <ul className="mt-5 space-y-4">
                {conflicts.map((result) => {
                  const other =
                    entry.checkerIds.includes(result.a.id) ? result.b : result.a;
                  const otherGlossary = glossarySlugForCheckerId(other.id);
                  return (
                    <li
                      key={`${result.a.id}-${result.b.id}`}
                      className="p-4 rounded-2xl border border-border bg-card"
                    >
                      <div className="flex flex-wrap items-center gap-2 justify-between">
                        <p className="font-semibold text-foreground">
                          {entry.name} +{" "}
                          {otherGlossary ? (
                            <Link
                              href={glossaryPath(otherGlossary)}
                              className="text-primary-ink hover:underline"
                            >
                              {other.shortName}
                            </Link>
                          ) : (
                            other.shortName
                          )}
                        </p>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary-light text-primary-dark">
                          {VERDICT_LABELS[result.verdict]}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
                        {result.reason}
                      </p>
                      <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
                        <span className="font-semibold text-foreground">
                          Routine tip:{" "}
                        </span>
                        {result.routineTip}
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
            {pairLinks.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-3">
                {pairLinks.map((pair) => (
                  <li key={pair.slug}>
                    <Link
                      href={pair.href}
                      className="text-sm font-semibold text-primary-ink hover:underline"
                    >
                      Pair guide: {pair.slug.replace(/-/g, " ")} →
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">Side effects</h2>
            <p className="mt-3 text-foreground/80 leading-relaxed">
              {entry.sideEffects}
            </p>
          </section>

          <section className="p-5 rounded-2xl border border-border bg-accent-light/30">
            <h2 className="text-xl font-bold text-foreground">
              Pregnancy &amp; nursing note
            </h2>
            <p className="mt-3 text-foreground/80 leading-relaxed">
              {entry.pregnancyNote}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground">
              Frequently asked questions
            </h2>
            <dl className="mt-5 space-y-5">
              {entry.faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="font-semibold text-foreground">
                    {faq.question}
                  </dt>
                  <dd className="mt-2 text-foreground/80 leading-relaxed">
                    <GuideRichText text={faq.answer} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {entry.sources && entry.sources.length > 0 ? (
            <SourcesBlock sources={entry.sources} className="mt-0" />
          ) : null}

          {(relatedGuides.length > 0 || relatedDupes.length > 0) && (
            <section>
              <h2 className="text-2xl font-bold text-foreground">
                Related reading
              </h2>
              <ul className="mt-4 space-y-2">
                {relatedGuides.map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="font-medium text-primary-ink hover:underline"
                    >
                      {guide.label}
                    </Link>
                  </li>
                ))}
                {relatedDupes.map((dupe) => (
                  <li key={dupe.slug}>
                    <Link
                      href={`/dupes/${dupe.slug}`}
                      className="font-medium text-primary-ink hover:underline"
                    >
                      {dupe.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/tools/ingredient-checker"
                    className="font-medium text-primary-ink hover:underline"
                  >
                    Ingredient conflict checker
                  </Link>
                </li>
                <li>
                  <Link
                    href="/quiz"
                    className="font-medium text-primary-ink hover:underline"
                  >
                    Take the GlowGuide quiz
                  </Link>
                </li>
              </ul>
            </section>
          )}
        </div>

        <section className="mt-12 p-6 rounded-2xl bg-primary-light/40 text-center">
          <h2 className="text-xl font-bold text-foreground">
            Build a routine around this ingredient
          </h2>
          <p className="mt-2 text-sm text-foreground/70">
            Seven questions. Matched products on the next screen.
          </p>
          <Link
            href="/quiz"
            className="mt-5 inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the quiz
          </Link>
        </section>

        <LeadMagnetCta href="/quiz" compact />

        <p className="mt-8 text-xs text-muted leading-relaxed">
          {INGREDIENT_GLOSSARY_DISCLOSURE}{" "}
          <Link
            href="/affiliate-disclosure"
            className="underline underline-offset-2 hover:text-primary-ink"
          >
            Full affiliate disclosure
          </Link>
          .
        </p>
        <p className="mt-3 text-xs text-muted leading-relaxed">{DISCLAIMER}</p>
      </div>
    </article>
  );
}
