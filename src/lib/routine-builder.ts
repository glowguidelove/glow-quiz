/**
 * Routine builder — product slots, AM/PM order, and conflict flags.
 * Conflict verdicts come from the shared ingredient checker (not duplicated here).
 */

import {
  getAllIngredients,
  resolveSelection,
  searchIngredients,
  type Ingredient,
  type ResolvedConflict,
} from "@/lib/ingredient-checker";

export type RoutineSlotId =
  | "cleanser"
  | "toner"
  | "vitamin-c"
  | "niacinamide"
  | "hydrating-serum"
  | "azelaic"
  | "aha"
  | "bha"
  | "benzoyl-peroxide"
  | "retinoid"
  | "moisturizer"
  | "face-oil"
  | "spf"
  | "eye-cream"
  | "spot-treatment";

export type DayPart = "am" | "pm" | "both";

export interface RoutineSlot {
  id: RoutineSlotId;
  label: string;
  /** Ingredient ids from the conflict catalog this slot maps to */
  ingredientIds: string[];
  dayParts: DayPart[];
  /** Sort key within a daypart (lower = earlier) */
  amOrder: number;
  pmOrder: number;
  reason: string;
}

export const ROUTINE_SLOTS: RoutineSlot[] = [
  {
    id: "cleanser",
    label: "Cleanser",
    ingredientIds: [],
    dayParts: ["both"],
    amOrder: 10,
    pmOrder: 10,
    reason: "Removes oil, SPF, and the day so later steps can sit on clean skin.",
  },
  {
    id: "toner",
    label: "Toner / essence",
    ingredientIds: ["hyaluronic-acid"],
    dayParts: ["both"],
    amOrder: 20,
    pmOrder: 20,
    reason: "Optional watery step — hydrating toners go before serums.",
  },
  {
    id: "vitamin-c",
    label: "Vitamin C serum",
    ingredientIds: ["vitamin-c"],
    dayParts: ["am"],
    amOrder: 30,
    pmOrder: 90,
    reason: "Antioxidant serums usually belong in the morning under SPF.",
  },
  {
    id: "niacinamide",
    label: "Niacinamide serum",
    ingredientIds: ["niacinamide"],
    dayParts: ["both"],
    amOrder: 40,
    pmOrder: 40,
    reason: "Supportive brightening/barrier helper — thin water-based serum.",
  },
  {
    id: "hydrating-serum",
    label: "Hydrating serum (HA / glycerin)",
    ingredientIds: ["hyaluronic-acid", "panthenol", "urea"],
    dayParts: ["both"],
    amOrder: 45,
    pmOrder: 45,
    reason: "Water-based hydrators go on damp skin before richer creams.",
  },
  {
    id: "azelaic",
    label: "Azelaic acid",
    ingredientIds: ["azelaic-acid"],
    dayParts: ["both"],
    amOrder: 50,
    pmOrder: 50,
    reason: "Brightening treatment — often fine morning or night when buffered.",
  },
  {
    id: "aha",
    label: "AHA (glycolic / lactic)",
    ingredientIds: ["aha"],
    dayParts: ["pm"],
    amOrder: 95,
    pmOrder: 55,
    reason: "Leave-on AHAs belong at night; keep away from the same night as retinoids when new.",
  },
  {
    id: "bha",
    label: "BHA (salicylic acid)",
    ingredientIds: ["salicylic-acid"],
    dayParts: ["pm"],
    amOrder: 96,
    pmOrder: 56,
    reason: "Oil-soluble exfoliant — usually a night step for congestion.",
  },
  {
    id: "benzoyl-peroxide",
    label: "Benzoyl peroxide",
    ingredientIds: ["benzoyl-peroxide"],
    dayParts: ["both"],
    amOrder: 55,
    pmOrder: 58,
    reason: "Acne treatment — can dry; buffer with moisturizer and watch retinoid nights.",
  },
  {
    id: "retinoid",
    label: "Retinol / retinoid",
    ingredientIds: ["retinol", "retinal", "adapalene", "tretinoin", "bakuchiol"],
    dayParts: ["pm"],
    amOrder: 97,
    pmOrder: 60,
    reason: "Night-only for most people. Alternate with acid nights if your barrier is new to actives.",
  },
  {
    id: "spot-treatment",
    label: "Spot treatment",
    ingredientIds: ["benzoyl-peroxide", "salicylic-acid"],
    dayParts: ["both"],
    amOrder: 70,
    pmOrder: 70,
    reason: "Targeted only — after serums, before or after moisturizer depending on strength.",
  },
  {
    id: "eye-cream",
    label: "Eye cream",
    ingredientIds: [],
    dayParts: ["both"],
    amOrder: 75,
    pmOrder: 75,
    reason: "Optional. Does not replace a retinoid if lines are the goal.",
  },
  {
    id: "moisturizer",
    label: "Moisturizer",
    ingredientIds: ["ceramides", "squalane"],
    dayParts: ["both"],
    amOrder: 80,
    pmOrder: 80,
    reason: "Seals water-based steps. Skip this and sunscreen often pills or stings.",
  },
  {
    id: "face-oil",
    label: "Face oil",
    ingredientIds: ["squalane"],
    dayParts: ["pm"],
    amOrder: 85,
    pmOrder: 85,
    reason: "Richest leave-on — last at night (never over daytime SPF).",
  },
  {
    id: "spf",
    label: "Sunscreen (SPF)",
    ingredientIds: [],
    dayParts: ["am"],
    amOrder: 90,
    pmOrder: 99,
    reason: "Last morning step on the whole face. Makeup goes over it.",
  },
];

