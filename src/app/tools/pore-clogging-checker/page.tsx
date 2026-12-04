import type { Metadata } from "next";
import Link from "next/link";
import LeadMagnetCta from "@/components/LeadMagnetCta";
import PoreClogChecker from "@/components/PoreClogChecker";
import { PORE_CLOG_DISCLAIMER } from "@/lib/pore-clog-checker";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Pore-Clogging Ingredient Checker — GlowGuide",
  description:
    "Paste a skincare ingredient list to flag commonly cited pore-clogging ingredients, fragrance, and possible irritants. Free browser-only tool — not medical advice.",
  alternates: {
    canonical: `${SITE}/tools/pore-clogging-checker`,
  },
  openGraph: {
    title: "Pore-Clogging Ingredient Checker — GlowGuide",
    description:
      "Check a pasted INCI list for often-cited comedogenic ingredients, fragrance, and drying alcohols — with a clear disclaimer.",
    type: "website",
    url: `${SITE}/tools/pore-clogging-checker`,
    siteName: "GlowGuide",
  },
};

export default function PoreCloggingCheckerPage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/tools"
          className="text-sm text-muted hover:text-primary-ink transition-colors"
        >
          &larr; All tools
        </Link>
        <p className="mt-6 text-sm font-semibold text-primary-ink">Free tool</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-foreground tracking-tight leading-tight">
          Pore-Clogging Ingredient Checker
        </h1>
        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
          Paste a product&apos;s full ingredient list. We flag names that often
          show up on comedogenicity charts, plus fragrance and a few common
          irritants — then remind you that formulas are more than one line on a
          label.
        </p>

        <PoreClogChecker />

        <p className="mt-6 text-sm text-foreground/80">
          <Link
            href="/embed"
            className="font-semibold text-primary-ink hover:underline"
          >
            Add this to your site
          </Link>{" "}
          — free iframe embed for blogs.
        </p>

        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-bold text-foreground">
            What “pore-clogging” usually means
          </h2>
          <p className="text-foreground/80 leading-relaxed">
            Comedogenicity is a shorthand for whether an ingredient tended to
            form comedones in older test models. Real acne is messier:
            hormones, bacteria, barrier damage, and how much of an ingredient
            sits on your face all matter. A high classic rating is a yellow
            flag for oily or congestion-prone skin — not a ban for everyone.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            Leave-on creams and oils matter more than a rinse-off cleanser with
            the same fatty acid. If your skin is calm on a formula, you do not
            need to panic over a single flagged name.
          </p>
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="text-2xl font-bold text-foreground">
            How to read a label
          </h2>
          <p className="text-foreground/80 leading-relaxed">
            Ingredients are listed in descending order by concentration down to
            1%, then more flexibly. Spotting isopropyl myristate near the top
            of a leave-on is more interesting than the same name at the very
            end. Fragrance may appear as “parfum,” “aroma,” or as individual
            allergens like linalool.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            For active stacking questions — retinol with vitamin C, BHA with
            retinoids — use the{" "}
            <Link
              href="/tools/ingredient-checker"
              className="font-semibold text-primary-ink hover:underline"
            >
              ingredient conflict checker
            </Link>
            .
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">
            Related acne and oily-skin guides
          </h2>
          <ul className="mt-5 flex flex-col gap-3">
            <li>
              <Link
                href="/guides/acne-skincare-routine"
                className="font-semibold text-primary-ink hover:underline"
              >
                A simple skincare routine for acne-prone skin
              </Link>
            </li>
            <li>
              <Link
                href="/guides/best-moisturizer-for-acne-prone-skin"
                className="font-semibold text-primary-ink hover:underline"
              >
                Best moisturizer for acne-prone skin
              </Link>
            </li>
            <li>
              <Link
                href="/guides/oily-skin-routine"
                className="font-semibold text-primary-ink hover:underline"
              >
                A skincare routine for oily skin
              </Link>
            </li>
            <li>
              <Link
                href="/guides/fungal-acne-safe-routine"
                className="font-semibold text-primary-ink hover:underline"
              >
                Fungal acne safe routine
              </Link>
            </li>
            <li>
              <Link
                href="/guides/niacinamide-for-oily-skin-and-pores"
                className="font-semibold text-primary-ink hover:underline"
              >
                Niacinamide for oily skin and pores
              </Link>
            </li>
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">
            Frequently asked questions
          </h2>
          <div className="mt-5 space-y-5">
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Does a flag mean I should throw the product out?
              </h3>
              <p className="mt-2 text-foreground/80 leading-relaxed">
                No. Use flags as a reason to patch-test, watch for congestion,
                or choose a lighter texture — especially if you already break
                out easily.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Why is fragrance listed separately?
              </h3>
              <p className="mt-2 text-foreground/80 leading-relaxed">
                Fragrance is more often an irritation story than a classic
                comedogenicity story. Irritation can still worsen the look of
                acne-prone skin, so we surface it clearly.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Is alcohol always bad?
              </h3>
              <p className="mt-2 text-foreground/80 leading-relaxed">
                We flag drying alcohols like alcohol denat. Fatty alcohols such
                as cetyl alcohol are different and are not treated the same way
                here.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Do you save what I paste?
              </h3>
              <p className="mt-2 text-foreground/80 leading-relaxed">
                No. Matching runs in your browser. We do not upload or store the
                ingredient text.
              </p>
            </div>
          </div>
        </section>

        <p className="mt-10 text-xs text-muted leading-relaxed">
          {PORE_CLOG_DISCLAIMER}
        </p>

        <section className="mt-12 p-6 rounded-2xl bg-primary-light/40 text-center">
          <h2 className="text-xl font-bold text-foreground">
            Want products matched to oily or acne-prone skin?
          </h2>
          <p className="mt-2 text-sm text-foreground/70">
            Seven questions. You see the product list immediately.
          </p>
          <Link
            href="/quiz"
            className="mt-5 inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the quiz
          </Link>
        </section>

        <LeadMagnetCta href="/quiz" compact />
      </div>
    </section>
  );
}
