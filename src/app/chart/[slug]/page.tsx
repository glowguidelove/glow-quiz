import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import RoutineChartGate from "@/components/RoutineChartGate";
import {
  CONCERN_LABELS,
  SKIN_TYPE_LABELS,
  allResultSlugs,
  parseResultSlug,
} from "@/lib/share-result";

interface ChartPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return allResultSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ChartPageProps): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseResultSlug(slug);
  if (!parsed) {
    return {
      title: "Routine chart — GlowGuide",
      robots: { index: false, follow: false },
    };
  }

  const skin = SKIN_TYPE_LABELS[parsed.skinType];
  const concern = CONCERN_LABELS[parsed.concern];

  return {
    title: `${skin} · ${concern} routine chart — GlowGuide`,
    description: `Personalized printable AM/PM skincare chart for ${skin.toLowerCase()} skin focused on ${concern.toLowerCase()}. Unlock after the GlowGuide quiz and email capture.`,
    robots: {
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    },
  };
}

export default async function ChartPage({ params }: ChartPageProps) {
  const { slug } = await params;
  if (!parseResultSlug(slug)) notFound();

  return (
    <Suspense
      fallback={
        <p className="text-center text-sm text-muted py-16">Loading chart…</p>
      }
    >
      <RoutineChartGate slug={slug} />
    </Suspense>
  );
}
