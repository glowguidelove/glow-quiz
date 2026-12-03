import { resolveSelection, type ResolvedConflict } from "@/lib/ingredient-checker";
import { matchRoutine, getRoutineById } from "@/lib/scoring";
import {
  CONCERN_LABELS,
  SKIN_TYPE_LABELS,
  buildResultSlug,
  parseResultSlug,
  type ShareResult,
} from "@/lib/share-result";
import type {
  Product,
  QuizAnswers,
  RoutineProfile,
  SkinConcern,
  SkinType,
} from "@/types";

export type ChartSlot = "am" | "pm" | "both";

export type ChartFrequency =
  | "Every morning"
  | "Every evening"
  | "Morning and evening"
  | "Most evenings (start 2–3×/week)"
  | "1–2 evenings per week"
  | "As tolerated";

export interface ChartStep {
  order: number;
  slot: ChartSlot;
  productType: string;
  product: Product;
  frequency: ChartFrequency;
  note?: string;
}

export interface WeeklyDay {
  day: string;
  focus: string;
}

export interface RoutineChartModel {
  slug: string;
  skinType: SkinType;
  concern: SkinConcern;
  skinLabel: string;
  concernLabel: string;
  routine: RoutineProfile;
  amSteps: ChartStep[];
  pmSteps: ChartStep[];
  weekly: WeeklyDay[];
  dontMix: ResolvedConflict[];
  activeTips: string[];
}

/** Map product names/steps to ingredient-checker ids (reuse, don't invent products). */
const PRODUCT_INGREDIENT_HINTS: { match: RegExp; ids: string[] }[] = [
  { match: /retinol|retinoid/i, ids: ["retinol"] },
  { match: /bakuchiol/i, ids: ["bakuchiol"] },
  { match: /professional-c|c15|vitamin c|ascorb/i, ids: ["vitamin-c"] },
  { match: /niacinamide/i, ids: ["niacinamide"] },
  { match: /salicylic|bha/i, ids: ["salicylic-acid"] },
  { match: /\baha\b|glycolic|lactic|exfoliant peel/i, ids: ["aha"] },
  { match: /azelaic/i, ids: ["azelaic-acid"] },
  { match: /alpha arbutin|arbutin/i, ids: ["alpha-arbutin"] },
  { match: /hyaluron|hydrate|moisturizing factors/i, ids: ["hyaluronic-acid"] },
  { match: /ceramide|barrier/i, ids: ["ceramides"] },
  { match: /peptide|protini/i, ids: ["peptides"] },
  { match: /spf|sunscreen|sun shield|uv clear|uv physical|unseen|protect \+ glow|glow weightless/i, ids: ["spf"] },
  { match: /squalane/i, ids: ["squalane"] },
  { match: /zinc/i, ids: ["zinc"] },
];

function ingredientIdsForProduct(product: Product): string[] {
  const haystack = `${product.name} ${product.step} ${product.whyThisProduct}`;
  const ids = new Set<string>();
  for (const hint of PRODUCT_INGREDIENT_HINTS) {
    if (hint.match.test(haystack)) {
      for (const id of hint.ids) ids.add(id);
    }
  }
  return [...ids];
}

function classifySlot(product: Product): ChartSlot {
  const name = product.name.toLowerCase();
  const step = product.step.toLowerCase();

  if (step === "spf" || /spf|sunscreen|sun shield|uv clear|uv physical|unseen/.test(name)) {
    return "am";
  }
  if (
    /retinol|bakuchiol|retinoid/.test(name) ||
    (step === "treatment" && /retinol|bakuchiol/.test(name))
  ) {
    return "pm";
  }
  if (step === "exfoliant" || /exfoliant peel|aha \+|25% aha/.test(name)) {
    return "pm";
  }
  if (
    step === "serum" &&
    /professional-c|c15|vitamin c|ascorb/.test(name)
  ) {
    return "am";
  }
  if (step === "eye cream") {
    return "both";
  }
  if (step === "cleanser" || step === "moisturizer" || step === "essence") {
    return "both";
  }
  // Treatments / serums default to evenings unless vitamin C
  if (step === "treatment" || step === "serum") {
    if (/niacinamide|azelaic|arbutin/.test(name)) return "both";
    return "pm";
  }
  return "both";
}

function frequencyFor(product: Product, slot: ChartSlot): ChartFrequency {
  const name = product.name.toLowerCase();
  const step = product.step.toLowerCase();

  if (step === "spf" || (slot === "am" && /spf|sunscreen/.test(name))) {
    return "Every morning";
  }
  if (/retinol|bakuchiol/.test(name)) {
    return "Most evenings (start 2–3×/week)";
  }
  if (step === "exfoliant" || /exfoliant peel|25% aha|aha \+/.test(name)) {
    return "1–2 evenings per week";
  }
  if (/salicylic|bha liquid/.test(name) && step !== "cleanser") {
    return "Most evenings (start 2–3×/week)";
  }
  if (slot === "am") return "Every morning";
  if (slot === "pm") return "Every evening";
  return "Morning and evening";
}

function stepNote(product: Product): string | undefined {
  const name = product.name.toLowerCase();
  if (/retinol|bakuchiol/.test(name)) {
    return "Buffer with moisturizer if new. Skip on exfoliant nights.";
  }
  if (/exfoliant peel|25% aha/.test(name)) {
    return "Short contact or leave-on per label. Do not stack with retinol the same night.";
  }
  if (/bha liquid|salicylic acid 2%/.test(name) && product.step !== "Cleanser") {
    return "Leave-on exfoliant — start every other night if sensitive.";
  }
  if (/professional-c|c15|vitamin c/.test(name)) {
    return "Morning under SPF. Patch-test if you are new to vitamin C.";
  }
  return undefined;
}

