import type { Metadata } from "next";
import Link from "next/link";
import { siteOrigin } from "@/lib/site";
import { getAllSeoPairs, pairDisplayNames } from "@/lib/ingredient-checker";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Free Skincare Tools — GlowGuide",
  description:
    "Free GlowGuide tools for smarter routines — ingredient conflict checks and a pore-clogging ingredient list checker.",
  alternates: {
    canonical: `${SITE}/tools`,
  },
  openGraph: {
    title: "Free Skincare Tools — GlowGuide",
    description:
      "Check active conflicts or paste an ingredient list for pore-clog and fragrance flags, then take the quiz for a full routine.",
    type: "website",
    url: `${SITE}/tools`,
    siteName: "GlowGuide",
  },
};

const tools = [
  {
    href: "/tools/ingredient-checker",
    title: "Ingredient conflict checker",
    description:
      "Pick two or more common actives — retinol, vitamin C, niacinamide, AHAs, BHA, and more — and see whether to combine, alternate, or avoid layering.",
  },
  {
    href: "/tools/pore-clogging-checker",
    title: "Pore-clogging ingredient checker",
    description:
      "Paste a full ingredient list to flag commonly cited pore-clogging ingredients, fragrance, and possible irritants — browser-only, with a clear disclaimer.",
  },
];

export default function ToolsHubPage() {
  const popularPairs = getAllSeoPairs().slice(0, 8);

  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm font-semibold text-primary">Tools</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
          Free skincare tools
        </h1>
        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
          Quick utilities to build a calmer routine — no account, no paywall.
        </p>

        <div className="mt-10 flex flex-col gap-4">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="block p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors"
            >
              <h2 className="text-xl font-bold text-foreground">{tool.title}</h2>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {tool.description}
              </p>
              <p className="mt-4 text-sm font-semibold text-primary">
                Open tool →
              </p>
            </Link>
          ))}
        </div>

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
            className="mt-5 inline-flex text-sm font-semibold text-primary hover:underline"
          >
            Check any combination →
          </Link>
        </section>

        <section className="mt-14 p-6 rounded-2xl border border-border bg-card">
          <h2 className="text-xl font-bold text-foreground">
            Add a GlowGuide tool to your site
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Free iframe embeds for blogs and newsletters — with a visible credit
            link under the tool.
          </p>
          <Link
            href="/embed"
            className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline"
          >
            Get the embed code →
          </Link>
        </section>

        <section className="mt-8 p-6 rounded-2xl border border-border bg-card">
          <h2 className="text-xl font-bold text-foreground">
            Ingredient glossary
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Plain-English pages for niacinamide, retinol, vitamin C, acids, and
            more.
          </p>
          <Link
            href="/ingredients"
            className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline"
          >
            Browse ingredients →
          </Link>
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
      </div>
    </section>
  );
}
