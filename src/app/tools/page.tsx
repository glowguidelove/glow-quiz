import type { Metadata } from "next";
import Link from "next/link";
import ContentCardGrid from "@/components/ContentCardGrid";
import JsonLd from "@/components/JsonLd";
import { getAllSeoPairs, pairDisplayNames } from "@/lib/ingredient-checker";
import {
  breadcrumbListSchema,
  faqPageSchema,
  itemListSchema,
} from "@/lib/schema";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

const TOOL_CARDS = [
  {
    href: "/quiz",
    title: "Skin type & routine quiz",
    description:
      "Answer seven questions and get a matched AM/PM routine with product options — free, no account.",
    eyebrow: "Start here",
  },
  {
    href: "/tools/routine-builder",
    title: "Skincare routine builder",
    description:
      "Pick cleanser, serums, retinoid, moisturizer, and SPF for a correct morning and night order with conflict flags.",
    eyebrow: "Free tool",
    imageSrc: "/pins/routine-builder.png",
  },
  {
    href: "/tools/ingredient-checker",
    title: "Ingredient conflict checker",
    description:
      "Compare common actives — retinol, vitamin C, niacinamide, AHAs, BHA — and see combine, alternate, or avoid.",
    eyebrow: "Free tool",
    imageSrc: "/pins/niacinamide.png",
  },
  {
    href: "/tools/pore-clogging-checker",
    title: "Pore-clogging ingredient checker",
    description:
      "Paste a full ingredient list to flag commonly cited pore-clogging ingredients, fragrance, and irritants.",
    eyebrow: "Free tool",
    imageSrc: "/pins/pore-clogging-checker.png",
  },
  {
    href: "/tools/expiry-checker",
    title: "Skincare expiry checker",
    description:
      "Estimate when to replace opened or unopened products with PAO and printed-expiry support.",
    eyebrow: "Free tool",
    imageSrc: "/pins/expiry-checker.png",
  },
  {
    href: "/tools/sunscreen-finder",
    title: "Sunscreen finder",
    description:
      "Filter facial SPF by skin type, finish, white cast, mineral or chemical filters, and tint.",
    eyebrow: "Free tool",
    imageSrc: "/pins/sunscreen-finder.png",
  },
  {
    href: "/tools/routine-cost-calculator",
    title: "Routine cost calculator",
    description:
      "Enter price and usage to see cost per day, month, and year — then compare dupes and budget routines.",
    eyebrow: "Free tool",
    imageSrc: "/pins/routine-cost-calculator.png",
  },
];

const FAQS = [
  {
    question: "Which GlowGuide tool should I use first?",
    answer:
      "New to building a routine? Start with the skin type and routine quiz. Already own products? Use the routine builder for order, the ingredient conflict checker for actives, or the pore-clogging checker for a full label paste.",
  },
  {
    question: "Are these tools free? Do I need an account?",
    answer:
      "Yes — every tool on this page is free and works in the browser without sign-up. Embeds for blogs are also free, with a visible credit link required under the iframe.",
  },
  {
    question: "Can I embed these tools on my site?",
    answer:
      "Yes. The embed page has copy-paste iframe snippets for the routine builder, ingredient checker, pore-clogging checker, expiry checker, sunscreen finder, and cost calculator.",
  },
  {
    question: "Do these tools replace a dermatologist?",
    answer:
      "No. They offer educational guidance for common over-the-counter routines and labels. See a clinician for severe acne, eczema flares, infections, or prescription care.",
  },
  {
    question: "Where else can I dig in after using a tool?",
    answer:
      "Browse drugstore dupes, the guides library, and how we pick products for editorial rules. Brand and concern guides pair well once you have a basic AM/PM order.",
  },
];

