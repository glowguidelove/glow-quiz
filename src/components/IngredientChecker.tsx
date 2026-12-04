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
import {
  glossaryPath,
  glossarySlugForCheckerId,
} from "@/lib/ingredient-glossary";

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

function IngredientName({
  ingredient,
  glossaryHref,
  className,
  openInNewTab,
}: {
  ingredient: Ingredient;
  glossaryHref?: string;
  className?: string;
  openInNewTab?: boolean;
}) {
  const label = (
    <>
      {ingredient.shortName}
      {ingredient.id === "tretinoin" && (
        <span className="ml-1 text-[10px] uppercase tracking-wide opacity-80">
          Rx
        </span>
      )}
    </>
  );

  if (!glossaryHref) {
    return <span className={className}>{label}</span>;
  }

  return (
    <Link
      href={glossaryHref}
      className={className}
      title={`${ingredient.shortName} glossary`}
      {...(openInNewTab
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {label}
    </Link>
  );
}

function Chip({
  ingredient,
  selected,
  onToggle,
  glossaryHref,
  openInNewTab,
}: {
  ingredient: Ingredient;
  selected: boolean;
  onToggle: () => void;
  glossaryHref?: string;
  openInNewTab?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-stretch overflow-hidden rounded-xl text-sm font-medium border transition-colors ${
        selected
          ? "bg-primary text-white border-primary"
          : "bg-card text-foreground border-border hover:border-primary/50"
      }`}
    >
      <IngredientName
        ingredient={ingredient}
        glossaryHref={glossaryHref}
        openInNewTab={openInNewTab}
        className={`inline-flex items-center px-3 py-1.5 ${
          glossaryHref
            ? selected
              ? "hover:underline"
              : "hover:text-primary-ink"
            : ""
        }`}
      />
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={selected}
        aria-label={`${selected ? "Deselect" : "Select"} ${ingredient.shortName}`}
        className={`px-2.5 border-l ${
          selected
            ? "border-white/30 hover:bg-primary-dark"
            : "border-border hover:bg-primary-light/40"
        }`}
      >
        {selected ? "×" : "+"}
      </button>
    </span>
  );
}

export default function IngredientChecker({
  compact = false,
}: {
  compact?: boolean;
}) {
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
    <div className={`${compact ? "mt-4" : "mt-8"} space-y-6 sm:space-y-8`}>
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
          {!compact && (
            <>
              {" "}
              Linked names open the{" "}
              <Link
                href="/ingredients"
                className="font-semibold text-primary-ink hover:underline"
              >
                ingredient glossary
              </Link>
              .
            </>
          )}
        </p>
      </div>

      {selectedIngredients.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted">
            Selected
          </span>
          {selectedIngredients.map((ing) => {
            const glossarySlug = glossarySlugForCheckerId(ing.id);
            return (
              <Chip
                key={ing.id}
                ingredient={ing}
                selected
                onToggle={() => toggle(ing.id)}
                openInNewTab={compact}
                glossaryHref={
                  glossarySlug ? glossaryPath(glossarySlug) : undefined
                }
              />
            );
          })}
          <button
            type="button"
            onClick={clear}
            className="text-sm text-muted hover:text-primary-ink transition-colors"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {filtered.map((ing) => {
          const glossarySlug = glossarySlugForCheckerId(ing.id);
          return (
            <Chip
              key={ing.id}
              ingredient={ing}
              selected={selected.includes(ing.id)}
              onToggle={() => toggle(ing.id)}
              openInNewTab={compact}
              glossaryHref={
                glossarySlug ? glossaryPath(glossarySlug) : undefined
              }
            />
          );
        })}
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
                    <IngredientName
                      ingredient={result.a}
                      openInNewTab={compact}
                      glossaryHref={
                        glossarySlugForCheckerId(result.a.id)
                          ? glossaryPath(
                              glossarySlugForCheckerId(result.a.id)!,
                            )
                          : undefined
                      }
                      className="hover:text-primary-ink hover:underline"
                    />
                    {" + "}
                    <IngredientName
                      ingredient={result.b}
                      openInNewTab={compact}
                      glossaryHref={
                        glossarySlugForCheckerId(result.b.id)
                          ? glossaryPath(
                              glossarySlugForCheckerId(result.b.id)!,
                            )
                          : undefined
                      }
                      className="hover:text-primary-ink hover:underline"
                    />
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
                    className="mt-3 inline-flex text-sm font-semibold text-primary-ink hover:underline"
                    {...(compact
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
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
