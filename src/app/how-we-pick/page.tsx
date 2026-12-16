import type { Metadata } from "next";
import Link from "next/link";
import UpdatedDate from "@/components/UpdatedDate";
import { STATIC_PAGE_DATES } from "@/data/page-dates";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();
const DATES = STATIC_PAGE_DATES["how-we-pick"];

export const metadata: Metadata = {
  title: "How We Pick Products — Editorial & Review Policy — GlowGuide",
  description:
    "GlowGuide editorial and review policy: how we choose products, what we don't do, how affiliate links work, how pages are updated, how claims are sourced, and how to report an error. Not medical advice.",
  alternates: { canonical: `${SITE}/how-we-pick` },
  openGraph: {
    title: "How We Pick Products — GlowGuide",
    description:
      "Honest editorial policy: ingredients, formulas, fragrance, price, availability. No paid placements. Not medical advice.",
    type: "website",
    url: `${SITE}/how-we-pick`,
    siteName: "GlowGuide",
  },
  twitter: {
    card: "summary_large_image",
    title: "How We Pick Products — GlowGuide",
    description:
      "Honest editorial policy: ingredients, formulas, fragrance, price, availability. No paid placements. Not medical advice.",
  },
};

export default function HowWePickPage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <p className="text-sm font-semibold text-primary-ink">
          Editorial &amp; review policy
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
          How we pick products
        </h1>
        <UpdatedDate published={DATES.published} reviewed={DATES.reviewed} />
        <p className="mt-4 text-lg text-muted leading-relaxed">
          GlowGuide recommendations are editorial. We research ingredients,
          formulas, and shopping reality for US and Canada readers — and we do
          not sell ranking slots. This page is our full policy.
        </p>

        <div className="mt-10 space-y-8 text-foreground/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-foreground">
              How products are chosen
            </h2>
            <p className="mt-3">
              Shortlists start from a skin concern or brand brief, then we
              narrow with the same questions every time:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>
                <span className="font-semibold text-foreground">
                  Ingredient evidence.
                </span>{" "}
                Whether the active or supporting ingredients are relevant to the
                concern, at concentrations that are typically discussed in
                dermatology education and peer-reviewed literature — not
                marketing adjectives alone.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Formulation.
                </span>{" "}
                Texture, vehicle (serum vs cream vs cleanser), and how the
                formula is meant to be used in a short routine.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Fragrance and irritant profile.
                </span>{" "}
                We prefer fragrance-free or low-fragrance options for sensitive
                and barrier-repair pages, and we call out perfume when it is
                part of the product experience.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Price and availability (US / Canada).
                </span>{" "}
                We match common budget bands and note when a cheaper option
                covers the same job. Where we can, we link US and Canada
                shopping paths that are actually in stock.
              </li>
              <li>
                <span className="font-semibold text-foreground">
                  Brand reputation.
                </span>{" "}
                Label clarity, history of reformulations, and whether the brand
                publishes ingredient lists we can check — not influencer hype.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">
              What we do not do
            </h2>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>
                We do <strong className="text-foreground">not</strong> sell paid
                placements on the quiz or paid “best of” ranking slots.
              </li>
              <li>
                We do <strong className="text-foreground">not</strong> run a lab,
                perform instrumental testing, or operate a hands-on consumer
                testing panel.
              </li>
              <li>
                We do <strong className="text-foreground">not</strong> claim
                dermatologist review, medical credentials, or clinical trials of
                our own.
              </li>
              <li>
                We do <strong className="text-foreground">not</strong> invent
                before-and-after results or guarantee outcomes.
              </li>
            </ul>
            <p className="mt-3">
              Product notes come from labels, brand product pages, ingredient
              lists, retailer information, published literature, and patterns in
              public reviews — with skepticism toward outliers and marketing
              quotes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">
              Affiliate links
            </h2>
            <p className="mt-3">
              Some product links are affiliate links. If you buy through them,
              GlowGuide may earn a commission at no extra cost to you. Affiliate
              programs do <strong className="text-foreground">not</strong>{" "}
              change which products we recommend, how we rank shortlists, or how
              we describe tradeoffs. We may earn different rates from different
              merchants; that does not decide the pick.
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
            <h2 className="text-xl font-bold text-foreground">
              How and when pages are reviewed
            </h2>
            <p className="mt-3">
              Guides show a <strong className="text-foreground">Published</strong>{" "}
              date (when the page first went live) and, when we have done a real
              editorial pass, a{" "}
              <strong className="text-foreground">Last reviewed</strong> date.
              We update pages when products discontinue, links break, formulas
              change in a way that affects the advice, or a reader flags an
              error. We do not stamp every URL with today’s date on each site
              build.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">
              How claims are sourced
            </h2>
            <p className="mt-3">
              When a guide makes a specific ingredient or product claim, we aim
              to cite verifiable sources: peer-reviewed articles (PubMed / PMC),
              American Academy of Dermatology patient pages, and brand product or
              INCI pages. Where a Sources block appears on a guide, those links
              are the ones we checked for that page. Absence of a Sources block
              does not mean the page is “medically approved” — it means we have
              not yet attached a citation list.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">
              Report an error
            </h2>
            <p className="mt-3">
              Found a broken link, a discontinued product, or a factual mistake?
              Tell us via{" "}
              <Link
                href="/contact"
                className="font-semibold text-primary-ink underline underline-offset-2"
              >
                Contact
              </Link>{" "}
              or email hello@glowguide.love. We prioritize corrections that
              affect what someone might buy or how they use an active.
            </p>
          </section>

          <section className="p-5 rounded-2xl border border-border bg-accent-light/30">
            <h2 className="text-xl font-bold text-foreground">
              Not medical advice
            </h2>
            <p className="mt-3">
              Our guides, quiz results, tools, and ingredient pages are{" "}
              <strong className="text-foreground">not medically reviewed</strong>{" "}
              and are{" "}
              <strong className="text-foreground">not medical advice</strong>.
              They are general skincare education. They do not diagnose, treat,
              or replace care from a clinician — especially for pregnancy,
              prescription actives, infections, rosacea flares, or severe
              irritation. See our{" "}
              <Link
                href="/terms"
                className="font-semibold text-primary-ink underline underline-offset-2"
              >
                Terms of Use
              </Link>{" "}
              for the full disclaimer.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
