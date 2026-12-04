"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ROUTINE_SLOTS,
  buildRoutine,
  formatRoutinePlainText,
  suggestSlotsFromText,
  type RoutineSlotId,
} from "@/lib/routine-builder";
import { VERDICT_LABELS } from "@/lib/ingredient-checker";
import { trackRoutineBuild } from "@/lib/gtag";

export default function RoutineBuilder({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [selected, setSelected] = useState<Set<RoutineSlotId>>(
    () => new Set(["cleanser", "moisturizer", "spf"]),
  );
  const [paste, setPaste] = useState("");
  const [copied, setCopied] = useState(false);
  const [builtOnce, setBuiltOnce] = useState(false);

  const selectedList = useMemo(() => [...selected], [selected]);
  const result = useMemo(() => buildRoutine(selectedList), [selectedList]);

  function toggle(id: RoutineSlotId) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function applyPaste() {
    const { slots } = suggestSlotsFromText(paste);
    if (slots.length === 0) return;
    setSelected((prev) => {
      const next = new Set(prev);
      for (const s of slots) next.add(s);
      return next;
    });
  }

  function onBuildAnalytics() {
    if (builtOnce) return;
    setBuiltOnce(true);
    trackRoutineBuild(selectedList.length);
  }

  async function copyText() {
    onBuildAnalytics();
    const text = formatRoutinePlainText(result);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  function printRoutine() {
    onBuildAnalytics();
    window.print();
  }

  useEffect(() => {
    if (selectedList.length >= 3) onBuildAnalytics();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedList.length]);

  return (
    <div className={compact ? "mt-4" : "mt-8"}>
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-6 print:border-0 print:p-0">
        <h2 className="text-lg font-bold text-foreground print:hidden">
          What are you using?
        </h2>
        <p className="mt-1 text-sm text-muted print:hidden">
          Select product types. We sort morning and night, then flag conflicts
          with the same rules as the{" "}
          {!compact ? (
            <Link
              href="/tools/ingredient-checker"
              className="font-semibold text-primary-ink hover:underline"
            >
              ingredient checker
            </Link>
          ) : (
            "ingredient checker"
          )}
          .
        </p>

        <div className="mt-4 flex flex-wrap gap-2 print:hidden">
          {ROUTINE_SLOTS.map((slot) => {
            const on = selected.has(slot.id);
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => toggle(slot.id)}
                aria-pressed={on}
                className={`rounded-xl px-3 py-1.5 text-sm font-medium transition-colors border ${
                  on
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-foreground border-border hover:border-primary/40"
                }`}
              >
                {slot.label}
              </button>
            );
          })}
        </div>

        <label className="mt-5 block print:hidden">
          <span className="text-sm font-semibold text-foreground">
            Or paste product names / ingredient keywords
          </span>
          <textarea
            value={paste}
            onChange={(e) => setPaste(e.target.value)}
            rows={compact ? 2 : 3}
            placeholder="e.g. CeraVe cleanser, The Ordinary niacinamide, retinol, SPF 50"
            className="mt-2 w-full rounded-xl border border-border bg-white px-3 py-2 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </label>
        <button
          type="button"
          onClick={applyPaste}
          className="mt-2 print:hidden inline-flex items-center rounded-xl border border-border px-3.5 py-1.5 text-sm font-semibold text-primary-ink hover:bg-primary-light/40 transition-colors"
        >
          Add matches from paste
        </button>
      </div>

      <div
        id="routine-builder-result"
        className="mt-6 grid gap-4 sm:grid-cols-2 print:grid-cols-2"
      >
        <RoutineColumn title="Morning (AM)" steps={result.am} empty="No morning steps selected." />
        <RoutineColumn title="Night (PM)" steps={result.pm} empty="No night steps selected." />
      </div>

      {result.conflicts.length > 0 ? (
        <section className="mt-6 rounded-2xl border border-border bg-card p-4 sm:p-5">
          <h3 className="text-base font-bold text-foreground">Conflict flags</h3>
          <ul className="mt-3 space-y-3">
            {result.conflicts.map((c) => (
              <li
                key={`${c.a.id}-${c.b.id}`}
                className="text-sm leading-relaxed"
              >
                <span
                  className={`inline-flex rounded-lg px-2 py-0.5 text-xs font-semibold ${
                    c.verdict === "avoid"
                      ? "bg-red-100 text-red-800"
                      : c.verdict === "caution"
                        ? "bg-amber-100 text-amber-900"
                        : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {VERDICT_LABELS[c.verdict]}
                </span>{" "}
                <span className="font-semibold text-foreground">
                  {c.a.shortName} + {c.b.shortName}
                </span>
                <p className="mt-1 text-foreground/80">{c.reason}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {result.alternateTips.length > 0 ? (
        <section className="mt-6 rounded-2xl border border-border bg-card p-4 sm:p-5">
          <h3 className="text-base font-bold text-foreground">
            Alternating nights &amp; timing
          </h3>
          <ul className="mt-3 space-y-3">
            {result.alternateTips.map((tip) => (
              <li key={tip.title} className="text-sm leading-relaxed">
                <p className="font-semibold text-foreground">{tip.title}</p>
                <p className="mt-0.5 text-foreground/80">{tip.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {result.notes.length > 0 ? (
        <ul className="mt-4 space-y-1.5 text-sm text-muted">
          {result.notes.map((n) => (
            <li key={n}>• {n}</li>
          ))}
        </ul>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <button
          type="button"
          onClick={copyText}
          className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
        >
          {copied ? "Copied" : "Copy routine"}
        </button>
        <button
          type="button"
          onClick={printRoutine}
          className="inline-flex items-center rounded-xl border border-border px-4 py-2 text-sm font-semibold text-foreground hover:border-primary/40 transition-colors"
        >
          Print
        </button>
      </div>
    </div>
  );
}

function RoutineColumn({
  title,
  steps,
  empty,
}: {
  title: string;
  steps: { label: string; reason: string }[];
  empty: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
      <h3 className="text-base font-bold text-primary-ink">{title}</h3>
      {steps.length === 0 ? (
        <p className="mt-3 text-sm text-muted">{empty}</p>
      ) : (
        <ol className="mt-3 space-y-3">
          {steps.map((step, index) => (
            <li key={`${title}-${step.label}`} className="flex gap-3 text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-light text-xs font-bold text-primary-ink">
                {index + 1}
              </span>
              <span>
                <span className="font-semibold text-foreground">{step.label}</span>
                <span className="mt-0.5 block text-foreground/75 leading-relaxed">
                  {step.reason}
                </span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
