import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuideEmailSignup from "@/components/GuideEmailSignup";
import GuideRichText from "@/components/GuideRichText";
import GuideSectionTable from "@/components/GuideSectionTable";
import GuideVideoEmbed from "@/components/GuideVideoEmbed";
import JsonLd from "@/components/JsonLd";
import LeadMagnetCta from "@/components/LeadMagnetCta";
import QuickAnswerBox from "@/components/QuickAnswerBox";
import QuickPicksTable from "@/components/QuickPicksTable";
import ShopThisRoutine from "@/components/ShopThisRoutine";
import SolviCta from "@/components/SolviCta";
import SourcesBlock from "@/components/SourcesBlock";
import UpdatedDate from "@/components/UpdatedDate";
import { getGuideVideo } from "@/data/guide-videos";
import { getGuide, guides, type Guide } from "@/data/guides";
import { getQuickAnswer } from "@/data/quick-answers";
import { getShopBoxProducts } from "@/data/shop-boxes";
import { SITE_CONTENT_UPDATED } from "@/lib/content-dates";
import {
  articleSchema,
  breadcrumbListSchema,
  faqPageSchema,
  itemListSchema,
} from "@/lib/schema";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

const ITEM_LIST_EYEBROWS = new Set([
  "Best of 2026",
  "Gift guide",
  "Valentine's Day",
  "Brand guide",
  "Canada",
  "Budget",
]);

function guideItemList(
  guide: Guide,
  shopProducts: ReturnType<typeof getShopBoxProducts>,
) {
  if (!ITEM_LIST_EYEBROWS.has(guide.eyebrow)) return null;
  const picks = guide.quickPicks?.length
    ? guide.quickPicks
    : (shopProducts ?? []);
  const productItems = picks.map((pick) => ({
    name: `${pick.brand} ${pick.name}`,
    url: `/guides/${guide.slug}`,
  }));
  if (productItems.length > 0) {
    return itemListSchema({
      name: guide.title,
      description: guide.description,
      items: productItems,
    });
  }
  const linked =
    guide.relatedGuides?.map((related) => ({
      name: related.label,
      url: `/guides/${related.slug}`,
    })) ?? [];
  return itemListSchema({
    name: guide.title,
    description: guide.description,
    items: linked,
  });
}

