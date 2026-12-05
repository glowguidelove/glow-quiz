"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  filterSunscreens,
  type FilterType,
  type FinishTag,
  type SkinTypeTag,
  type WhiteCastRisk,
} from "@/data/sunscreen-catalog";
import {
  AFFILIATE_REL,
  canadaOptionForAmazonUrl,
  canadaOptionForAsin,
} from "@/lib/affiliate";
import { trackSunscreenFinder } from "@/lib/gtag";

type Market = "us" | "canada";

const SKIN_OPTIONS: Array<{ id: SkinTypeTag | "any"; label: string }> = [
  { id: "any", label: "Any" },
  { id: "oily", label: "Oily" },
  { id: "dry", label: "Dry" },
  { id: "combination", label: "Combination" },
  { id: "sensitive", label: "Sensitive" },
  { id: "acne-prone", label: "Acne-prone" },
  { id: "normal", label: "Normal" },
];

const FINISH_OPTIONS: Array<{ id: FinishTag | "any"; label: string }> = [
  { id: "any", label: "Any" },
  { id: "matte", label: "Matte" },
  { id: "dewy", label: "Dewy" },
  { id: "natural", label: "Natural" },
];

const CAST_OPTIONS: Array<{ id: WhiteCastRisk | "any"; label: string }> = [
  { id: "any", label: "Any" },
  { id: "low", label: "Low" },
  { id: "medium", label: "Medium" },
  { id: "high", label: "High" },
];

const FILTER_OPTIONS: Array<{ id: FilterType | "any"; label: string }> = [
  { id: "any", label: "Any" },
  { id: "mineral", label: "Mineral" },
  { id: "chemical", label: "Chemical" },
  { id: "hybrid", label: "Hybrid" },
];

const TINTED_OPTIONS = [
  { id: "any" as const, label: "Any" },
  { id: "yes" as const, label: "Tinted" },
  { id: "no" as const, label: "Not tinted" },
];

