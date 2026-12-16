import type { Metadata } from "next";
import Link from "next/link";
import UpdatedDate from "@/components/UpdatedDate";
import { STATIC_PAGE_DATES } from "@/data/page-dates";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();
const DATES = STATIC_PAGE_DATES.about;

export const metadata: Metadata = {
  title: "About — GlowGuide",
  description:
    "GlowGuide helps you find a skincare routine matched to your skin. Free quiz, research-backed shortlists, clear affiliate disclosure — not medical advice.",
  alternates: {
    canonical: `${SITE}/about`,
  },
  openGraph: {
    title: "About GlowGuide",
    description:
      "Learn about GlowGuide's mission to simplify skincare with personalized, research-backed product recommendations.",
    type: "website",
    url: `${SITE}/about`,
    siteName: "GlowGuide",
  },
};

export default function AboutPage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
          About GlowGuide
        </h1>
        <UpdatedDate published={DATES.published} reviewed={DATES.reviewed} />

        <div className="mt-8 space-y-6 text-foreground/80 leading-relaxed">
          <p>
            Skincare shouldn&apos;t be overwhelming. With thousands of products,
            conflicting advice, and endless marketing claims, finding the right
            routine feels impossible.
          </p>
          <p>
            GlowGuide was built to solve that. Our skin quiz matches you with
            products suited to <em>your</em> skin type, concerns, sensitivity,
            and budget.
          </p>
          <p>
            We research and recommend products from trusted brands — from
            affordable options like The Ordinary to premium lines like Obagi and
            Paula&apos;s Choice. Every recommendation considers ingredient
            research and formulation quality. We do not run a lab or claim
            dermatologist credentials we do not have.
          </p>

          <h2 className="text-xl font-bold text-foreground pt-4">
            Our editorial process
          </h2>
          <p>
            Shortlists weigh ingredient evidence, formulation, fragrance and
            irritant profile, US/Canada price and availability, and brand
            reputation. Affiliate links never buy a ranking. We cite sources on
            key guides, show honest published and reviewed dates, and correct
            errors when readers flag them. Read the full policy on{" "}
            <Link
              href="/how-we-pick"
              className="font-semibold text-primary-ink underline underline-offset-2"
            >
              How we pick
            </Link>
            .
          </p>

          <h2 className="text-xl font-bold text-foreground pt-4">
            How We Make Money
          </h2>
          <p>
            GlowGuide is free to use. When you purchase a product through one of
            our links, we may earn a small affiliate commission at no extra cost
            to you. This supports the site and allows us to keep the quiz free.
          </p>
          <p>
            We only recommend products we&apos;ve researched and believe in.
            Affiliate commissions never influence our recommendations — your skin
            comes first. See the{" "}
            <Link
              href="/affiliate-disclosure"
              className="font-semibold text-primary-ink underline underline-offset-2"
            >
              affiliate disclosure
            </Link>
            .
          </p>

          <h2 className="text-xl font-bold text-foreground pt-4">
            Our Promise
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Honest, research-backed recommendations</li>
            <li>No sponsored placements or pay-to-play</li>
            <li>Free quiz, forever</li>
            <li>Your data stays private</li>
            <li>Clear that this is not medical advice</li>
          </ul>

          <p>
            Questions or corrections?{" "}
            <Link
              href="/contact"
              className="font-semibold text-primary-ink underline underline-offset-2"
            >
              Contact us
            </Link>
            .
          </p>
        </div>

        <div className="mt-12">
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the Skin Quiz
          </Link>
        </div>
      </div>
    </section>
  );
}