export const metadata: Metadata = {
  title: "Free Skincare Tools — GlowGuide",
  description:
    "Free GlowGuide tools: skin quiz, routine builder, ingredient and pore-clog checkers, expiry checker, sunscreen finder, and routine cost calculator.",
  alternates: {
    canonical: `${SITE}/tools`,
  },
  openGraph: {
    title: "Free Skincare Tools — GlowGuide",
    description:
      "Quiz, routine builder, ingredient checks, expiry, SPF finder, and cost calculator — free, no account.",
    type: "website",
    url: `${SITE}/tools`,
    siteName: "GlowGuide",
  },
};

export default function ToolsHubPage() {
  const popularPairs = getAllSeoPairs().slice(0, 8);
  const quizCard = TOOL_CARDS[0];
  const otherTools = TOOL_CARDS.slice(1);

  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <JsonLd
          data={[
            breadcrumbListSchema([
              { name: "Home", path: "/" },
              { name: "Tools", path: "/tools" },
            ]),
            itemListSchema({
              name: "GlowGuide free skincare tools",
              description:
                "Interactive GlowGuide tools for routines, ingredients, SPF, expiry, and cost.",
              items: TOOL_CARDS.map((tool) => ({
                name: tool.title,
                url: tool.href,
              })),
            }),
            faqPageSchema(FAQS),
          ]}
        />

        <p className="text-sm font-semibold text-primary-ink">Tools</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
          Free skincare tools
        </h1>
        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
          Build a calmer routine with free browser tools — no account, no
          paywall. Start with the quiz for a full match, or jump into a single
          checker when you already know the question.
        </p>

        <div className="mt-8 p-5 sm:p-6 rounded-2xl border border-border bg-card">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
            {quizCard.eyebrow}
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-foreground">
            {quizCard.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-foreground/80 leading-relaxed">
            {quizCard.description}
          </p>
          <Link
            href={quizCard.href}
            className="mt-4 inline-flex items-center px-5 py-2.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the free quiz
          </Link>
        </div>

        <ContentCardGrid items={otherTools} />

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-foreground">
            When to use each tool
          </h2>
          <p className="mt-3 text-foreground/80 leading-relaxed">
            Use the{" "}
            <Link
              href="/quiz"
              className="font-semibold text-primary-ink hover:underline"
            >
              skin type and routine quiz
            </Link>{" "}
            when you want a full product list. Use the{" "}
            <Link
              href="/tools/routine-builder"
              className="font-semibold text-primary-ink hover:underline"
            >
              routine builder
            </Link>{" "}
            when the bottles are already on your shelf and you need order and
            conflict flags. Reach for the{" "}
            <Link
              href="/tools/ingredient-checker"
              className="font-semibold text-primary-ink hover:underline"
            >
              ingredient conflict checker
            </Link>{" "}
            before stacking retinol with acids or vitamin C, and the{" "}
            <Link
              href="/tools/pore-clogging-checker"
              className="font-semibold text-primary-ink hover:underline"
            >
              pore-clogging ingredient checker
            </Link>{" "}
            when you are reading a long INCI list.
          </p>
          <p className="mt-3 text-foreground/80 leading-relaxed">
            The{" "}
            <Link
              href="/tools/expiry-checker"
              className="font-semibold text-primary-ink hover:underline"
            >
              expiry checker
            </Link>{" "}
            helps with opened sunscreen and serums. The{" "}
            <Link
              href="/tools/sunscreen-finder"
              className="font-semibold text-primary-ink hover:underline"
            >
              sunscreen finder
            </Link>{" "}
            narrows facial SPF by finish and filter type. The{" "}
            <Link
              href="/tools/routine-cost-calculator"
              className="font-semibold text-primary-ink hover:underline"
            >
              routine cost calculator
            </Link>{" "}
            shows what a stack costs over a month before you buy another bottle.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-foreground">
            Popular ingredient pairs
          </h2>
          <p className="mt-2 text-sm text-muted">
            Static guides for the searches people ask most.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {popularPairs.map((pair) => {
              const { aName, bName } = pairDisplayNames(pair);
              return (
                <li key={pair.slug}>
                  <Link
                    href={`/tools/ingredient-checker/${pair.slug}`}
                    className="block p-4 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors text-sm font-medium text-foreground"
                  >
                    {aName} + {bName}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/tools/ingredient-checker"
            className="mt-5 inline-flex text-sm font-semibold text-primary-ink hover:underline"
          >
            Check any combination →
          </Link>
        </section>

        <section className="mt-14 grid gap-4 sm:grid-cols-2">
          <div className="p-6 rounded-2xl border border-border bg-card">
            <h2 className="text-xl font-bold text-foreground">Dupes &amp; guides</h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Compare drugstore swaps and read concern- or brand-focused
              routines after you lock the basics.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
              <Link
                href="/dupes"
                className="text-primary-ink hover:underline"
              >
                Browse dupes →
              </Link>
              <Link
                href="/guides"
                className="text-primary-ink hover:underline"
              >
                Browse guides →
              </Link>
            </div>
          </div>
          <div className="p-6 rounded-2xl border border-border bg-card">
            <h2 className="text-xl font-bold text-foreground">
              Embed a tool on your site
            </h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Free iframe embeds for blogs and newsletters — with a visible
              credit link under the tool.
            </p>
            <Link
              href="/embed"
              className="mt-4 inline-flex text-sm font-semibold text-primary-ink hover:underline"
            >
              Get the embed code →
            </Link>
          </div>
        </section>

        <section className="mt-8 p-6 rounded-2xl border border-border bg-card">
          <h2 className="text-xl font-bold text-foreground">
            Ingredient glossary
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Plain-English pages for niacinamide, retinol, vitamin C, acids, and
            more — plus{" "}
            <Link
              href="/how-we-pick"
              className="font-semibold text-primary-ink hover:underline"
            >
              how we pick products
            </Link>
            .
          </p>
          <Link
            href="/ingredients"
            className="mt-4 inline-flex text-sm font-semibold text-primary-ink hover:underline"
          >
            Browse ingredients →
          </Link>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-foreground">FAQ</h2>
          <dl className="mt-5 space-y-5">
            {FAQS.map((faq) => (
              <div key={faq.question}>
                <dt className="font-semibold text-foreground">{faq.question}</dt>
                <dd className="mt-1 text-sm text-foreground/80 leading-relaxed">
                  {faq.answer}
                  {faq.question === "Can I embed these tools on my site?" ? (
                    <>
                      {" "}
                      <Link
                        href="/embed"
                        className="font-semibold text-primary-ink hover:underline"
                      >
                        Open embed snippets
                      </Link>
                      .
                    </>
                  ) : null}
                  {faq.question ===
                  "Where else can I dig in after using a tool?" ? (
                    <>
                      {" "}
                      <Link
                        href="/dupes"
                        className="font-semibold text-primary-ink hover:underline"
                      >
                        Dupes
                      </Link>
                      {" · "}
                      <Link
                        href="/guides"
                        className="font-semibold text-primary-ink hover:underline"
                      >
                        Guides
                      </Link>
                      {" · "}
                      <Link
                        href="/how-we-pick"
                        className="font-semibold text-primary-ink hover:underline"
                      >
                        How we pick
                      </Link>
                      .
                    </>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 p-6 rounded-2xl bg-primary-light/40 text-center">
          <h2 className="text-xl font-bold text-foreground">
            Want a full routine?
          </h2>
          <p className="mt-2 text-sm text-foreground/70">
            Seven questions. Product list on the next screen.
          </p>
          <Link
            href="/quiz"
            className="mt-5 inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the quiz
          </Link>
        </section>

        <p className="mt-8 text-xs text-muted leading-relaxed">
          Educational guidance only. Not a diagnosis, prescription, or
          substitute for professional care.
        </p>
      </div>
    </section>
  );
}
