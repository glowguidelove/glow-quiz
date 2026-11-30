import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/data/guides";

export const metadata: Metadata = {
  title: "Skincare routine guides — GlowGuide",
  description:
    "Plain-language routines for acne, dry skin, sensitivity, dark spots, and a budget starter set. Then take the quiz if you want a matched product list.",
};

export default function GuidesPage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm font-semibold text-primary">Guides</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
          Build a routine before you buy another serum
        </h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">
          Short guides for the searches people actually have. Each one ends
          with a product list you can shop, or you can take the quiz and get
          matched.
        </p>

        <div className="mt-10 flex flex-col gap-4">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="block p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-sm transition-all"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {guide.eyebrow}
              </p>
              <h2 className="mt-2 text-xl font-bold text-foreground">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {guide.description}
              </p>
            </Link>
          ))}
        </div>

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
  );
}
