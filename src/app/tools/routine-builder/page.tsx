import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import LeadMagnetCta from "@/components/LeadMagnetCta";
import RoutineBuilder from "@/components/RoutineBuilder";
import UpdatedDate from "@/components/UpdatedDate";
import {
  breadcrumbListSchema,
  faqPageSchema,
  webApplicationSchema,
} from "@/lib/schema";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

const FAQS = [
  {
    question: "What order should I apply skincare in the morning?",
    answer:
      "Cleanse (or rinse), optional toner, thin serums (vitamin C, niacinamide, hydrators), moisturizer, then sunscreen last. Makeup goes over SPF.",
  },
  {
    question: "Can I use retinol and acids on the same night?",
    answer:
      "If you are new to actives, alternate nights instead. The builder flags retinoid + AHA/BHA pairs using the same conflict rules as our ingredient checker.",
  },
  {
    question: "Does this replace a dermatologist?",
    answer:
      "No. It is educational layering guidance for common over-the-counter product types — not a diagnosis or treatment plan.",
  },
  {
    question: "Can I embed this tool on my blog?",
    answer:
      "Yes. Free iframe embeds are on the GlowGuide embed page, with a visible credit link required under the tool.",
  },
];

export const metadata: Metadata = {
  title: "Skincare Routine Builder — AM/PM Order — GlowGuide",
  description:
    "Free routine builder: pick cleanser, serums, retinoid, moisturizer, and SPF to get a correct morning and night order with conflict flags and alternating-night tips.",
  alternates: {
    canonical: `${SITE}/tools/routine-builder`,
  },
  openGraph: {
    title: "Skincare Routine Builder — GlowGuide",
    description:
      "Build a calm AM/PM order from the products you already own — with conflict checks and copy/print.",
    type: "website",
    url: `${SITE}/tools/routine-builder`,
    siteName: "GlowGuide",
  },
};

export default function RoutineBuilderPage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <JsonLd
          data={[
            breadcrumbListSchema([
              { name: "Home", path: "/" },
              { name: "Tools", path: "/tools" },
              { name: "Routine builder", path: "/tools/routine-builder" },
            ]),
            webApplicationSchema({
              name: "GlowGuide Skincare Routine Builder",
              description:
                "Free tool to order morning and night skincare steps and flag active conflicts.",
              path: "/tools/routine-builder",
            }),
            faqPageSchema(FAQS),
          ]}
        />

        <Link
          href="/tools"
          className="text-sm text-muted hover:text-primary-ink transition-colors"
        >
          &larr; All tools
        </Link>
        <p className="mt-6 text-sm font-semibold text-primary-ink">Free tool</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight leading-tight">
          Skincare routine builder
        </h1>
        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
          Pick the product types on your shelf — or paste names and ingredient
          keywords — and get a morning and night order with short reasons,
          conflict flags, and alternating-night suggestions.
        </p>
        <UpdatedDate />

        <RoutineBuilder />

        <p className="mt-6 text-sm text-foreground/80">
          Prefer a deeper read? See{" "}
          <Link
            href="/guides/skincare-routine-order"
            className="font-semibold text-primary-ink hover:underline"
          >
            what order to apply skincare
          </Link>
          ,{" "}
          <Link
            href="/guides/how-to-layer-serums"
            className="font-semibold text-primary-ink hover:underline"
          >
            how to layer serums
          </Link>
          , a{" "}
          <Link
            href="/guides/skincare-routine-under-50"
            className="font-semibold text-primary-ink hover:underline"
          >
            budget under-$50 routine
          </Link>
          , or{" "}
          <Link href="/brands" className="font-semibold text-primary-ink hover:underline">
            brand best-of guides
          </Link>
          . Situation tips like{" "}
          <Link
            href="/guides/skincare-routine-for-travel"
            className="font-semibold text-primary-ink hover:underline"
          >
            travel
          </Link>{" "}
          and{" "}
          <Link
            href="/guides/body-and-back-acne-routine"
            className="font-semibold text-primary-ink hover:underline"
          >
            body acne
          </Link>{" "}
          pair well after you lock AM/PM order.
        </p>
        <p className="mt-2 text-sm text-foreground/80">
          <Link
            href="/embed"
            className="font-semibold text-primary-ink hover:underline"
          >
            Add this to your site
          </Link>{" "}
          — free iframe embed for blogs.
        </p>

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-foreground">FAQ</h2>
          <dl className="mt-5 space-y-5">
            {FAQS.map((faq) => (
              <div key={faq.question}>
                <dt className="font-semibold text-foreground">{faq.question}</dt>
                <dd className="mt-1 text-sm text-foreground/80 leading-relaxed">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 p-6 rounded-2xl bg-primary-light/40 text-center">
          <h2 className="text-xl font-bold text-foreground">
            Want product names, not just order?
          </h2>
          <p className="mt-2 text-sm text-foreground/70">
            Seven questions. You see a matched routine immediately.
          </p>
          <Link
            href="/quiz"
            className="mt-5 inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the quiz
          </Link>
        </section>

        <LeadMagnetCta href="/quiz" compact />

        <p className="mt-8 text-xs text-muted leading-relaxed">
          Educational layering guidance only. Conflict flags reuse GlowGuide&apos;s
          ingredient checker rules. Not a diagnosis, prescription, or substitute
          for professional care.
        </p>
      </div>
    </section>
  );
}
