import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ResultsDisplay from "@/components/ResultsDisplay";
import UpdatedDate from "@/components/UpdatedDate";
import { getRoutineDates } from "@/data/page-dates";
import { routineProfiles } from "@/data/products";
import { routineRelatedGuides } from "@/data/routine-related-guides";
import { SITE_CONTENT_UPDATED } from "@/lib/content-dates";
import { breadcrumbListSchema } from "@/lib/schema";
import { getRoutineById } from "@/lib/scoring";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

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
    // Quiz/tool output pages — keep live for users, do not index as thin SEO pages.
    robots: { index: false, follow: true },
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

  const relatedGuides = routineRelatedGuides[routine.id] ?? [];
  const path = `/routines/${routine.id}`;
  const crumbName = `${routine.title}: ${routine.subtitle}`;
  const dates = getRoutineDates(routine.id);
  const published = dates?.published ?? SITE_CONTENT_UPDATED;
  const reviewed = dates?.reviewed;

  return (
    <section className="py-12 sm:py-16">
      <JsonLd
        data={[
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: "Routines", path: "/routines" },
            { name: crumbName, path },
          ]),
        ]}
      />
      <div className="max-w-3xl mx-auto px-4 pb-2">
        <Link
          href="/routines"
          className="text-sm text-muted hover:text-primary-ink transition-colors"
        >
          &larr; All routines
        </Link>
        <UpdatedDate
          published={published}
          reviewed={reviewed}
          className="mt-4 text-sm text-muted"
        />
        <img
          src={`/pins/${routine.id}.png`}
          alt={`Pinterest graphic for ${routine.title}: ${routine.subtitle}`}
          width={1000}
          height={1500}
          className="mt-6 w-full max-w-sm rounded-2xl"
        />
      </div>
      <ResultsDisplay routine={routine} />
      {relatedGuides.length > 0 && (
        <div className="max-w-3xl mx-auto px-4 mt-10 pb-8">
          <h2 className="text-xl font-bold text-foreground">Related guides</h2>
          <p className="mt-2 text-sm text-muted">
            Short reads that match this routine&apos;s skin concerns.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {relatedGuides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="font-semibold text-primary-ink hover:underline"
                >
                  {guide.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
