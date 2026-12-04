"use client";

import { useState } from "react";
import Link from "next/link";
import { chartPath, unlockRoutineChart } from "@/lib/chart-unlock";
import { getRoutineById } from "@/lib/scoring";
import { answersFromRoutine, loadQuizAnswers } from "@/lib/quiz-session";
import { buildResultSlug } from "@/lib/share-result";
import { generateEventId, trackEvent } from "@/lib/pixel";
import { buildFbc, getFbp, getUtmParams } from "@/lib/utm";
import { trackEmailSignup } from "@/lib/gtag";

const PRIVACY_NOTE =
  "We'll email your routine and occasional tips. Unsubscribe anytime.";

export default function SaveRoutine({ routineId }: { routineId: string }) {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "skipped">(
    "idle",
  );
  const [chartHref, setChartHref] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    const routine = getRoutineById(routineId);
    if (!routine) return;

    setError("");
    setStatus("loading");

    const answers = loadQuizAnswers() ?? answersFromRoutine(routine);
    const eventId = generateEventId();
    trackEvent(
      "Lead",
      { content_name: "results_email_capture" },
      { eventID: eventId },
    );
    trackEmailSignup("results_page");

    try {
      await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers,
          email: trimmed,
          firstName: firstName.trim() || undefined,
          routineId,
          eventId,
          utm: getUtmParams(),
          fbc: buildFbc(),
          fbp: getFbp(),
        }),
      });
    } catch {
      /* Still confirm — the routine is already on screen. */
    }

    const slug = buildResultSlug(answers.skinType, answers.concern);
    unlockRoutineChart({ routineId, slug });
    setChartHref(chartPath(slug, routineId));
    setStatus("done");
  };

  if (status === "skipped") {
    return null;
  }

  if (status === "done") {
    return (
      <div className="mt-8 p-6 bg-card rounded-2xl border border-border text-center">
        <p className="font-semibold text-foreground">Saved. Check your inbox.</p>
        <p className="mt-2 text-sm text-muted">
          We&apos;ll send this routine, your 7-Day Glow Reset, and occasional
          product notes. Unsubscribe any time.
        </p>
        <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
          {chartHref && (
            <Link
              href={chartHref}
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
            >
              Open personalized routine chart
            </Link>
          )}
          <a
            href="/downloads/glowguide-7-day-glow-reset.pdf"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-border bg-card font-semibold text-foreground hover:border-primary/40 transition-colors"
            download
          >
            Download 7-Day Glow Reset (PDF)
          </a>
        </div>
        <p className="mt-3 text-xs text-muted">
          Printable chart + free Glow Reset PDF. Chart unlock stays on this
          browser.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 p-6 bg-card rounded-2xl border border-border">
      <h2 className="text-lg font-bold text-foreground text-center">
        Email me my routine
      </h2>
      <p className="mt-2 text-sm text-muted text-center">
        Optional — your product list stays on this page either way. We&apos;ll
        also unlock your personalized printable routine chart and the free{" "}
        <span className="text-foreground/80">7-Day Glow Reset</span> PDF.{" "}
        <Link href="/privacy" className="text-primary-ink hover:underline">
          Privacy Policy
        </Link>
      </p>
      <form onSubmit={handleSubmit} className="mt-5 max-w-sm mx-auto space-y-3">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          placeholder="your@email.com"
          autoComplete="email"
          disabled={status === "loading"}
          className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted/60 focus:outline-none focus:border-primary transition-colors"
        />
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="First name (optional)"
          autoComplete="given-name"
          maxLength={80}
          disabled={status === "loading"}
          className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted/60 focus:outline-none focus:border-primary transition-colors"
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full px-6 py-3 rounded-xl bg-foreground text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {status === "loading" ? "Sending..." : "Email me my routine"}
        </button>
        <button
          type="button"
          onClick={() => setStatus("skipped")}
          disabled={status === "loading"}
          className="w-full text-sm text-muted hover:text-primary-ink transition-colors disabled:opacity-40"
        >
          Skip — keep browsing
        </button>
      </form>
      <p className="mt-4 text-xs text-muted text-center max-w-sm mx-auto">
        {PRIVACY_NOTE}
      </p>
    </div>
  );
}