/** Guides where a Solvi second-opinion CTA is relevant — keep this short. */
const SOLVI_GUIDE_SLUGS = new Set([
  "combination-skin-routine",
  "acne-skincare-routine",
  "dark-spots-routine",
  "anti-aging-skincare-routine",
  "fragrance-free-skincare-routine-for-sensitive-skin",
  "how-to-calm-irritated-red-skin",
  "best-moisturizer-for-rosacea-prone-skin",
  "how-to-fix-dull-skin",
  "how-to-control-an-oily-t-zone",
  "niacinamide-for-oily-skin-and-pores",
]);

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide — GlowGuide" };

  const title = `${guide.title} — GlowGuide`;
  return {
    title,
    description: guide.description,
    alternates: { canonical: `${SITE}/guides/${guide.slug}` },
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: "article",
      url: `${SITE}/guides/${guide.slug}`,
      siteName: "GlowGuide",
      images: [
        {
          url: `${SITE}/guides/${guide.slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: guide.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const shopProducts = getShopBoxProducts(guide.slug);
  const path = `/guides/${guide.slug}`;
  const quickAnswer = getQuickAnswer(guide.slug);
  const guideVideo = getGuideVideo(guide.slug);
  const published = guide.published ?? SITE_CONTENT_UPDATED;
  const reviewed = guide.reviewed;
  const dateModified = reviewed ?? published;

  return (
    <article className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <JsonLd
          data={[
            articleSchema({
              headline: guide.title,
              description: guide.description,
              path,
              imagePath: `/guides/${guide.slug}/opengraph-image`,
              datePublished: published,
              dateModified,
              citations: guide.sources,
            }),
            breadcrumbListSchema([
              { name: "Home", path: "/" },
              { name: "Guides", path: "/guides" },
              { name: guide.title, path },
            ]),
            faqPageSchema(guide.faqs ?? []),
            guideItemList(guide, shopProducts),
          ]}
        />
        <Link
          href="/guides"
          className="text-sm text-muted hover:text-primary-ink underline-offset-2 hover:underline transition-colors"
        >
          &larr; All guides
        </Link>
        <p className="mt-6 text-sm font-semibold text-primary-ink">{guide.eyebrow}</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight leading-tight">
          {guide.title}
        </h1>
        <p className="mt-3 text-sm text-muted">
          By the{" "}
          <span className="font-semibold text-foreground">GlowGuide</span> team
        </p>
        <UpdatedDate published={published} reviewed={reviewed} />
        {quickAnswer && <QuickAnswerBox answer={quickAnswer} />}
        <GuideRichText
          text={guide.intro}
          className="mt-5 text-lg text-foreground/80 leading-relaxed"
        />
        {guideVideo && <GuideVideoEmbed video={guideVideo} />}
        {/* One product list only — prefer shop box; else quick picks table */}
        {shopProducts && shopProducts.length > 0 ? (
          <ShopThisRoutine
            products={shopProducts}
            title={
              guide.eyebrow === "Worth it?"
                ? "Shop this product"
                : guide.quickPicks && guide.quickPicks.length > 0
                  ? "Editor picks to shop"
                  : "Shop this routine"
            }
          />
        ) : guide.quickPicks && guide.quickPicks.length > 0 ? (
          <QuickPicksTable picks={guide.quickPicks} />
        ) : null}
        <div className="relative mt-10 w-full max-w-sm aspect-[2/3]">
          <Image
            src={`/pins/${guide.slug}.png`}
            alt={`Pinterest graphic for ${guide.title}: skincare tip card with GlowGuide branding`}
            fill
            sizes="(max-width: 640px) 90vw, 384px"
            className="rounded-2xl object-cover"
            loading="lazy"
          />
        </div>
        <a
          href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(`${SITE}/guides/${guide.slug}`)}&media=${encodeURIComponent(`${SITE}/pins/${guide.slug}.png`)}&description=${encodeURIComponent(`${guide.title}. Take the free GlowGuide quiz.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex text-sm font-semibold text-primary-ink underline underline-offset-2"
        >
          Save this guide on Pinterest
        </a>
        {guide.slug !== "skincare-routine-order" && (
          <p className="mt-4 text-foreground/80 leading-relaxed">
            The steps only work in the right order.{" "}
            <Link
              href="/guides/skincare-routine-order"
              className="font-semibold text-primary-ink hover:underline"
            >
              See what to apply first
            </Link>
            .
          </p>
        )}

        <div className="mt-10 space-y-8">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold text-foreground">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <GuideRichText
                    key={paragraph}
                    text={paragraph}
                    className="text-foreground/80 leading-relaxed"
                  />
                ))}
              </div>
              {section.table ? (
                <GuideSectionTable table={section.table} />
              ) : null}
            </section>
          ))}
        </div>

        {guide.relatedGuides && guide.relatedGuides.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-foreground">
              Related guides
            </h2>
            <p className="mt-2 text-sm text-muted">
              More reading matched to the same skin concern.
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {guide.relatedGuides.map((related) => (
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

        {guide.faqs && guide.faqs.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-foreground">
              Frequently asked questions
            </h2>
            <div className="mt-5 space-y-5">
              {guide.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-semibold text-foreground">
                    {faq.question}
                  </h3>
                  <p className="mt-1.5 text-foreground/80 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {guide.sources && guide.sources.length > 0 && (
          <SourcesBlock sources={guide.sources} />
        )}

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">
            Routines you can shop
          </h2>
          <p className="mt-2 text-sm text-muted">
            These are affiliate links on the next page. The price you pay is
            the same either way.
          </p>
          <div className="mt-5 flex flex-col gap-4">
            {guide.routines.map((routine) => (
              <Link
                key={routine.id}
                href={`/routines/${routine.id}`}
                className="block p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors"
              >
                <h3 className="font-bold text-foreground">{routine.title}</h3>
                <p className="mt-1 text-sm text-muted">{routine.blurb}</p>
                <p className="mt-3 text-sm font-semibold text-primary-ink">
                  See the products →
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 p-6 rounded-2xl bg-primary-light/40 text-center">
          <h2 className="text-xl font-bold text-foreground">
            Not sure which one fits?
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

        <GuideEmailSignup
          guideSlug={guide.slug}
          fallbackRoutineId={guide.routines[0]?.id ?? "any-any-budget"}
        />

        {SOLVI_GUIDE_SLUGS.has(guide.slug) && (
          <SolviCta page={`/guides/${guide.slug}`} compact />
        )}

        <p className="mt-8 text-xs text-muted leading-relaxed">
          General information, not a diagnosis or a personal treatment plan.
          See a dermatologist for anything painful, spreading, or not improving.
          Read{" "}
          <Link
            href="/how-we-pick"
            className="underline underline-offset-2 hover:text-primary-ink"
          >
            how we pick
          </Link>
          , our{" "}
          <Link
            href="/terms"
            className="underline underline-offset-2 hover:text-primary-ink"
          >
            medical disclaimer
          </Link>
          , and the{" "}
          <Link
            href="/affiliate-disclosure"
            className="underline underline-offset-2 hover:text-primary-ink"
          >
            affiliate disclosure
          </Link>
          .
        </p>
      </div>
    </article>
  );
}
