import type { SkinConcern, SkinType } from "@/types";
import { siteOrigin } from "@/lib/site";

export const SHARE_SKIN_TYPES: SkinType[] = [
  "oily",
  "dry",
  "combination",
  "sensitive",
  "normal",
];

export const SHARE_CONCERNS: SkinConcern[] = [
  "acne",
  "aging",
  "dark-spots",
  "redness",
  "dullness",
];

export const SKIN_TYPE_LABELS: Record<SkinType, string> = {
  oily: "Oily",
  dry: "Dry",
  combination: "Combination",
  sensitive: "Sensitive",
  normal: "Normal",
};

export const CONCERN_LABELS: Record<SkinConcern, string> = {
  acne: "Acne",
  aging: "Aging",
  "dark-spots": "Dark spots",
  redness: "Redness",
  dullness: "Dullness",
};

export type ShareResult = {
  skinType: SkinType;
  concern: SkinConcern;
  slug: string;
};

/** `combination-dark-spots` style slug — no personal data. */
export function buildResultSlug(
  skinType: SkinType,
  concern: SkinConcern,
): string {
  return `${skinType}-${concern}`;
}

export function parseResultSlug(slug: string): ShareResult | null {
  for (const skinType of SHARE_SKIN_TYPES) {
    const prefix = `${skinType}-`;
    if (!slug.startsWith(prefix)) continue;
    const concernPart = slug.slice(prefix.length);
    if ((SHARE_CONCERNS as string[]).includes(concernPart)) {
      return {
        skinType,
        concern: concernPart as SkinConcern,
        slug,
      };
    }
  }
  return null;
}

export function allResultSlugs(): string[] {
  const out: string[] = [];
  for (const skinType of SHARE_SKIN_TYPES) {
    for (const concern of SHARE_CONCERNS) {
      out.push(buildResultSlug(skinType, concern));
    }
  }
  return out;
}

export function resultSharePath(skinType: SkinType, concern: SkinConcern): string {
  return `/result/${buildResultSlug(skinType, concern)}`;
}

/** Canonical share URL with viral UTMs. */
export function resultShareUrl(
  skinType: SkinType,
  concern: SkinConcern,
  origin: string = siteOrigin(),
): string {
  const url = new URL(resultSharePath(skinType, concern), origin);
  url.searchParams.set("utm_source", "share");
  url.searchParams.set("utm_medium", "social");
  url.searchParams.set("utm_campaign", "result_card");
  return url.toString();
}

export function resultOgImagePath(
  skinType: SkinType,
  concern: SkinConcern,
): string {
  return `${resultSharePath(skinType, concern)}/opengraph-image`;
}

export function resultStoryImagePath(
  skinType: SkinType,
  concern: SkinConcern,
): string {
  return `${resultSharePath(skinType, concern)}/story`;
}

export function resultCardCopy(skinType: SkinType, concern: SkinConcern): {
  headline: string;
  subhead: string;
  shareText: string;
} {
  const skin = SKIN_TYPE_LABELS[skinType];
  const concernLabel = CONCERN_LABELS[concern];
  return {
    headline: `My skin type: ${skin} · Main concern: ${concernLabel}`,
    subhead: `GlowGuide matched a short routine for ${skin.toLowerCase()} skin focused on ${concernLabel.toLowerCase()}.`,
    shareText: `My GlowGuide result: ${skin} skin · ${concernLabel}. Take the free skin quiz →`,
  };
}