function SelectField<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: T;
  options: Array<{ id: T; label: string }>;
  onChange: (value: T) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-foreground"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="mt-2 w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
      >
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function SunscreenFinder() {
  const [skinType, setSkinType] = useState<SkinTypeTag | "any">("any");
  const [finish, setFinish] = useState<FinishTag | "any">("any");
  const [whiteCastRisk, setWhiteCastRisk] = useState<WhiteCastRisk | "any">(
    "any",
  );
  const [filterType, setFilterType] = useState<FilterType | "any">("any");
  const [tinted, setTinted] = useState<"yes" | "no" | "any">("any");
  const [market, setMarket] = useState<Market>("us");
  const [hasSearched, setHasSearched] = useState(false);

  const results = useMemo(
    () =>
      filterSunscreens({
        skinType,
        finish,
        whiteCastRisk,
        filterType,
        tinted,
      }),
    [skinType, finish, whiteCastRisk, filterType, tinted],
  );

  useEffect(() => {
    if (!hasSearched) return;
    trackSunscreenFinder(results.length);
  }, [hasSearched, results.length, skinType, finish, whiteCastRisk, filterType, tinted, market]);

  const applyFilters = () => {
    setHasSearched(true);
  };

  return (
    <div className="mt-8 space-y-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          id="spf-skin"
          label="Skin type"
          value={skinType}
          options={SKIN_OPTIONS}
          onChange={setSkinType}
        />
        <SelectField
          id="spf-finish"
          label="Finish"
          value={finish}
          options={FINISH_OPTIONS}
          onChange={setFinish}
        />
        <SelectField
          id="spf-cast"
          label="White cast risk"
          value={whiteCastRisk}
          options={CAST_OPTIONS}
          onChange={setWhiteCastRisk}
        />
        <SelectField
          id="spf-filter"
          label="Filter type"
          value={filterType}
          options={FILTER_OPTIONS}
          onChange={setFilterType}
        />
        <SelectField
          id="spf-tinted"
          label="Tinted"
          value={tinted}
          options={TINTED_OPTIONS}
          onChange={setTinted}
        />
        <fieldset>
          <legend className="text-sm font-semibold text-foreground">
            Market
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(
              [
                { id: "us", label: "United States" },
                { id: "canada", label: "Canada" },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setMarket(option.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                  market === option.id
                    ? "bg-primary text-white border-primary"
                    : "bg-card text-foreground border-border hover:border-primary/40"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <button
        type="button"
        onClick={applyFilters}
        className="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
      >
        Show matching SPF
      </button>

      {hasSearched && (
        <div className="space-y-4">
          <p className="text-sm text-muted">
            {results.length} match{results.length === 1 ? "" : "es"} from our
            curated catalog
          </p>

          {results.length === 0 && (
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="text-sm text-foreground/80 leading-relaxed">
                No catalog picks match every filter. Loosen one filter — finish
                or white cast often narrows the list too far — or browse the{" "}
                <Link
                  href="/guides/best-sunscreen-for-oily-skin"
                  className="font-semibold text-primary-ink hover:underline"
                >
                  oily-skin SPF guide
                </Link>{" "}
                and{" "}
                <Link
                  href="/guides/best-sunscreen-for-dry-skin"
                  className="font-semibold text-primary-ink hover:underline"
                >
                  dry-skin SPF guide
                </Link>
                .
              </p>
            </div>
          )}

          <div className="flex flex-col gap-4">
            {results.map((pick) => {
              const canada =
                market === "canada"
                  ? pick.amazonAsin
                    ? canadaOptionForAsin(pick.amazonAsin)
                    : pick.amazonUrl
                      ? canadaOptionForAmazonUrl(pick.amazonUrl)
                      : null
                  : null;
              const primaryHref =
                market === "canada" && canada ? canada.url : pick.affiliateUrl;
              const primaryLabel =
                market === "canada" && canada
                  ? `Shop on ${canada.label}`
                  : "Shop this SPF";
              const showUsFallback = market === "canada" && !canada;

              const tags = [
                pick.spf ? `SPF ${pick.spf}` : null,
                pick.finish,
                pick.filterType,
                pick.whiteCastRisk ? `${pick.whiteCastRisk} white cast` : null,
                pick.tinted === true
                  ? "Tinted"
                  : pick.tinted === false
                    ? "Not tinted"
                    : null,
              ].filter(Boolean) as string[];

              return (
                <article
                  key={pick.id}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-primary-ink">
                        {pick.brand}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-foreground">
                        {pick.name}
                      </h3>
                    </div>
                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-semibold px-2 py-1 rounded-lg bg-primary-light/40 text-primary-dark"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <p className="mt-3 text-sm text-foreground/80 leading-relaxed">
                    {pick.blurb}
                  </p>
                  {pick.skinTypes.length > 0 && (
                    <p className="mt-2 text-xs text-muted">
                      Skin notes: {pick.skinTypes.join(", ")}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={primaryHref}
                      target="_blank"
                      rel={AFFILIATE_REL}
                      data-placement="sunscreen_finder"
                      data-product-name={pick.name}
                      className="inline-flex items-center px-4 py-2 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors"
                    >
                      {primaryLabel}
                    </a>
                    {showUsFallback && (
                      <a
                        href={pick.affiliateUrl}
                        target="_blank"
                        rel={AFFILIATE_REL}
                        data-placement="sunscreen_finder_us"
                        data-product-name={pick.name}
                        className="inline-flex items-center px-4 py-2 rounded-xl border border-border bg-card text-sm font-semibold text-foreground hover:border-primary/40 transition-colors"
                      >
                        Shop US listing
                      </a>
                    )}
                    {pick.amazonUrl &&
                      market === "us" &&
                      pick.amazonUrl !== pick.affiliateUrl && (
                        <a
                          href={pick.amazonUrl}
                          target="_blank"
                          rel={AFFILIATE_REL}
                          data-placement="sunscreen_finder_amazon"
                          data-product-name={pick.name}
                          className="inline-flex items-center px-4 py-2 rounded-xl border border-border bg-card text-sm font-semibold text-foreground hover:border-primary/40 transition-colors"
                        >
                          Also on Amazon
                        </a>
                      )}
                    {pick.dermstoreUrl && market === "us" && (
                      <a
                        href={pick.dermstoreUrl}
                        target="_blank"
                        rel={AFFILIATE_REL}
                        data-placement="sunscreen_finder_dermstore"
                        data-product-name={pick.name}
                        className="inline-flex items-center px-4 py-2 rounded-xl border border-border bg-card text-sm font-semibold text-foreground hover:border-primary/40 transition-colors"
                      >
                        Dermstore search
                      </a>
                    )}
                    <Link
                      href={`/guides/${pick.guideSlug}`}
                      className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold text-primary-ink hover:underline"
                    >
                      Related guide
                    </Link>
                  </div>
                  {showUsFallback && (
                    <p className="mt-3 text-xs text-muted leading-relaxed">
                      No curated Canada listing for this ASIN yet — showing the
                      US shop link.
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
