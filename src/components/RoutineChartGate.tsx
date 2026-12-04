"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import RoutineChartView from "@/components/RoutineChartView";
import {
  CHART_ROUTINE_KEY,
  CHART_UNLOCK_KEY,
  chartPath,
  getUnlockedChartRoutineId,
  isRoutineChartUnlocked,
  unlockRoutineChart,
} from "@/lib/chart-unlock";
import { trackEmailSignup } from "@/lib/gtag";
import { generateEventId, trackEvent } from "@/lib/pixel";
import {
  answersFromRoutine,
  loadQuizAnswers,
} from "@/lib/quiz-session";
import {
  buildRoutineChart,
  resolveChartRoutine,
} from "@/lib/routine-chart";
import { buildFbc, getFbp, getUtmParams } from "@/lib/utm";

function subscribeUnlock(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = (event: StorageEvent) => {
    if (
      !event.key ||
      event.key === CHART_UNLOCK_KEY ||
      event.key === CHART_ROUTINE_KEY
    ) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}

function getUnlockSnapshot() {
  return isRoutineChartUnlocked()
    ? getUnlockedChartRoutineId() ?? "unlocked"
    : "";
}

function getServerUnlockSnapshot() {
  return "";
}

export default function RoutineChartGate({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const routineFromQuery = searchParams.get("r");
  const unlockSnapshot = useSyncExternalStore(
    subscribeUnlock,
    getUnlockSnapshot,
    getServerUnlockSnapshot,
  );

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [localUnlock, setLocalUnlock] = useState(false);

  const unlocked = Boolean(unlockSnapshot) || localUnlock;

  // unlockSnapshot / localUnlock re-run the memo after email unlock or storage changes.
  const chart = useMemo(() => {
    const resolved = resolveChartRoutine({
      slug,
      routineIdFromQuery: routineFromQuery,
      routineIdFromUnlock: getUnlockedChartRoutineId(),
      quizAnswers: typeof window !== "undefined" ? loadQuizAnswers() : null,
    });
    if (!resolved) return null;
    return buildRoutineChart(resolved.routine, resolved.parsed);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- localUnlock/unlockSnapshot bust cache after gate opens
  }, [slug, routineFromQuery, unlockSnapshot, localUnlock]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    const resolved = resolveChartRoutine({
      slug,
      routineIdFromQuery: routineFromQuery,
      routineIdFromUnlock: getUnlockedChartRoutineId(),
      quizAnswers: loadQuizAnswers(),
    });
    if (!resolved) {
      setFormError("This chart link is invalid. Retake the quiz.");
      return;
    }

    setFormError("");
    setSubmitting(true);

    const answers = loadQuizAnswers() ?? answersFromRoutine(resolved.routine);
    const eventId = generateEventId();
    trackEvent(
      "Lead",
      { content_name: "routine_chart_email_capture" },
      { eventID: eventId },
    );
    trackEmailSignup("routine_chart");

    try {
      await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers,
          email: trimmed,
          firstName: firstName.trim() || undefined,
          routineId: resolved.routine.id,
          eventId,
          utm: getUtmParams(),
          fbc: buildFbc(),
          fbp: getFbp(),
        }),
      });
    } catch {
      /* Same soft-fail pattern as SaveRoutine — still unlock the chart. */
    }

    unlockRoutineChart({ routineId: resolved.routine.id, slug });
    setLocalUnlock(true);
    setSubmitting(false);
  };

  if (!chart) {
    return (
      <div className="max-w-lg mx-auto py-16 px-4 text-center">
        <h1 className="text-2xl font-bold text-foreground">Chart not found</h1>
        <p className="mt-3 text-muted">
          That skin and concern combo is not valid.
        </p>
        <Link
          href="/quiz"
          className="mt-6 inline-flex px-6 py-3 rounded-xl bg-primary text-white font-semibold"
        >
          Take the quiz
        </Link>
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="max-w-lg mx-auto py-16 px-4">
        <p className="text-sm font-semibold text-primary-ink">Unlock your chart</p>
        <h1 className="mt-2 text-3xl font-bold text-foreground tracking-tight">
          {chart.skinLabel} · {chart.concernLabel} routine chart
        </h1>
        <p className="mt-3 text-foreground/80 leading-relaxed">
          Same gate as the 7-Day Glow Reset: leave your email to unlock your
          personalized printable AM/PM chart. The generic Glow Reset PDF stays
          available too.
        </p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-3">
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setFormError("");
            }}
            placeholder="your@email.com"
            autoComplete="email"
            disabled={submitting}
            className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted/60 focus:outline-none focus:border-primary"
          />
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First name (optional)"
            autoComplete="given-name"
            maxLength={80}
            disabled={submitting}
            className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted/60 focus:outline-none focus:border-primary"
          />
          {formError && <p className="text-sm text-red-500">{formError}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-full px-6 py-3 rounded-xl bg-foreground text-white font-semibold hover:opacity-90 disabled:opacity-60"
          >
            {submitting
              ? "Unlocking..."
              : "Email me my routine + unlock chart"}
          </button>
        </form>
        <p className="mt-4 text-xs text-muted text-center">
          We&apos;ll email your routine and occasional tips. Unsubscribe anytime.{" "}
          <Link href="/privacy" className="text-primary-ink hover:underline">
            Privacy Policy
          </Link>
        </p>
        <p className="mt-6 text-sm text-center text-muted">
          No quiz yet?{" "}
          <Link href="/quiz" className="text-primary-ink hover:underline">
            Take the 60-second quiz
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="print:hidden flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <Link
            href={`/routines/${chart.routine.id}`}
            className="text-sm text-muted hover:text-primary-ink transition-colors"
          >
            &larr; Back to full routine
          </Link>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
            >
              Print / Save as PDF
            </button>
            <a
              href="/downloads/glowguide-7-day-glow-reset.pdf"
              download
              className="inline-flex items-center px-5 py-2.5 rounded-xl border border-border bg-card font-semibold text-foreground hover:border-primary/40 transition-colors"
            >
              7-Day Glow Reset PDF
            </a>
          </div>
        </div>

        <RoutineChartView chart={chart} />

        <p className="print:hidden mt-8 text-center text-xs text-muted">
          Bookmark{" "}
          <span className="font-mono text-foreground/70">
            {chartPath(chart.slug, chart.routine.id)}
          </span>{" "}
          after unlocking on this browser.
        </p>
      </div>
    </div>
  );
}
