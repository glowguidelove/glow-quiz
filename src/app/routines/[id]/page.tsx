import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ResultsDisplay from "@/components/ResultsDisplay";
import { routineProfiles } from "@/data/products";
import { getRoutineById } from "@/lib/scoring";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://glowguide.love";

interface RoutinePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return routineProfiles.map((routine) => ({ id: routine.id }));
}

export async function generateMetadata({
  params,
}: RoutinePageProps): Promise<Metadata> {
  const { id } = await params;
  const routine = getRoutineById(id);
  if (!routine) return { title: "Routine — GlowGuide" };

  const title = `${routine.title}: ${routine.subtitle}`;
  const description = routine.description;

  return {
    title,
    description,
    alternates: { canonical: `${SITE}/routines/${routine.id}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${SITE}/routines/${routine.id}`,
      siteName: "GlowGuide",
      images: [
        {
          url: `${SITE}/pins/${routine.id}.png`,
          width: 1000,
          height: 1500,
          alt: title,
        },
      ],
    },
  };
}

export default async function RoutinePage({ params }: RoutinePageProps) {
  const { id } = await params;
  const routine = getRoutineById(id);
  if (!routine) notFound();

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 pb-2">
        <Link
          href="/routines"
          className="text-sm text-muted hover:text-primary transition-colors"
        >
          &larr; All routines
        </Link>
        <img
          src={`/pins/${routine.id}.png`}
          alt={`${routine.title}: ${routine.subtitle}`}
          width={1000}
          height={1500}
          className="mt-6 w-full max-w-sm rounded-2xl"
        />
      </div>
      <ResultsDisplay routine={routine} />
    </section>
  );
}
