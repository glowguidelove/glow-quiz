"use client";

import { useMemo, useState } from "react";
import {
  EXAMPLE_INGREDIENT_LIST,
} from "@/data/comedogenic-ingredients";
import {
  analyzeIngredientList,
  PORE_CLOG_DISCLAIMER,
  type PoreFlagCategory,
  type PoreFlagMatch,
} from "@/lib/pore-clog-checker";

const categoryMeta: Record<
  PoreFlagCategory,
  { title: string; badge: string; border: string; bg: string }
> = {
  "often-pore-clogging": {
    title: "Often pore-clogging",
    badge: "bg-primary-light text-primary-dark",
    border: "border-primary/40",
    bg: "bg-primary-light/30",
  },
  fragrance: {
    title: "Fragrance",
    badge: "bg-accent-light text-accent",
    border: "border-accent/40",
    bg: "bg-accent-light/40",
  },
  "possible-irritant": {
    title: "Possible irritant",
    badge: "bg-sage-light text-sage",
    border: "border-sage/40",
    bg: "bg-sage-light/30",
  },
};

function FlagCard({ match }: { match: PoreFlagMatch }) {
  const meta = categoryMeta[match.ingredient.category];
  return (
    <div
      className={`rounded-2xl border ${meta.border} ${meta.bg} p-4`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-semibold text-foreground">
          {match.ingredient.name}
        </h3>
        {typeof match.ingredient.rating === "number" && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-lg ${meta.badge}`}>
            Classic scale ~{match.ingredient.rating}/5
          </span>
        )}
      </div>
      <p className="mt-1 text-xs text-muted">
        Matched “{match.sourceToken}”
      </p>
      <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
        {match.ingredient.note}
      </p>
    </div>
  );
}

export default function PoreClogChecker() {
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState("");

  const result = useMemo(
    () => (submitted.trim() ? analyzeIngredientList(submitted) : null),
    [submitted],
  );

  const runCheck = () => {
    setSubmitted(text);
  };

  const tryExample = () => {
    setText(EXAMPLE_INGREDIENT_LIST);
    setSubmitted(EXAMPLE_INGREDIENT_LIST);
  };

  const clear = () => {
    setText("");
    setSubmitted("");
  };

  return (
    <div className="mt-8 space-y-8">
      <div>
        <label htmlFor="pore-clog-ingredients" className="sr-only">
          Paste ingredient list
        </label>
        <textarea
          id="pore-clog-ingredients"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          placeholder="Paste the full ingredient list here (INCI)…"
          className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary resize-y min-h-[10rem]"
          autoComplete="off"
          spellCheck={false}
        />
        <p className="mt-2 text-sm text-muted">
          Parsing stays in your browser. We do not store the pasted list.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={runCheck}
          className="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
        >
          Check ingredients
        </button>
        <button
          type="button"
          onClick={tryExample}
          className="inline-flex items-center px-5 py-2.5 rounded-xl border border-border bg-card font-semibold text-foreground hover:border-primary/40 transition-colors"
        >
          Try an example
        </button>
        {(text || submitted) && (
          <button
            type="button"
            onClick={clear}
            className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-primary-ink transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {result && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-5">
            <p className="text-sm text-muted">
              Parsed{" "}
              <span className="font-semibold text-foreground">
                {result.tokens.length}
              </span>{" "}
              ingredient
              {result.tokens.length === 1 ? "" : "s"} ·{" "}
              <span className="font-semibold text-foreground">
                {result.flags.length}
              </span>{" "}
              flag{result.flags.length === 1 ? "" : "s"} ·{" "}
              <span className="font-semibold text-foreground">
                {result.unflaggedCount}
              </span>{" "}
              with no flags in our list
            </p>
          </div>

          {(
            [
              "often-pore-clogging",
              "fragrance",
              "possible-irritant",
            ] as PoreFlagCategory[]
          ).map((category) => {
            const items = result.byCategory[category];
            if (items.length === 0) return null;
            const meta = categoryMeta[category];
            return (
              <section key={category}>
                <h2 className="text-xl font-bold text-foreground">
                  {meta.title}{" "}
                  <span className="text-muted font-semibold text-base">
                    ({items.length})
                  </span>
                </h2>
                <div className="mt-3 flex flex-col gap-3">
                  {items.map((match) => (
                    <FlagCard
                      key={`${match.ingredient.id}-${match.sourceToken}`}
                      match={match}
                    />
                  ))}
                </div>
              </section>
            );
          })}

          {result.flags.length === 0 && (
            <div className="rounded-2xl border border-sage/40 bg-sage-light/30 p-5">
              <h2 className="text-lg font-bold text-foreground">
                No flags in our curated list
              </h2>
              <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
                That does not mean the product cannot clog pores or irritate —
                only that none of our tracked names matched. Concentration,
                occlusives not on the list, and your skin still matter.
              </p>
            </div>
          )}

          <p className="text-xs text-muted leading-relaxed">
            {PORE_CLOG_DISCLAIMER}
          </p>
        </div>
      )}
    </div>
  );
}