const slotById = new Map(ROUTINE_SLOTS.map((s) => [s.id, s]));

export function getSlot(id: RoutineSlotId): RoutineSlot | undefined {
  return slotById.get(id);
}

export interface BuiltStep {
  slotId: RoutineSlotId;
  label: string;
  reason: string;
  order: number;
}

export interface AlternateTip {
  title: string;
  detail: string;
}

export interface BuiltRoutine {
  am: BuiltStep[];
  pm: BuiltStep[];
  conflicts: ResolvedConflict[];
  alternateTips: AlternateTip[];
  notes: string[];
}

function slotsForPart(
  selected: RoutineSlotId[],
  part: "am" | "pm",
): BuiltStep[] {
  const orderKey = part === "am" ? "amOrder" : "pmOrder";
  return selected
    .map((id) => slotById.get(id))
    .filter((slot): slot is RoutineSlot => {
      if (!slot) return false;
      return (
        slot.dayParts.includes("both") ||
        slot.dayParts.includes(part)
      );
    })
    .filter((slot) => {
      // SPF never at night; retinoid/AHA/BHA stay night-first defaults
      if (part === "am" && slot.id === "spf") return true;
      if (part === "pm" && slot.id === "spf") return false;
      if (part === "am" && (slot.id === "retinoid" || slot.id === "aha" || slot.id === "bha")) {
        return false;
      }
      return true;
    })
    .sort((a, b) => a[orderKey] - b[orderKey])
    .map((slot) => ({
      slotId: slot.id,
      label: slot.label,
      reason: slot.reason,
      order: slot[orderKey],
    }));
}

function ingredientIdsForSlots(selected: RoutineSlotId[]): string[] {
  const ids = new Set<string>();
  for (const sid of selected) {
    const slot = slotById.get(sid);
    if (!slot) continue;
    for (const id of slot.ingredientIds) ids.add(id);
  }
  return [...ids];
}

function buildAlternateTips(
  selected: Set<RoutineSlotId>,
  conflicts: ResolvedConflict[],
): AlternateTip[] {
  const tips: AlternateTip[] = [];
  const hasRetinoid = selected.has("retinoid");
  const hasAha = selected.has("aha");
  const hasBha = selected.has("bha");
  const hasBp = selected.has("benzoyl-peroxide");

  if (hasRetinoid && (hasAha || hasBha)) {
    tips.push({
      title: "Alternate acid nights and retinoid nights",
      detail:
        "Keep leave-on AHAs/BHAs off the same night as a retinoid until your barrier is steady. Example: retinoid Mon/Wed/Fri, acid Tue/Thu, moisturizer-only recovery as needed.",
    });
  }
  if (hasRetinoid && hasBp) {
    tips.push({
      title: "Separate benzoyl peroxide and retinoid intensity",
      detail:
        "Many people use BP in the morning (or as a short-contact wash) and a retinoid at night — or alternate nights — to cut dryness.",
    });
  }
  if (selected.has("vitamin-c") && hasRetinoid) {
    tips.push({
      title: "Vitamin C in the morning, retinoid at night",
      detail:
        "A classic split: antioxidant serum under SPF by day, retinoid after cleansing at night.",
    });
  }

  const avoidOrCaution = conflicts.filter(
    (c) => c.verdict === "avoid" || c.verdict === "caution",
  );
  for (const c of avoidOrCaution) {
    if (c.routineTip) {
      tips.push({
        title: `${c.a.shortName} + ${c.b.shortName}: ${c.label}`,
        detail: c.routineTip,
      });
    }
  }

  // Dedupe by title
  const seen = new Set<string>();
  return tips.filter((t) => {
    if (seen.has(t.title)) return false;
    seen.add(t.title);
    return true;
  });
}

