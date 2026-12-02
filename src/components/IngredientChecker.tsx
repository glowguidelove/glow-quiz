"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  findSeoSlugForPair,
  getAllIngredients,
  resolveSelection,
  searchIngredients,
  type ConflictVerdict,
  type Ingredient,
} from "@/lib/ingredient-checker";

const verdictStyles: Record<
  ConflictVerdict,
  { badge: string; border: string; bg: string }
> = {
  fine: {
    badge: "bg-sage-light text-sage",
    border: "border-sage/40",
    bg: "bg-sage-light/30",
  },
  caution: {
    badge: "bg-accent-light text-accent",
    border: "border-accent/40",
    bg: "bg-accent-light/40",
  },
  avoid: {
    badge: "bg-primary-light text-primary-dark",
    border: "border-primary/40",
    bg: "bg-primary-light/30",
  },
};

function Chip({
  ingredient,
  selected,
  onToggle,
}: {
  ingredient: Ingredient;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={selected}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium border transition-colors ${
        selected
          ? "bg-primary text-white border-primary"
          : "bg-card text-foreground border-border hover:border-primary/50"
      }`}
    >
      {ingredient.shortName}
      {ingredient.id === "tretinoin" && (
        <span
          className={`text-[10px] uppercase tracking-wide ${
            selected ? "text-white/80" : "text-muted"
          }`}
        >
          Rx
        </span>
      )}
    </button>
  );
}

export default function IngredientChecker() {
  const all = useMemo(() => getAllIngredients(), []);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => searchIngredients(query), [query]);

  const results = useMemo(
    () => resolveSelection(selected),
    [selected]
  );

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const clear = () => {
    setSelected([]);
    setQuery("");
  };

  const selectedIngredients = selected
    .map((id) => all.find((ing) => ing.id === id))
    .filter((ing): ing is Ingredient => Boolean(ing));

  return (
    <div className="mt-8 space-y-8">
      <div>
        <label htmlFor="ingredient-search" className="sr-only">
          Search ingredients
        </label>
        <input
          id="ingredient-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search actives (retinol, niacinamide, AHA…)"
          className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
          autoComplete="off"
        />
        <p className="mt-2 text-sm text-muted">
          Pick at least two ingredients. Results compare every pair.
        </p>
      </div>

      {selectedIngredients.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted">
            Selected
          </span>
          {selectedIngredients.map((ing) => (
            <button
              key={ing.id}
              type="button"
              onClick={() => toggle(ing.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium bg-primary text-white"
            >
              {ing.shortName}
              <span aria-hidden="true" className="opacity-80">
                ×
              </span>
            </button>
          ))}
          <button
            type="button"
            onClick={clear}
            className="text-sm text-muted hover:text-primary transition-colors"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {filtered.map((ing) => (
          <Chip
            key={ing.id}
            ingredient={ing}
            selected={selected.includes(ing.id)}
            onToggle={() => toggle(ing.id)}
          />
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted">No ingredients match that search.</p>
        )}
      </div>

      {selected.length === 1 && (
        <p className="text-sm text-muted animate-fade-in">
          Select one more ingredient to check compatibility.
        </p>
      )}

      {results.length > 0 && (
        <div className="space-y-4 animate-slide-up">
          <h2 className="text-xl font-bold text-foreground">
            Compatibility results
          </h2>
          {results.map((result) => {
            const styles = verdictStyles[result.verdict];
            const seoSlug = findSeoSlugForPair(result.a.id, result.b.id);
            return (
              <article
                key={`${result.a.id}-${result.b.id}`}
                className={`p-5 rounded-2xl border ${styles.border} ${styles.bg}`}
              >
                <div className="flex flex-wrap items-center gap-2 justify-between">
                  <h3 className="font-bold text-foreground">
                    {result.a.shortName} + {result.b.shortName}
                  </h3>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${styles.badge}`}
                  >
                    {result.label}
                  </span>
                </div>
                <p className="mt-3 text-sm text-foreground/80 leading-relaxed">
                  {result.reason}
                </p>
                <p className="mt-3 text-sm text-foreground/80 leading-relaxed">
                  <span className="font-semibold text-foreground">
                    Routine tip:{" "}
                  </span>
                  {result.routineTip}
                </p>
                {seoSlug && (
                  <Link
                    href={`/tools/ingredient-checker/${seoSlug}`}
                    className="mt-3 inline-flex text-sm font-semibold text-primary hover:underline"
                  >
                    Full guide for this pair →
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