function buildSteps(routine: RoutineProfile): ChartStep[] {
  const steps: ChartStep[] = [];
  let order = 1;
  for (const product of routine.products) {
    const slot = classifySlot(product);
    steps.push({
      order: order++,
      slot,
      productType: product.step,
      product,
      frequency: frequencyFor(product, slot),
      note: stepNote(product),
    });
  }
  return steps;
}

function buildWeekly(steps: ChartStep[]): WeeklyDay[] {
  const hasRetinol = steps.some((s) =>
    /retinol|bakuchiol/i.test(s.product.name),
  );
  const hasStrongAha = steps.some(
    (s) =>
      s.product.step === "Exfoliant" ||
      /exfoliant peel|25% aha/i.test(s.product.name),
  );
  const hasBhaLeaveOn = steps.some(
    (s) =>
      /bha liquid|salicylic acid 2%/i.test(s.product.name) &&
      s.product.step !== "Cleanser",
  );
  const hasVitC = steps.some((s) =>
    /professional-c|c15|vitamin c/i.test(s.product.name),
  );

  const days = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
  ];

  return days.map((day, index) => {
    const parts: string[] = ["AM: cleanse → treatments → moisturize → SPF"];
    if (hasVitC) {
      parts[0] = "AM: cleanse → vitamin C → moisturize → SPF";
    }

    if (hasStrongAha && (index === 1 || index === 4)) {
      parts.push("PM: exfoliant night (skip retinol)");
    } else if (hasRetinol && (index === 0 || index === 2 || index === 5)) {
      parts.push("PM: retinol night (moisturizer after)");
    } else if (hasBhaLeaveOn && index % 2 === 0) {
      parts.push("PM: BHA leave-on if tolerated");
    } else {
      parts.push("PM: cleanse → gentle treatment → moisturize");
    }

    return { day, focus: parts.join(" · ") };
  });
}

function defaultAnswersForShare(parsed: ShareResult): QuizAnswers {
  return {
    skinType: parsed.skinType,
    concern: parsed.concern,
    sensitivity: parsed.skinType === "sensitive" ? "very" : "somewhat",
    ageRange: parsed.concern === "aging" ? "45-54" : "25-34",
    routineLevel: "multi-step",
    ingredientPref: "no-preference",
    budget: "30-75",
  };
}

/** Resolve which RoutineProfile to chart — prefer unlocked/query id, else quiz match. */
export function resolveChartRoutine(options: {
  slug: string;
  routineIdFromQuery?: string | null;
  routineIdFromUnlock?: string | null;
  quizAnswers?: QuizAnswers | null;
}): { routine: RoutineProfile; parsed: ShareResult } | null {
  const parsed = parseResultSlug(options.slug);
  if (!parsed) return null;

  const id =
    options.routineIdFromQuery ||
    options.routineIdFromUnlock ||
    null;

  if (id) {
    const byId = getRoutineById(id);
    if (byId) return { routine: byId, parsed };
  }

  if (options.quizAnswers?.skinType && options.quizAnswers?.concern) {
    return { routine: matchRoutine(options.quizAnswers), parsed };
  }

  return {
    routine: matchRoutine(defaultAnswersForShare(parsed)),
    parsed,
  };
}

export function buildRoutineChart(
  routine: RoutineProfile,
  parsed: ShareResult,
): RoutineChartModel {
  const steps = buildSteps(routine);
  const amSteps = steps
    .filter((s) => s.slot === "am" || s.slot === "both")
    .map((s, index) => ({ ...s, order: index + 1 }));
  const pmSteps = steps
    .filter((s) => s.slot === "pm" || s.slot === "both")
    .map((s, index) => ({ ...s, order: index + 1 }));

  const ingredientIds = [
    ...new Set(routine.products.flatMap(ingredientIdsForProduct)),
  ].filter((id) => id !== "spf" && id !== "hyaluronic-acid" && id !== "ceramides" && id !== "squalane");

  const conflicts = resolveSelection(ingredientIds).filter(
    (c) => c.verdict === "avoid" || c.verdict === "caution",
  );

  const activeTips: string[] = [];
  if (steps.some((s) => /retinol|bakuchiol/i.test(s.product.name))) {
    activeTips.push(
      "Retinol / bakuchiol: start 2–3 nights per week, then increase if calm.",
    );
  }
  if (
    steps.some(
      (s) =>
        s.product.step === "Exfoliant" ||
        /exfoliant peel|25% aha/i.test(s.product.name),
    )
  ) {
    activeTips.push(
      "Strong AHA/BHA peel: 1–2 evenings weekly — never the same night as retinol.",
    );
  }
  if (
    steps.some((s) => /professional-c|c15|vitamin c/i.test(s.product.name))
  ) {
    activeTips.push("Vitamin C: mornings, always followed by SPF.");
  }
  if (activeTips.length === 0) {
    activeTips.push(
      "Keep cleanser, moisturizer, and SPF steady every day; add actives slowly.",
    );
  }

  return {
    slug: buildResultSlug(parsed.skinType, parsed.concern),
    skinType: parsed.skinType,
    concern: parsed.concern,
    skinLabel: SKIN_TYPE_LABELS[parsed.skinType],
    concernLabel: CONCERN_LABELS[parsed.concern],
    routine,
    amSteps,
    pmSteps,
    weekly: buildWeekly(steps),
    dontMix: conflicts,
    activeTips,
  };
}

export function chartAffiliateUrl(product: Product): string {
  return product.affiliateUrl;
}
