"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { trackRoutineCostCalc } from "@/lib/gtag";

type SizeUnit = "ml" | "oz";
type Frequency = "day" | "week";

type CostRow = {
  id: string;
  name: string;
  price: string;
  size: string;
  unit: SizeUnit;
  uses: string;
  frequency: Frequency;
  amountPerUse: string;
};

type ComputedRow = CostRow & {
  costPerDay: number;
  costPerMonth: number;
  costPerYear: number;
  valid: boolean;
};

const DEFAULT_AMOUNT_ML = "0.3";

const DUPE_KEYWORD_MAP: Array<{ keywords: string[]; slug: string; label: string }> = [
  {
    keywords: ["supergoop", "unseen"],
    slug: "supergoop-unseen-sunscreen-dupe",
    label: "Supergoop Unseen dupe",
  },
  {
    keywords: ["glow recipe", "dew drops", "dew drop"],
    slug: "glow-recipe-dew-drops-dupe",
    label: "Glow Recipe Dew Drops dupe",
  },
  {
    keywords: ["drunk elephant", "protini"],
    slug: "drunk-elephant-protini-dupe",
    label: "Drunk Elephant Protini dupe",
  },
  {
    keywords: ["drunk elephant", "lala"],
    slug: "drunk-elephant-lala-retro-dupe",
    label: "Drunk Elephant Lala Retro dupe",
  },
  {
    keywords: ["la mer"],
    slug: "la-mer-moisturizing-cream-dupe",
    label: "La Mer cream dupe",
  },
  {
    keywords: ["skinceuticals", "ce ferulic", "c e ferulic"],
    slug: "skinceuticals-ce-ferulic-dupe",
    label: "SkinCeuticals CE Ferulic dupe",
  },
  {
    keywords: ["skinceuticals", "phloretin"],
    slug: "skinceuticals-phloretin-cf-dupe",
    label: "SkinCeuticals Phloretin CF dupe",
  },
  {
    keywords: ["tatcha", "water cream"],
    slug: "tatcha-water-cream-dupe",
    label: "Tatcha Water Cream dupe",
  },
  {
    keywords: ["tatcha", "dewy"],
    slug: "tatcha-dewy-skin-cream-dupe",
    label: "Tatcha Dewy Skin Cream dupe",
  },
  {
    keywords: ["sunday riley", "good genes"],
    slug: "sunday-riley-good-genes-dupe",
    label: "Sunday Riley Good Genes dupe",
  },
];

