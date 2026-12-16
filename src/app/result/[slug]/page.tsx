import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CONCERN_LABELS,
  SKIN_TYPE_LABELS,
  allResultSlugs,
  parseResultSlug,
  resultCardCopy,
  resultOgImagePath,
} from "@/lib/share-result";
import { siteOrigin } from "@/lib/site";

interface ResultPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return allResultSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ResultPageProps): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseResultSlug(slug);
  if (!parsed) return { title: "Quiz result — GlowGuide" };

  const { headline, subhead } = resultCardCopy(
    parsed.skinType,
    parsed.concern,
  );
  const origin = siteOrigin();
  const url = `${origin}/result/${parsed.slug}`;
  const og = `${origin}${resultOgImagePath(parsed.skinType, parsed.concern)}`;

  return {
    title: `${headline} — GlowGuide`,
    description: subhead,
    robots: { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: {
      title: headline,
      description: subhead,
      url,
      siteName: "GlowGuide",
      type: "website",
      images: [
        {
          url: og,
          width: 1200,
          height: 630,
          alt: headline,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: headline,
      description: subhead,
      images: [og],
    },
  };
}

export default async function SharedResultPage({ params }: ResultPageProps) {
  const { slug } = await params;
  const parsed = parseResultSlug(slug);
  if (!parsed) notFound();

  const skinLabel = SKIN_TYPE_LABELS[parsed.skinType];
  const concernLabel = CONCERN_LABELS[parsed.concern];
  const { headline, subhead } = resultCardCopy(
    parsed.skinType,
    parsed.concern,
  );

  return (
    <section className="py-14 sm:py-20 px-4">
      <div className="max-w-lg mx-auto text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary-ink">
          Shared GlowGuide result
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground tracking-tight leading-tight">
          {headline}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
          {subhead} This page only shows skin type and concern — never a name,
          email, or answers that identify a person.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 text-left">
          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Skin type
            </p>
            <p className="mt-1 text-lg font-bold text-foreground">{skinLabel}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Main concern
            </p>
            <p className="mt-1 text-lg font-bold text-foreground">
              {concernLabel}
            </p>
          </div>
        </div>

        <Link
          href="/quiz"
          className="mt-10 inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 rounded-xl bg-primary text-white text-base font-semibold hover:bg-primary-dark transition-colors"
        >
          Take the free skin quiz
        </Link>
        <p className="mt-3 text-sm text-muted">
          Sixty seconds. Free product matches for your skin.
        </p>

        <p className="mt-10 text-xs text-muted">
          General information, not a diagnosis.{" "}
          <Link href="/routines" className="text-primary-ink hover:underline">
            Browse routines
          </Link>{" "}
          or{" "}
          <Link href="/guides" className="text-primary-ink hover:underline">
            read guides
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
