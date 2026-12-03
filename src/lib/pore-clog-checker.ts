import {
  comedogenicIngredients,
  type ComedogenicIngredient,
  type PoreFlagCategory,
  PORE_CLOG_DISCLAIMER,
} from "@/data/comedogenic-ingredients";

export { PORE_CLOG_DISCLAIMER };
export type { ComedogenicIngredient, PoreFlagCategory };

/** Normalize for matching: lowercase, strip punctuation noise, collapse spaces. */
export function normalizeIngredientToken(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\([^)]*and[^)]*\)/gi, " ") // drop "(and)" style INCI noise
    .replace(/[®™©]/g, "")
    .replace(/[^a-z0-9.+/\-\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Split a pasted INCI list on commas while keeping parentheses groups intact.
 * Also splits on semicolons and newlines when they appear as list separators.
 */
export function parseIngredientList(input: string): string[] {
  const cleaned = input.replace(/\r\n/g, "\n").trim();
  if (!cleaned) return [];

  const parts: string[] = [];
  let buf = "";
  let depth = 0;

  const flush = () => {
    const token = buf.trim();
    if (token) parts.push(token);
    buf = "";
  };

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (ch === "(") {
      depth++;
      buf += ch;
      continue;
    }
    if (ch === ")") {
      depth = Math.max(0, depth - 1);
      buf += ch;
      continue;
    }
    if ((ch === "," || ch === ";" || ch === "\n") && depth === 0) {
      flush();
      continue;
    }
    // Slash can separate INCI dual names — keep inside token for matching,
    // but also allow "A / B" as one ingredient string.
    buf += ch;
  }
  flush();

  return parts
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .filter((p) => !/^(and|or|of)$/i.test(p));
}

function aliasHit(normalizedToken: string, alias: string): boolean {
  const a = normalizeIngredientToken(alias);
  if (!a) return false;
  if (normalizedToken === a) return true;
  // Whole-word / phrase containment for longer aliases
  if (a.length >= 4) {
    const re = new RegExp(
      `(^|[^a-z0-9])${a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`,
    );
    return re.test(normalizedToken);
  }
  return false;
}

export interface PoreFlagMatch {
  ingredient: ComedogenicIngredient;
  matchedOn: string;
  sourceToken: string;
}

export interface PoreCheckResult {
  tokens: string[];
  flags: PoreFlagMatch[];
  byCategory: Record<PoreFlagCategory, PoreFlagMatch[]>;
  unflaggedCount: number;
}

export function analyzeIngredientList(input: string): PoreCheckResult {
  const tokens = parseIngredientList(input);
  const flags: PoreFlagMatch[] = [];
  const seenIds = new Set<string>();

  for (const token of tokens) {
    const norm = normalizeIngredientToken(token);
    if (!norm) continue;

    for (const ingredient of comedogenicIngredients) {
      if (seenIds.has(ingredient.id)) continue;
      for (const alias of [ingredient.name, ...ingredient.aliases]) {
        if (aliasHit(norm, alias)) {
          flags.push({
            ingredient,
            matchedOn: alias,
            sourceToken: token,
          });
          seenIds.add(ingredient.id);
          break;
        }
      }
    }
  }

  const byCategory: Record<PoreFlagCategory, PoreFlagMatch[]> = {
    "often-pore-clogging": [],
    fragrance: [],
    "possible-irritant": [],
  };
  for (const flag of flags) {
    byCategory[flag.ingredient.category].push(flag);
  }

  return {
    tokens,
    flags,
    byCategory,
    unflaggedCount: Math.max(0, tokens.length - flags.length),
  };
}