function newRow(): CostRow {
  return {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `row-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: "",
    price: "",
    size: "",
    unit: "ml",
    uses: "1",
    frequency: "day",
    amountPerUse: DEFAULT_AMOUNT_ML,
  };
}

function toMl(size: number, unit: SizeUnit): number {
  return unit === "oz" ? size * 29.5735 : size;
}

function parsePositive(value: string): number | null {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

function formatMoney(n: number): string {
  return n.toLocaleString(undefined, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: n < 1 ? 3 : 2,
  });
}

function matchDupes(name: string): Array<{ slug: string; label: string }> {
  const lower = name.trim().toLowerCase();
  if (!lower) return [];
  const hits: Array<{ slug: string; label: string }> = [];
  for (const entry of DUPE_KEYWORD_MAP) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      hits.push({ slug: entry.slug, label: entry.label });
    }
  }
  return hits;
}

export default function RoutineCostCalculator() {
  const [rows, setRows] = useState<CostRow[]>([newRow()]);
  const [showResults, setShowResults] = useState(false);

  const computed: ComputedRow[] = useMemo(() => {
    return rows.map((row) => {
      const price = parsePositive(row.price);
      const size = parsePositive(row.size);
      const uses = parsePositive(row.uses);
      const amount = parsePositive(row.amountPerUse);
      if (price === null || size === null || uses === null || amount === null) {
        return {
          ...row,
          costPerDay: 0,
          costPerMonth: 0,
          costPerYear: 0,
          valid: false,
        };
      }
      const sizeMl = toMl(size, row.unit);
      if (sizeMl <= 0) {
        return {
          ...row,
          costPerDay: 0,
          costPerMonth: 0,
          costPerYear: 0,
          valid: false,
        };
      }
      const costPerUse = (price / sizeMl) * amount;
      const usesPerDay = row.frequency === "week" ? uses / 7 : uses;
      const costPerDay = costPerUse * usesPerDay;
      return {
        ...row,
        costPerDay,
        costPerMonth: costPerDay * 30,
        costPerYear: costPerDay * 365,
        valid: true,
      };
    });
  }, [rows]);

  const validRows = computed.filter((row) => row.valid);
  const totals = validRows.reduce(
    (acc, row) => ({
      day: acc.day + row.costPerDay,
      month: acc.month + row.costPerMonth,
      year: acc.year + row.costPerYear,
    }),
    { day: 0, month: 0, year: 0 },
  );
  const mostExpensive =
    validRows.length > 0
      ? validRows.reduce((a, b) => (b.costPerDay > a.costPerDay ? b : a))
      : null;

  const dupeSuggestions = useMemo(() => {
    const map = new Map<string, { slug: string; label: string }>();
    for (const row of rows) {
      for (const hit of matchDupes(row.name)) {
        map.set(hit.slug, hit);
      }
    }
    return [...map.values()];
  }, [rows]);

  const updateRow = (id: string, patch: Partial<CostRow>) => {
    setShowResults(false);
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    );
  };

  const addRow = () => {
    setShowResults(false);
    setRows((prev) => [...prev, newRow()]);
  };

  const removeRow = (id: string) => {
    setShowResults(false);
    setRows((prev) => (prev.length <= 1 ? prev : prev.filter((r) => r.id !== id)));
  };

  const runCalc = () => {
    setShowResults(true);
    trackRoutineCostCalc(
      validRows.length ||
        rows.filter((r) => r.name.trim() || r.price.trim()).length ||
        rows.length,
    );
  };

  return (
    <div className="mt-8 space-y-8">
      <div className="space-y-4">
        {rows.map((row, index) => (
          <div
            key={row.id}
            className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-foreground">
                Product {index + 1}
              </p>
              {rows.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  className="text-sm font-medium text-muted hover:text-primary-ink transition-colors"
                >
                  Remove
                </button>
              )}
            </div>

            <div>
              <label
                htmlFor={`cost-name-${row.id}`}
                className="block text-sm font-semibold text-foreground"
              >
                Name
              </label>
              <input
                id={`cost-name-${row.id}`}
                value={row.name}
                onChange={(e) => updateRow(row.id, { name: e.target.value })}
                placeholder="e.g. vitamin C serum"
                className="mt-2 w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`cost-price-${row.id}`}
                  className="block text-sm font-semibold text-foreground"
                >
                  Price paid ($)
                </label>
                <input
                  id={`cost-price-${row.id}`}
                  inputMode="decimal"
                  value={row.price}
                  onChange={(e) => updateRow(row.id, { price: e.target.value })}
                  placeholder="What you paid"
                  className="mt-2 w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                />
              </div>
              <div>
                <label
                  htmlFor={`cost-size-${row.id}`}
                  className="block text-sm font-semibold text-foreground"
                >
                  Size
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id={`cost-size-${row.id}`}
                    inputMode="decimal"
                    value={row.size}
                    onChange={(e) => updateRow(row.id, { size: e.target.value })}
                    placeholder="30"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                  />
                  <select
                    value={row.unit}
                    onChange={(e) =>
                      updateRow(row.id, { unit: e.target.value as SizeUnit })
                    }
                    aria-label="Size unit"
                    className="px-3 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                  >
                    <option value="ml">ml</option>
                    <option value="oz">oz</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`cost-uses-${row.id}`}
                  className="block text-sm font-semibold text-foreground"
                >
                  Uses
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id={`cost-uses-${row.id}`}
                    inputMode="decimal"
                    value={row.uses}
                    onChange={(e) => updateRow(row.id, { uses: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                  />
                  <select
                    value={row.frequency}
                    onChange={(e) =>
                      updateRow(row.id, {
                        frequency: e.target.value as Frequency,
                      })
                    }
                    aria-label="Use frequency"
                    className="px-3 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                  >
                    <option value="day">per day</option>
                    <option value="week">per week</option>
                  </select>
                </div>
              </div>
              <div>
                <label
                  htmlFor={`cost-amount-${row.id}`}
                  className="block text-sm font-semibold text-foreground"
                >
                  Amount per use (editable default)
                </label>
                <div className="mt-2 flex gap-2 items-center">
                  <input
                    id={`cost-amount-${row.id}`}
                    inputMode="decimal"
                    value={row.amountPerUse}
                    onChange={(e) =>
                      updateRow(row.id, { amountPerUse: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                  />
                  <span className="text-sm text-muted shrink-0">ml</span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  Default {DEFAULT_AMOUNT_ML} ml (rough serum pump). Edit to match
                  how much you actually use.
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={addRow}
          className="inline-flex items-center px-5 py-2.5 rounded-xl border border-border bg-card font-semibold text-foreground hover:border-primary/40 transition-colors"
        >
          Add product
        </button>
        <button
          type="button"
          onClick={runCalc}
          className="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
        >
          Calculate cost
        </button>
      </div>

      {showResults && validRows.length === 0 && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/80 leading-relaxed">
            Add a price, size, uses, and amount per use greater than zero for at
            least one product.
          </p>
        </div>
      )}

      {showResults && validRows.length > 0 && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="text-xl font-bold text-foreground">
              Routine cost estimate
            </h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Per day
                </dt>
                <dd className="mt-1 text-2xl font-bold text-foreground">
                  {formatMoney(totals.day)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Per month
                </dt>
                <dd className="mt-1 text-2xl font-bold text-foreground">
                  {formatMoney(totals.month)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Per year
                </dt>
                <dd className="mt-1 text-2xl font-bold text-foreground">
                  {formatMoney(totals.year)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="min-w-full text-sm">
              <thead className="bg-card">
                <tr className="text-left text-muted">
                  <th className="px-4 py-3 font-semibold">Product</th>
                  <th className="px-4 py-3 font-semibold">/ day</th>
                  <th className="px-4 py-3 font-semibold">/ month</th>
                  <th className="px-4 py-3 font-semibold">/ year</th>
                </tr>
              </thead>
              <tbody>
                {validRows.map((row) => {
                  const highlight =
                    mostExpensive && row.id === mostExpensive.id;
                  return (
                    <tr
                      key={row.id}
                      className={
                        highlight
                          ? "bg-primary-light/40 border-t border-border"
                          : "bg-background border-t border-border"
                      }
                    >
                      <td className="px-4 py-3 font-medium text-foreground">
                        {row.name.trim() || "Untitled product"}
                        {highlight && (
                          <span className="ml-2 text-xs font-semibold text-primary-ink">
                            Highest cost/day
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-foreground">
                        {formatMoney(row.costPerDay)}
                      </td>
                      <td className="px-4 py-3 text-foreground">
                        {formatMoney(row.costPerMonth)}
                      </td>
                      <td className="px-4 py-3 text-foreground">
                        {formatMoney(row.costPerYear)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <section className="rounded-2xl border border-border bg-card p-5 space-y-3">
            <h2 className="text-lg font-bold text-foreground">
              Cheaper swap ideas
            </h2>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Browse{" "}
              <Link
                href="/dupes"
                className="font-semibold text-primary-ink hover:underline"
              >
                GlowGuide dupes
              </Link>
              , or start with a short budget plan:{" "}
              <Link
                href="/guides/skincare-routine-under-25"
                className="font-semibold text-primary-ink hover:underline"
              >
                routine under $25
              </Link>{" "}
              and{" "}
              <Link
                href="/guides/skincare-routine-under-50"
                className="font-semibold text-primary-ink hover:underline"
              >
                routine under $50
              </Link>
              .
            </p>
            {dupeSuggestions.length > 0 && (
              <ul className="flex flex-col gap-2">
                {dupeSuggestions.map((dupe) => (
                  <li key={dupe.slug}>
                    <Link
                      href={`/dupes/${dupe.slug}`}
                      className="font-semibold text-primary-ink hover:underline text-sm"
                    >
                      {dupe.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <p className="text-xs text-muted leading-relaxed">
            Estimates use the price and size you entered. Amounts per use are
            editable defaults — real pumps and dollops vary.
          </p>
        </div>
      )}
    </div>
  );
}
