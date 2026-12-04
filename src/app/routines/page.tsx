import type { Metadata } from "next";
import Link from "next/link";
import ContentCardGrid from "@/components/ContentCardGrid";
import { routineProfiles } from "@/data/products";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Skincare routines you can shop — GlowGuide",
  description:
    "Ready-made routines for acne, oily skin, dryness, dark spots, sensitivity, and a budget starter set. Each list links to the products.",
  alternates: {
    canonical: `${SITE}/routines`,
  },
  openGraph: {
    title: "Browse Skincare Routines — GlowGuide",
    description:
      "Complete skincare routines for every skin type and concern. Shop ready-made routines or take our quiz for personalized recommendations.",
    type: "website",
    url: `${SITE}/routines`,
    siteName: "GlowGuide",
  },
  twitter: {
    card: "summary_large_image",
    title: "Browse Skincare Routines — GlowGuide",
    description:
      "Complete skincare routines for every skin type and concern.",
  },
};

export default function RoutinesPage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm font-semibold text-primary-ink">Routines</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
          Shop a routine, or take the quiz
        </h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">
          These are the same lists the quiz gives out. Open one if you already
          know your skin. Take the quiz if you do not.
        </p>

        <ContentCardGrid
          items={routineProfiles.map((routine) => ({
            href: `/routines/${routine.id}`,
            title: routine.title,
            description: routine.subtitle,
            eyebrow: "Routine",
            imageSrc: `/pins/${routine.id}.png`,
          }))}
        />

        <div className="mt-12 text-center">
          <Link
            href="/quiz"
            className="inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the quiz
          </Link>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: "Skincare Routines",
              description:
                "Complete skincare routines for every skin type and concern",
              itemListElement: routineProfiles.map((routine, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: {
                  "@type": "Article",
                  "@id": `${SITE}/routines/${routine.id}`,
                  name: routine.title,
                  description: routine.subtitle,
                  url: `${SITE}/routines/${routine.id}`,
                },
              })),
            }),
          }}
        />
      </div>
    </section>
  );
}
