"use client";

import { useState } from "react";
import Link from "next/link";
import { getRoutineById } from "@/lib/scoring";
import { answersFromRoutine, loadQuizAnswers } from "@/lib/quiz-session";
import { generateEventId, trackEvent } from "@/lib/pixel";
import { buildFbc, getFbp, getUtmParams } from "@/lib/utm";
import { trackEmailSignup } from "@/lib/gtag";
import type { QuizAnswers } from "@/types";

export type SignupSource = "footer" | "guide-end";

interface GlowResetSignupProps {
  source: SignupSource;
  /** Used for Kit fields when source is guide-end. */
  guideSlug?: string;
  fallbackRoutineId?: string;
  /** Compact layout for the site footer. */
  compact?: boolean;
}

const DEFAULT_ROUTINE = "any-any-budget";

function resolveAnswers(fallbackRoutineId: string): {
  answers: QuizAnswers;
  routineId: string;
} | null {
  const saved = loadQuizAnswers();
  if (saved) {
    return {
      answers: saved,
      routineId: fallbackRoutineId || DEFAULT_ROUTINE,
    };
  }
  const routine = getRoutineById(fallbackRoutineId || DEFAULT_ROUTINE);
  if (!routine) return null;
  return {
    answers: answersFromRoutine(routine),
    routineId: routine.id,
  };
}

export default function GlowResetSignup({
  source,
  guideSlug,
  fallbackRoutineId = DEFAULT_ROUTINE,
  compact = false,
}: GlowResetSignupProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "warn">(
    "idle",
  );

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
      {
        content_name:
          source === "footer" ? "footer_email_capture" : "guide_email_capture",
        ...(guideSlug ? { guide_slug: guideSlug } : {}),
        signup_source: source,
      },
      { eventID: eventId },
    );
    trackEmailSignup(
      source === "footer" ? "footer" : `guide:${guideSlug ?? "end"}`,
    );

    try {
      const res = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers: resolved.answers,
          email: trimmed,
          routineId: resolved.routineId,
          eventId,
          source,
          utm: getUtmParams(),
          fbc: buildFbc(),
          fbp: getFbp(),
        }),
      });

      if (!res.ok) {
        setStatus("idle");
        setError("We could not save that email. Please try again.");
        return;
      }

      const data = (await res.json()) as {
        success?: boolean;
        kitSubscribed?: boolean;
        kitError?: string;
      };

      if (data.kitError === "missing_env") {
        setStatus("warn");
        return;
      }

      if (data.kitSubscribed === false && data.kitError) {
        setStatus("warn");
        return;
      }
    } catch {
      setStatus("idle");
      setError("Network hiccup — please try again in a moment.");
      return;
    }

    setStatus("done");
  };

  if (status === "done") {
    return (
      <div
        className={
          compact
            ? "w-full max-w-md mx-auto text-center"
            : "mt-8 p-5 rounded-2xl border border-border bg-card text-center"
        }
      >
        <p className="font-semibold text-foreground">You&apos;re in.</p>
        <p className="mt-2 text-sm text-muted">
          Check your inbox for the 7-Day Glow Reset and occasional tips.{" "}
          <Link href="/quiz" className="text-primary-ink hover:underline">
            Take the quiz
          </Link>{" "}
          anytime for a matched routine.
        </p>
      </div>
    );
  }

  if (status === "warn") {
    return (
      <div
        className={
          compact
            ? "w-full max-w-md mx-auto text-center"
            : "mt-8 p-5 rounded-2xl border border-border bg-card text-center"
        }
      >
        <p className="font-semibold text-foreground">Thanks for signing up.</p>
        <p className="mt-2 text-sm text-muted">
          Email delivery is temporarily unavailable. You can still{" "}
          <a
            href="/downloads/glowguide-7-day-glow-reset.pdf"
            className="text-primary-ink hover:underline"
            download
          >
            download the 7-Day Glow Reset PDF
          </a>{" "}
          or{" "}
          <Link href="/quiz" className="text-primary-ink hover:underline">
            take the quiz
          </Link>
          .
        </p>
      </div>
    );
  }

  const shell = compact
    ? "w-full max-w-lg mx-auto"
    : "mt-8 p-5 rounded-2xl border border-border bg-card";

  return (
    <div className={shell}>
      <h2
        className={`font-bold text-foreground text-center ${
          compact ? "text-sm" : "text-base"
        }`}
      >
        Get the free 7-Day Glow Reset by email
      </h2>
      <p
        className={`mt-1.5 text-muted text-center ${
          compact ? "text-xs" : "text-sm"
        }`}
      >
        Short printable plan plus occasional product notes. Unsubscribe anytime.
      </p>
      <form
        onSubmit={handleSubmit}
        className={`mt-4 flex flex-col gap-2 sm:flex-row sm:items-stretch ${
          compact ? "max-w-md mx-auto" : "max-w-sm mx-auto"
        }`}
      >
        <label htmlFor={`glow-reset-email-${source}`} className="sr-only">
          Email address
        </label>
        <input
          id={`glow-reset-email-${source}`}
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          placeholder="your@email.com"
          autoComplete="email"
          disabled={status === "loading"}
          required
          className="flex-1 px-4 py-2.5 rounded-xl border-2 border-border bg-background text-foreground text-sm placeholder:text-muted/60 focus:outline-none focus:border-primary transition-colors"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="px-5 py-2.5 rounded-xl bg-foreground text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 whitespace-nowrap"
        >
          {status === "loading" ? "Sending..." : "Send me the PDF"}
        </button>
      </form>
      {error && (
        <p className="mt-2 text-sm text-red-500 text-center" role="alert">
          {error}
        </p>
      )}
      <p className="mt-3 text-xs text-muted text-center">
        <Link href="/privacy" className="hover:text-primary-ink transition-colors">
          Privacy Policy
        </Link>
        . Not medical advice.
      </p>
    </div>
  );
}
