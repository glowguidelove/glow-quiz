import {
  getAllIngredientGlossary,
  getIngredientGlossary,
  glossaryPath,
  glossarySlugForCheckerId,
  type IngredientGlossaryEntry,
} from "@/data/ingredient-glossary";
import { conflictRules } from "@/data/ingredient-conflicts";
import {
  findSeoSlugForPair,
  getAllSeoPairs,
  resolveConflict,
  type ResolvedConflict,
} from "@/lib/ingredient-checker";
import { getDupe } from "@/data/dupes";
import { getGuide } from "@/data/guides";

export {
  getAllIngredientGlossary,
  getIngredientGlossary,
  glossaryPath,
  glossarySlugForCheckerId,
};
export type { IngredientGlossaryEntry };

/** Explicit conflict rules involving this glossary entry’s checker ids. */
export function getGlossaryConflicts(
  entry: IngredientGlossaryEntry,
): ResolvedConflict[] {
  const ids = new Set(entry.checkerIds);
  const pairs = new Map<string, ResolvedConflict>();

  for (const rule of conflictRules) {
    if (!ids.has(rule.a) && !ids.has(rule.b)) continue;
    const resolved = resolveConflict(rule.a, rule.b);
    if (resolved) {
      pairs.set([resolved.a.id, resolved.b.id].sort().join("|"), resolved);
    }
  }

  const order = { avoid: 0, caution: 1, fine: 2 } as const;
  return [...pairs.values()].sort(
    (a, b) => order[a.verdict] - order[b.verdict],
  );
}

export function getGlossaryRelatedGuides(entry: IngredientGlossaryEntry) {
  return entry.relatedGuides
    .map((link) => {
      const guide = getGuide(link.slug);
      return guide ? { slug: guide.slug, label: link.label, title: guide.title } : null;
    })
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
}

export function getGlossaryRelatedDupes(entry: IngredientGlossaryEntry) {
  return (entry.relatedDupes ?? [])
    .map((link) => {
      const dupe = getDupe(link.slug);
      return dupe ? { slug: dupe.slug, label: link.label, title: dupe.title } : null;
    })
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
}

export function getGlossaryPairLinks(entry: IngredientGlossaryEntry) {
  const ids = new Set(entry.checkerIds);
  return getAllSeoPairs()
    .filter((page) => ids.has(page.a) || ids.has(page.b))
    .map((page) => ({
      slug: page.slug,
      href: `/tools/ingredient-checker/${page.slug}`,
    }));
}

export function pairSlugBetween(a: string, b: string): string | undefined {
  return findSeoSlugForPair(a, b);
}
