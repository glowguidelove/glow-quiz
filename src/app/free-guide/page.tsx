import type { Metadata } from "next";
import Link from "next/link";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Free 7-Day Glow Reset — GlowGuide",
  description:
    "Download GlowGuide\u2019s free skincare starter notes and learn how to build a short routine without clutter, hype, or one-brand sales pitches.",
  alternates: {
    canonical: `${SITE}/free-guide`,
  },
  openGraph: {
    title: "Free 7-Day Glow Reset — GlowGuide",
    description:
      "A simple one-week skincare reset PDF. Take the quiz to get it by email.",
    type: "website",
    url: `${SITE}/free-guide`,
    siteName: "GlowGuide",
  },
};

export default function FreeGuidePage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <p className="text-sm font-semibold text-primary-ink">Free printable</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
          Your 7-Day Glow Reset
        </h1>
        <p className="mt-5 text-lg text-foreground/80 leading-relaxed">
          A short, printable plan for a calmer week of skincare: gentle
          cleansing, steady moisture, daily SPF, and one simple treatment
          schedule — without a ten-step overload.
        </p>

        <div className="mt-8 space-y-4 text-foreground/80 leading-relaxed">
          <p>Inside the PDF:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>A day-by-day reset outline you can print or save</li>
            <li>Morning and night checklists that stay short on purpose</li>
            <li>Notes on what to pause if your barrier feels stressed</li>
            <li>Space to jot products you already own</li>
          </ul>
          <p>
            This is general skincare education, not a diagnosis or treatment
            plan. If something hurts, spreads, or will not settle, see a
            clinician.
          </p>
        </div>

        <div className="mt-10 p-6 rounded-2xl bg-primary-light/40 border border-border">
          <h2 className="text-xl font-bold text-foreground">
            How to get the PDF
          </h2>
          <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
            Take the free GlowGuide quiz. At the end, leave your email to save
            your routine — that is the same Kit signup that delivers the 7-Day
            Glow Reset. After you submit, you can download the PDF and open your
            personalized printable AM/PM routine chart from the results page.
          </p>
          <Link
            href="/quiz"
            className="mt-5 inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the quiz to get it
          </Link>
        </div>

        <p className="mt-8 text-sm text-muted">
          Already finished the quiz? Open your{" "}
          <Link href="/quiz/results" className="text-primary-ink hover:underline">
            results page
          </Link>{" "}
          and email the routine to yourself to unlock the download link.
        </p>
      </div>
    </section>
  );
}
