"use client";

import { useState } from "react";
import Link from "next/link";
import { getRoutineById } from "@/lib/scoring";
import { answersFromRoutine, loadQuizAnswers } from "@/lib/quiz-session";
import { generateEventId, trackEvent } from "@/lib/pixel";
import { buildFbc, getFbp, getUtmParams } from "@/lib/utm";
import { trackEmailSignup } from "@/lib/gtag";
import type { QuizAnswers } from "@/types";

const PRIVACY_NOTE =
  "We'll email your routine and occasional tips. Unsubscribe anytime.";

interface GuideEmailSignupProps {
  /** First shoppable routine linked from this guide — used for Kit fields/tags. */
  fallbackRoutineId: string;
  guideSlug: string;
}

function resolveAnswers(fallbackRoutineId: string): {
  answers: QuizAnswers;
  routineId: string;
} | null {
  const saved = loadQuizAnswers();
  if (saved) {
    return {
      answers: saved,
      routineId: fallbackRoutineId || "any-any-budget",
    };
  }
  const routine = getRoutineById(fallbackRoutineId);
  if (!routine) return null;
  return {
    answers: answersFromRoutine(routine),
    routineId: routine.id,
  };
}

export default function GuideEmailSignup({
  fallbackRoutineId,
  guideSlug,
}: GuideEmailSignupProps) {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    const resolved = resolveAnswers(fallbackRoutineId);
    if (!resolved) {
      setError("Something went wrong. Try the quiz instead.");
      return;
    }

    setError("");
    setStatus("loading");

    const eventId = generateEventId();
    trackEvent(
      "Lead",
      { content_name: "guide_email_capture", guide_slug: guideSlug },
      { eventID: eventId },
    );
    trackEmailSignup(`guide:${guideSlug}`);

    try {
      await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers: resolved.answers,
          email: trimmed,
          firstName: firstName.trim() || undefined,
          routineId: resolved.routineId,
          eventId,
          utm: getUtmParams(),
          fbc: buildFbc(),
          fbp: getFbp(),
        }),
      });
    } catch {
      /* Confirm locally — Kit may still have received the subscribe. */
    }

    setStatus("done");
  };

  if (status === "done") {
    return (
      <section className="mt-8 p-5 rounded-2xl border border-border bg-card text-center">
        <p className="font-semibold text-foreground">You&apos;re in.</p>
        <p className="mt-2 text-sm text-muted">
          Check your inbox for routine notes and tips.{" "}
          <Link href="/quiz" className="text-primary hover:underline">
            Take the quiz
          </Link>{" "}
          anytime for a fresh match.
        </p>
      </section>
    );
  }

  return (
    <section className="mt-8 p-5 rounded-2xl border border-border bg-card">
      <h2 className="text-base font-bold text-foreground text-center">
        Email me skincare tips
      </h2>
      <p className="mt-1.5 text-sm text-muted text-center">
        Optional. Same list as quiz signups — routine notes and occasional tips.
        No spam, no pre-checked boxes.
      </p>
      <form
        onSubmit={handleSubmit}
        className="mt-4 max-w-sm mx-auto flex flex-col gap-2 sm:flex-row sm:items-stretch"
      >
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
          aria-label="Email"
          className="flex-1 px-4 py-2.5 rounded-xl border-2 border-border bg-background text-foreground text-sm placeholder:text-muted/60 focus:outline-none focus:border-primary transition-colors"
        />
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="First name"
          autoComplete="given-name"
          maxLength={80}
          disabled={status === "loading"}
          aria-label="First name (optional)"
          className="sm:w-28 px-4 py-2.5 rounded-xl border-2 border-border bg-background text-foreground text-sm placeholder:text-muted/60 focus:outline-none focus:border-primary transition-colors"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="px-5 py-2.5 rounded-xl bg-foreground text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 whitespace-nowrap"
        >
          {status === "loading" ? "Sending..." : "Subscribe"}
        </button>
      </form>
      {error && (
        <p className="mt-2 text-sm text-red-500 text-center">{error}</p>
      )}
      <p className="mt-3 text-xs text-muted text-center">{PRIVACY_NOTE}</p>
    </section>
  );
}