/** Build AM/PM order, conflicts, and alternating tips from selected slots. */
export function buildRoutine(selectedIds: RoutineSlotId[]): BuiltRoutine {
  const unique = [...new Set(selectedIds)];
  const selected = new Set(unique);
  const am = slotsForPart(unique, "am");
  const pm = slotsForPart(unique, "pm");

  const ingredientIds = ingredientIdsForSlots(unique).filter((id) =>
    getAllIngredients().some((ing) => ing.id === id),
  );
  const conflicts =
    ingredientIds.length >= 2 ? resolveSelection(ingredientIds) : [];

  const notes: string[] = [];
  if (!selected.has("spf") && am.length > 0) {
    notes.push(
      "No SPF selected — add a broad-spectrum sunscreen as your last morning step on any day you go outside.",
    );
  }
  if (!selected.has("moisturizer")) {
    notes.push(
      "A moisturizer cushions actives and helps sunscreen sit better. Consider adding one if your skin feels tight.",
    );
  }
  if (selected.has("cleanser") && am.length === 1 && !selected.has("spf")) {
    notes.push("A cleanser-only morning is fine for dry skin — rinse or cleanse, then moisturize and SPF.");
  }

  return {
    am,
    pm,
    conflicts,
    alternateTips: buildAlternateTips(selected, conflicts),
    notes,
  };
}

/** Map free-text product names / keywords to suggested slots. */
export function suggestSlotsFromText(text: string): {
  slots: RoutineSlotId[];
  matchedIngredients: Ingredient[];
} {
  const matchedIngredients = new Map<string, Ingredient>();
  const slots = new Set<RoutineSlotId>();
  const lower = text.toLowerCase();

  // Direct keyword → slot heuristics
  const keywordSlots: Array<[RegExp, RoutineSlotId]> = [
    [/\bcleanser\b|\bcleanse\b|\bwash\b/, "cleanser"],
    [/\btoner\b|\bessence\b/, "toner"],
    [/\bvitamin\s*c\b|\bascorbic\b|\bvit\.?\s*c\b/, "vitamin-c"],
    [/\bniacinamide\b/, "niacinamide"],
    [/\bhyaluronic\b|\bha serum\b|\bglycerin serum\b/, "hydrating-serum"],
    [/\bazelaic\b/, "azelaic"],
    [/\bglycolic\b|\blactic\b|\bmandelic\b|\baha\b/, "aha"],
    [/\bsalicylic\b|\bbha\b/, "bha"],
    [/\bbenzoyl\b|\bbpo\b/, "benzoyl-peroxide"],
    [/\bretinol\b|\bretinoid\b|\bretinal\b|\badapalene\b|\btretinoin\b|\bbakuchiol\b/, "retinoid"],
    [/\bmoisturi[sz]er\b|\bcream\b|\blotion\b/, "moisturizer"],
    [/\boil\b|\bsqualane\b/, "face-oil"],
    [/\bspf\b|\bsunscreen\b|\bsun screen\b/, "spf"],
    [/\beye cream\b/, "eye-cream"],
    [/\bspot\b|\bpimple patch\b/, "spot-treatment"],
  ];
  for (const [re, slot] of keywordSlots) {
    if (re.test(lower)) slots.add(slot);
  }

  // Ingredient catalog aliases
  for (const token of lower.split(/[^a-z0-9+]+/).filter(Boolean)) {
    if (token.length < 3) continue;
    for (const ing of searchIngredients(token)) {
      matchedIngredients.set(ing.id, ing);
    }
  }
  // Also search full phrases
  for (const ing of searchIngredients(text)) {
    matchedIngredients.set(ing.id, ing);
  }

  for (const ing of matchedIngredients.values()) {
    for (const slot of ROUTINE_SLOTS) {
      if (slot.ingredientIds.includes(ing.id)) slots.add(slot.id);
    }
  }

  return {
    slots: [...slots],
    matchedIngredients: [...matchedIngredients.values()],
  };
}

export function formatRoutinePlainText(built: BuiltRoutine): string {
  const lines: string[] = ["GlowGuide routine order", ""];
  lines.push("Morning");
  if (built.am.length === 0) lines.push("  (nothing selected for AM)");
  built.am.forEach((step, i) => {
    lines.push(`  ${i + 1}. ${step.label} — ${step.reason}`);
  });
  lines.push("", "Night");
  if (built.pm.length === 0) lines.push("  (nothing selected for PM)");
  built.pm.forEach((step, i) => {
    lines.push(`  ${i + 1}. ${step.label} — ${step.reason}`);
  });
  if (built.alternateTips.length) {
    lines.push("", "Alternating / conflict tips");
    for (const tip of built.alternateTips) {
      lines.push(`  • ${tip.title}: ${tip.detail}`);
    }
  }
  if (built.notes.length) {
    lines.push("", "Notes");
    for (const n of built.notes) lines.push(`  • ${n}`);
  }
  lines.push(
    "",
    "Educational only — not a diagnosis. https://www.glowguide.love/tools/routine-builder",
  );
  return lines.join("\n");
}
