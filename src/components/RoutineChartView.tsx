"use client";

import Link from "next/link";
import { AFFILIATE_REL } from "@/lib/affiliate";
import { DISCLAIMER } from "@/lib/ingredient-checker";
import { trackAffiliateClick } from "@/lib/trackAffiliateClick";
import type { RoutineChartModel } from "@/lib/routine-chart";
import { chartAffiliateUrl } from "@/lib/routine-chart";
import type { ChartStep } from "@/lib/routine-chart";

function StepTable({
  title,
  steps,
  page,
}: {
  title: string;
  steps: ChartStep[];
  page: string;
}) {
  return (
    <section className="mt-8 break-inside-avoid">
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-border text-muted">
              <th className="py-2 pr-3 font-semibold">#</th>
              <th className="py-2 pr-3 font-semibold">Type</th>
              <th className="py-2 pr-3 font-semibold">Product</th>
              <th className="py-2 pr-3 font-semibold">How often</th>
              <th className="py-2 font-semibold print:hidden">Shop</th>
            </tr>
          </thead>
          <tbody>
            {steps.map((step) => {
              const href = chartAffiliateUrl(step.product);
              return (
                <tr
                  key={`${step.slot}-${step.product.name}`}
                  className="border-b border-border/70 align-top"
                >
                  <td className="py-3 pr-3 text-muted">{step.order}</td>
                  <td className="py-3 pr-3 font-medium text-foreground">
                    {step.productType}
                  </td>
                  <td className="py-3 pr-3">
                    <p className="font-semibold text-foreground">
                      {step.product.brand} {step.product.name}
                    </p>
                    {step.note && (
                      <p className="mt-1 text-xs text-muted leading-relaxed">
                        {step.note}
                      </p>
                    )}
                  </td>
                  <td className="py-3 pr-3 text-foreground/80">
                    {step.frequency}
                  </td>
                  <td className="py-3 print:hidden">
                    <a
                      href={href}
                      target="_blank"
                      rel={AFFILIATE_REL}
                      onClick={() =>
                        trackAffiliateClick({ url: href, page })
                      }
                      className="font-semibold text-primary-ink hover:underline"
                    >
                      Shop
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function RoutineChartView({
  chart,
}: {
  chart: RoutineChartModel;
}) {
  const page = `/chart/${chart.slug}`;

  return (
    <div className="routine-chart-print">
      <header className="text-center">
        <p className="text-sm font-semibold text-primary-ink">
          Personalized routine chart
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
          {chart.skinLabel} skin · {chart.concernLabel}
        </h1>
        <p className="mt-2 text-lg text-muted">{chart.routine.title}</p>
        <p className="mt-1 text-sm text-muted">
          By the{" "}
          <span className="font-semibold text-foreground">GlowGuide</span> team
        </p>
        <p className="mt-4 text-sm text-foreground/75 leading-relaxed max-w-2xl mx-auto">
          {chart.routine.subtitle}. Step order follows your matched quiz
          routine — not medical advice.
        </p>
      </header>

      <StepTable title="Morning (AM)" steps={chart.amSteps} page={page} />
      <StepTable title="Evening (PM)" steps={chart.pmSteps} page={page} />

      <section className="mt-10 break-inside-avoid">
        <h2 className="text-xl font-bold text-foreground">
          How often to use actives
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-foreground/80 leading-relaxed">
          {chart.activeTips.map((tip) => (
            <li key={tip} className="flex gap-2">
              <span className="text-primary-ink font-bold">·</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 break-inside-avoid">
        <h2 className="text-xl font-bold text-foreground">
          Simple weekly schedule
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-border text-muted">
                <th className="py-2 pr-3 font-semibold">Day</th>
                <th className="py-2 font-semibold">Focus</th>
              </tr>
            </thead>
            <tbody>
              {chart.weekly.map((row) => (
                <tr
                  key={row.day}
                  className="border-b border-border/70 align-top"
                >
                  <td className="py-2 pr-3 font-semibold text-foreground">
                    {row.day}
                  </td>
                  <td className="py-2 text-foreground/80">{row.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 break-inside-avoid">
        <h2 className="text-xl font-bold text-foreground">Don&apos;t mix</h2>
        {chart.dontMix.length === 0 ? (
          <p className="mt-3 text-sm text-foreground/80 leading-relaxed">
            No strong avoid/caution pairs stood out from your matched products
            in the ingredient checker. Still introduce one active at a time and
            patch-test. Browse the{" "}
            <Link
              href="/tools/ingredient-checker"
              className="font-semibold text-primary-ink hover:underline print:text-foreground print:no-underline"
            >
              ingredient checker
            </Link>{" "}
            for more pairs.
          </p>
        ) : (
          <ul className="mt-3 space-y-3">
            {chart.dontMix.map((conflict) => (
              <li
                key={`${conflict.a.id}-${conflict.b.id}`}
                className="text-sm text-foreground/80 leading-relaxed"
              >
                <span className="font-semibold text-foreground">
                  {conflict.a.shortName} + {conflict.b.shortName}:{" "}
                  {conflict.label}.
                </span>{" "}
                {conflict.routineTip}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-xs text-muted leading-relaxed">{DISCLAIMER}</p>
      </section>

      <p className="mt-10 text-xs text-muted leading-relaxed">
        Affiliate disclosure: product links may earn commissions through Amazon
        Associates (tag glowguidelove-20), Paula&apos;s Choice (CJ), Glow Recipe
        or MISSHA (Awin), and Supergoop or Dermstore (Rakuten). The price you
        pay stays the same. This chart is educational, not a diagnosis or
        prescription.
      </p>
    </div>
  );
}
