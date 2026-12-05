"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  PRODUCT_SHELF_LIFE,
  computeExpiry,
  type PaoMonths,
  type ProductShelfLifeId,
} from "@/data/product-shelf-life";
import { trackExpiryCheck } from "@/lib/gtag";

const MAIN_PRODUCTS = PRODUCT_SHELF_LIFE.filter(
  (item) => item.id !== "unopened-default",
);

const PAO_OPTIONS: Array<PaoMonths | ""> = ["", 6, 12, 24];

function formatDate(date: Date): string {
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function statusCopy(status: "ok" | "soon" | "expired"): {
  label: string;
  className: string;
} {
  if (status === "expired") {
    return {
      label: "Past toss-by",
      className: "border-primary/40 bg-primary-light/40 text-primary-dark",
    };
  }
  if (status === "soon") {
    return {
      label: "Replace soon",
      className: "border-accent/40 bg-accent-light/50 text-accent",
    };
  }
  return {
    label: "Still within window",
    className: "border-sage/40 bg-sage-light/40 text-sage",
  };
}

export default function ExpiryChecker() {
  const [productId, setProductId] = useState<ProductShelfLifeId>("sunscreen");
  const [mode, setMode] = useState<"opened" | "unopened">("opened");
  const [openedDate, setOpenedDate] = useState("");
  const [paoMonths, setPaoMonths] = useState<PaoMonths | "">("");
  const [printedExpiry, setPrintedExpiry] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const product =
    PRODUCT_SHELF_LIFE.find((item) => item.id === productId) ??
    MAIN_PRODUCTS[0];

  const result = useMemo(() => {
    if (!submitted) return null;
    return computeExpiry({
      productId,
      mode,
      openedDate: openedDate || undefined,
      paoMonths: paoMonths === "" ? null : paoMonths,
      printedExpiry: printedExpiry || null,
    });
  }, [submitted, productId, mode, openedDate, paoMonths, printedExpiry]);

  const runCheck = () => {
    setSubmitted(true);
    trackExpiryCheck(productId);
  };

  const clear = () => {
    setOpenedDate("");
    setPaoMonths("");
    setPrintedExpiry("");
    setSubmitted(false);
  };

  return (
    <div className="mt-8 space-y-8">
      <div className="space-y-4">
        <div>
          <label
            htmlFor="expiry-product-type"
            className="block text-sm font-semibold text-foreground"
          >
            Product type
          </label>
          <select
            id="expiry-product-type"
            value={productId}
            onChange={(e) => {
              setProductId(e.target.value as ProductShelfLifeId);
              setSubmitted(false);
            }}
            className="mt-2 w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
          >
            {MAIN_PRODUCTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-foreground">
            Mode
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(
              [
                { id: "opened", label: "Opened" },
                { id: "unopened", label: "Unopened" },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  setMode(option.id);
                  setSubmitted(false);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                  mode === option.id
                    ? "bg-primary text-white border-primary"
                    : "bg-card text-foreground border-border hover:border-primary/40"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>

        {mode === "opened" && (
          <div>
            <label
              htmlFor="expiry-opened-date"
              className="block text-sm font-semibold text-foreground"
            >
              Date opened
            </label>
            <input
              id="expiry-opened-date"
              type="date"
              value={openedDate}
              onChange={(e) => {
                setOpenedDate(e.target.value);
                setSubmitted(false);
              }}
              className="mt-2 w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
            />
          </div>
        )}

        {mode === "opened" && (
          <div>
            <label
              htmlFor="expiry-pao"
              className="block text-sm font-semibold text-foreground"
            >
              PAO on the pack (optional)
            </label>
            <select
              id="expiry-pao"
              value={paoMonths}
              onChange={(e) => {
                const value = e.target.value;
                setPaoMonths(
                  value === "" ? "" : (Number(value) as PaoMonths),
                );
                setSubmitted(false);
              }}
              className="mt-2 w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
            >
              {PAO_OPTIONS.map((option) => (
                <option key={String(option)} value={option}>
                  {option === ""
                    ? `Use default (~${product.defaultOpenMonths} months)`
                    : `${option}M after opening`}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label
            htmlFor="expiry-printed"
            className={`block text-sm font-semibold ${
              product.preferPrintedExpiry || mode === "unopened"
                ? "text-primary-ink"
                : "text-foreground"
            }`}
          >
            {product.preferPrintedExpiry
              ? "Printed expiry date (recommended for sunscreen)"
              : mode === "unopened"
                ? "Printed expiry date"
                : "Printed expiry date (optional)"}
          </label>
          <input
            id="expiry-printed"
            type="date"
            value={printedExpiry}
            onChange={(e) => {
              setPrintedExpiry(e.target.value);
              setSubmitted(false);
            }}
            className={`mt-2 w-full px-4 py-3 rounded-xl border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary ${
              product.preferPrintedExpiry || mode === "unopened"
                ? "border-primary/50"
                : "border-border"
            }`}
          />
          {(product.preferPrintedExpiry || mode === "unopened") && (
            <p className="mt-2 text-sm text-muted">
              {mode === "unopened"
                ? "Unopened checks use the printed date when you have one."
                : "For sunscreen, a printed jar expiry beats an opened-date estimate when both are available."}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={runCheck}
          className="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
        >
          Check expiry
        </button>
        {(openedDate || printedExpiry || submitted) && (
          <button
            type="button"
            onClick={clear}
            className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-primary-ink transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {result && "error" in result && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-sm text-foreground/80">{result.error}</p>
        </div>
      )}

      {result && !("error" in result) && (
        <div className="space-y-6">
          <div
            className={`rounded-2xl border p-5 ${statusCopy(result.status).className}`}
          >
            <p className="text-sm font-semibold uppercase tracking-wide">
              {statusCopy(result.status).label}
            </p>
            <p className="mt-2 text-2xl font-bold text-foreground">
              Toss by {formatDate(result.tossBy)}
            </p>
            <p className="mt-2 text-sm text-foreground/80">
              {result.daysLeft < 0
                ? `${Math.abs(result.daysLeft)} day${Math.abs(result.daysLeft) === 1 ? "" : "s"} past the toss-by date`
                : `${result.daysLeft} day${result.daysLeft === 1 ? "" : "s"} left`}
            </p>
            <p className="mt-2 text-xs text-foreground/70">{result.basis}</p>
          </div>

          <section>
            <h2 className="text-xl font-bold text-foreground">
              Signs it has gone bad
            </h2>
            <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-foreground/80 leading-relaxed">
              {result.product.signsGoneBad.map((sign) => (
                <li key={sign}>{sign}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground">Storage tips</h2>
            <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-foreground/80 leading-relaxed">
              {result.product.storageTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="text-lg font-bold text-foreground">Notes</h2>
            <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
              {result.product.notes}
            </p>
            {result.product.guideSlug && (
              <p className="mt-4 text-sm">
                <Link
                  href={`/guides/${result.product.guideSlug}`}
                  className="font-semibold text-primary-ink hover:underline"
                >
                  Read the companion guide →
                </Link>
              </p>
            )}
          </section>

          <p className="text-xs text-muted leading-relaxed">
            Educational guidance only. Prefer printed PAO and expiry dates, and
            discard anything that looks or smells wrong even if the calendar
            says otherwise.
          </p>
        </div>
      )}
    </div>
  );
}
