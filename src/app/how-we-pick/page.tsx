import type { Metadata } from "next";
import Link from "next/link";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "How We Pick Products — GlowGuide",
  description:
    "How GlowGuide researches ingredients, formulas, reviews, and price — and why affiliate links never change our picks. Not medically reviewed.",
  alternates: { canonical: `${SITE}/how-we-pick` },
  openGraph: {
    title: "How We Pick Products — GlowGuide",
    description:
      "Honest methodology: ingredients, formulas, reviews, and price. Not medical advice.",
    type: "website",
    url: `${SITE}/how-we-pick`,
    siteName: "GlowGuide",
  },
  twitter: {
    card: "summary_large_image",
    title: "How We Pick Products — GlowGuide",
    description:
      "Honest methodology: ingredients, formulas, reviews, and price. Not medical advice.",
  },
};

export default function HowWePickPage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <p className="text-sm font-semibold text-primary-ink">Methodology</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
          How we pick products
        </h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">
          GlowGuide recommendations are editorial — researched by our team, not
          ranked by paid placements. Here is what that means in practice.
        </p>

        <div className="mt-10 space-y-8 text-foreground/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-foreground">What we look at</h2>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>
                <span className="font-semibold text-foreground">Ingredients.</span>{" "}
                Actives, concentrations when stated, and whether a formula matches
                the concern (barrier support, acne-prone oil control, brightening,
                and so on).
              </li>
              <li>
                <span className="font-semibold text-foreground">Formulas.</span>{" "}
                Texture, fragrance load, and how a product tends to fit sensitive
                or congested skin — from labels and published info, not lab tests
                we invent.
              </li>
              <li>
                <span className="font-semibold text-foreground">Reviews.</span>{" "}
                Patterns across retailer and community feedback, with skepticism
                toward outliers and marketing quotes.
              </li>
              <li>
                <span className="font-semibold text-foreground">Price.</span>{" "}
                We match budget bands from the quiz and flag when a cheaper option
                covers the same job.
              </li>
            </ul>
          </section>

          <section className="p-5 rounded-2xl border border-border bg-accent-light/30">
            <h2 className="text-xl font-bold text-foreground">
              Not medically reviewed
            </h2>
            <p className="mt-3">
              Our guides, quiz results, and ingredient pages are{" "}
              <strong className="text-foreground">not medically reviewed</strong>{" "}
              and are <strong className="text-foreground">not medical advice</strong>.
              They are general skincare education. They do not diagnose, treat, or
              replace care from a dermatologist or other clinician — especially for
              pregnancy, prescription actives, infections, or severe irritation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Affiliate links</h2>
            <p className="mt-3">
              Some product links are affiliate links. If you buy through them, we
              may earn a commission at no extra cost to you. Affiliate programs do{" "}
              <strong className="text-foreground">not</strong> change which products
              we recommend or how we describe them. We do not sell sponsored
              placements on the quiz.
            </p>
            <p className="mt-3">
              Full details:{" "}
              <Link
                href="/affiliate-disclosure"
                className="font-semibold text-primary-ink underline underline-offset-2"
              >
                Affiliate disclosure
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Questions?</h2>
            <p className="mt-3">
              Email{" "}
              <Link
                href="/contact"
                className="font-semibold text-primary-ink underline underline-offset-2"
              >
                Contact
              </Link>{" "}
              or write hello@glowguide.love.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
