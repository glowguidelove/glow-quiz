import {
  ConflictRule,
  ConflictVerdict,
  DISCLAIMER,
  Ingredient,
  SeoPairPage,
  VERDICT_LABELS,
  conflictRules,
  ingredients,
  seoPairPages,
} from "@/data/ingredient-conflicts";
import { PAIR_PAGE_CONTENT } from "@/data/pair-page-content";
import { routineProfiles } from "@/data/products";
import { getGuide } from "@/data/guides";
import type { Product } from "@/types";

export { DISCLAIMER, VERDICT_LABELS };
export type { ConflictVerdict, Ingredient, SeoPairPage };

const ingredientById = new Map(ingredients.map((ing) => [ing.id, ing]));

const ruleByKey = new Map<string, ConflictRule>();
for (const rule of conflictRules) {
  ruleByKey.set(pairKey(rule.a, rule.b), rule);
}

export function pairKey(a: string, b: string): string {
  return [a, b].sort().join("|");
}

export function getIngredient(id: string): Ingredient | undefined {
  return ingredientById.get(id);
}

export function getAllIngredients(): Ingredient[] {
  return ingredients;
}

export function searchIngredients(query: string): Ingredient[] {
  const q = query.trim().toLowerCase();
  if (!q) return ingredients;
  return ingredients.filter((ing) => {
    if (ing.name.toLowerCase().includes(q)) return true;
    if (ing.shortName.toLowerCase().includes(q)) return true;
    if (ing.id.includes(q)) return true;
    return ing.aliases.some((alias) => alias.toLowerCase().includes(q));
  });
}

export interface ResolvedConflict {
  a: Ingredient;
  b: Ingredient;
  verdict: ConflictVerdict;
  label: string;
  reason: string;
  routineTip: string;
  fromExplicitRule: boolean;
}

function defaultConflict(a: Ingredient, b: Ingredient): Omit<
  ResolvedConflict,
  "a" | "b" | "label" | "fromExplicitRule"
> {
  const strongCategories = new Set([
    "retinoid",
    "exfoliant",
    "acne",
    "antioxidant",
  ]);
  const aStrong = strongCategories.has(a.category) && !a.supportive;
  const bStrong = strongCategories.has(b.category) && !b.supportive;

  if (a.supportive || b.supportive) {
    return {
      verdict: "fine",
      reason: `${a.shortName} and ${b.shortName} are generally compatible in a simple routine. Supportive hydrators, barrier ingredients, and SPF rarely cancel actives.`,
      routineTip:
        "Apply thinnest to thickest after cleansing. Use SPF as your last morning step whenever daytime actives are involved.",
    };
  }

  if (aStrong && bStrong) {
    return {
      verdict: "caution",
      reason: `${a.shortName} and ${b.shortName} are both active treatments. Without a specific “fine together” track record for your skin, separating them (AM/PM or alternate nights) is the safer default.`,
      routineTip:
        "Introduce one first. If you combine later, buffer with moisturizer and watch for stinging, peeling, or lasting redness — then scale back.",
    };
  }

  return {
    verdict: "fine",
    reason: `${a.shortName} and ${b.shortName} are commonly used in the same overall routine when introduced gradually.`,
    routineTip:
      "Layer after cleansing (water-based before richer creams). Patch-test if either product is new to you.",
  };
}

export function resolveConflict(
  aId: string,
  bId: string
): ResolvedConflict | null {
  if (aId === bId) return null;
  const a = getIngredient(aId);
  const b = getIngredient(bId);
  if (!a || !b) return null;

  const explicit = ruleByKey.get(pairKey(aId, bId));
  if (explicit) {
    return {
      a,
      b,
      verdict: explicit.verdict,
      label: VERDICT_LABELS[explicit.verdict],
      reason: explicit.reason,
      routineTip: explicit.routineTip,
      fromExplicitRule: true,
    };
  }

  const fallback = defaultConflict(a, b);
  return {
    a,
    b,
    ...fallback,
    label: VERDICT_LABELS[fallback.verdict],
    fromExplicitRule: false,
  };
}

/** All unique pair results for a selection of 2+ ingredient ids. */
export function resolveSelection(ids: string[]): ResolvedConflict[] {
  const unique = [...new Set(ids)];
  const results: ResolvedConflict[] = [];
  for (let i = 0; i < unique.length; i++) {
    for (let j = i + 1; j < unique.length; j++) {
      const resolved = resolveConflict(unique[i], unique[j]);
      if (resolved) results.push(resolved);
    }
  }
  // Avoid / caution / fine
  const order: Record<ConflictVerdict, number> = {
    avoid: 0,
    caution: 1,
    fine: 2,
  };
  return results.sort((x, y) => order[x.verdict] - order[y.verdict]);
}

function withPairDeepContent(page: SeoPairPage): SeoPairPage {
  const deep = PAIR_PAGE_CONTENT[page.slug];
  if (!deep) return page;
  return {
    ...page,
    intro: deep.intro,
    sections: deep.sections,
    sources: deep.sources,
    faqs: [...(page.faqs ?? []), ...(deep.faqs ?? [])],
  };
}

export function getSeoPair(slug: string): SeoPairPage | undefined {
  const page = seoPairPages.find((entry) => entry.slug === slug);
  return page ? withPairDeepContent(page) : undefined;
}

export function getAllSeoPairs(): SeoPairPage[] {
  return seoPairPages.map(withPairDeepContent);
}

export function pairDisplayNames(page: SeoPairPage): {
  aName: string;
  bName: string;
} {
  return {
    aName: getIngredient(page.a)?.shortName ?? page.a,
    bName: getIngredient(page.b)?.shortName ?? page.b,
  };
}

export function buildPairFaqs(
  page: SeoPairPage,
  conflict: ResolvedConflict
): { question: string; answer: string }[] {
  const { aName, bName } = pairDisplayNames(page);
  const base = [
    {
      question: `Can you use ${aName} with ${bName}?`,
      answer: `${conflict.label}. ${conflict.reason}`,
    },
    {
      question: `How should you layer ${aName} and ${bName}?`,
      answer: conflict.routineTip,
    },
    {
      question: "Do I need to patch-test?",
      answer:
        "Yes. Patch-test new products on a small area for a few days before full-face use, especially when combining actives.",
    },
  ];
  return [...base, ...(page.faqs ?? [])];
}

export interface ProductRecommendation {
  product: Product;
  routineId: string;
  routineTitle: string;
}

export function getProductRecommendations(
  page: SeoPairPage
): ProductRecommendation[] {
  if (!page.productRecs?.length) return [];
  const out: ProductRecommendation[] = [];
  for (const rec of page.productRecs) {
    const routine = routineProfiles.find((r) => r.id === rec.routineId);
    if (!routine) continue;
    const product = routine.products.find((p) => p.name === rec.productName);
    if (!product) continue;
    out.push({
      product,
      routineId: routine.id,
      routineTitle: routine.title,
    });
  }
  return out;
}

export function getRelatedGuides(page: SeoPairPage) {
  return page.relatedGuideSlugs
    .map((slug) => getGuide(slug))
    .filter((guide): guide is NonNullable<typeof guide> => Boolean(guide));
}

export function seoPairPath(slug: string): string {
  return `/tools/ingredient-checker/${slug}`;
}

export function findSeoSlugForPair(aId: string, bId: string): string | undefined {
  const match = seoPairPages.find(
    (page) =>
      (page.a === aId && page.b === bId) || (page.a === bId && page.b === aId)
  );
  return match?.slug;
}
