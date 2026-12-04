import type { Metadata } from "next";
import Link from "next/link";
import EmbedSnippet from "@/components/EmbedSnippet";
import JsonLd from "@/components/JsonLd";
import { breadcrumbListSchema } from "@/lib/schema";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Free Skincare Tool Embed for Your Blog — GlowGuide",
  description:
    "Embed GlowGuide free skincare tools on your blog — routine builder, ingredient checker, and pore-clogging checker. Free iframe snippets with a visible credit link.",
  alternates: { canonical: `${SITE}/embed` },
  openGraph: {
    title: "Free Skincare Tool Embed for Your Blog — GlowGuide",
    description:
      "Add a GlowGuide tool to your blog with a copy-paste iframe and credit link.",
    type: "website",
    url: `${SITE}/embed`,
    siteName: "GlowGuide",
  },
};

export default function EmbedMarketingPage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <JsonLd
          data={[
            breadcrumbListSchema([
              { name: "Home", path: "/" },
              { name: "Embed", path: "/embed" },
            ]),
          ]}
        />

        <Link
          href="/tools"
          className="text-sm text-muted hover:text-primary-ink transition-colors"
        >
          &larr; All tools
        </Link>

        <p className="mt-6 text-sm font-semibold text-primary-ink">Free embed</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight leading-tight">
          Free skincare tool for your blog
        </h1>
        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
          Drop a GlowGuide tool onto any post or page. Readers get calm,
          educational guidance — and you keep a visible credit link under the
          iframe.
        </p>
        <p className="mt-3 text-sm text-muted">
          By the <span className="font-semibold text-foreground">GlowGuide</span>{" "}
          team
        </p>

        <EmbedSnippet
          toolPath="/embed/routine-builder"
          toolTitle="GlowGuide skincare routine builder"
          creditHref="https://www.glowguide.love/tools/routine-builder"
          creditLabel="Routine builder by GlowGuide"
        />

        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-bold text-foreground">
            Ingredient conflict checker
          </h2>
          <p className="text-foreground/80 leading-relaxed">
            Readers pick actives and see Fine / Caution / Avoid guidance.
          </p>
          <EmbedSnippet
            toolPath="/embed/ingredient-checker"
            toolTitle="GlowGuide ingredient conflict checker"
            creditHref="https://www.glowguide.love/tools/ingredient-checker"
            creditLabel="Ingredient checker by GlowGuide"
          />
        </section>

        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-bold text-foreground">
            Pore-clogging checker
          </h2>
          <p className="text-foreground/80 leading-relaxed">
            Prefer a label scanner? Embed the pore-clogging ingredient checker
            the same way.
          </p>
          <EmbedSnippet
            toolPath="/embed/pore-clogging-checker"
            toolTitle="GlowGuide pore-clogging ingredient checker"
            creditHref="https://www.glowguide.love/tools/pore-clogging-checker"
            creditLabel="Pore-clogging checker by GlowGuide"
          />
        </section>

        <section className="mt-12 p-6 rounded-2xl border border-border bg-card">
          <h2 className="text-xl font-bold text-foreground">Notes</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-foreground/80 leading-relaxed">
            <li>
              Iframe routes are intentionally bare (no site header/footer) and
              allow framing from other sites.
            </li>
            <li>
              Keep the credit link visible under the iframe — it is part of the
              embed, not optional decoration.
            </li>
            <li>
              Guidance is educational and conservative, not a diagnosis or
              treatment plan.
            </li>
          </ul>
        </section>
      </div>
    </section>
  );
}
