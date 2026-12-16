import { MetadataRoute } from "next";
import { dupes } from "@/data/dupes";
import { guides } from "@/data/guides";
import {
  effectiveModified,
  getDupeDates,
  getGuideDates,
  getIngredientDates,
  getPairDates,
  getRoutineDates,
  STATIC_PAGE_DATES,
} from "@/data/page-dates";
import { routineProfiles } from "@/data/products";
import { getAllIngredientGlossary } from "@/lib/ingredient-glossary";
import { getAllSeoPairs } from "@/lib/ingredient-checker";
import { allResultSlugs } from "@/lib/share-result";
import { siteOrigin } from "@/lib/site";

const BASE_URL = siteOrigin();

/** Parse ISO date (YYYY-MM-DD) to Date at noon UTC; fall back only when missing. */
function toLastMod(iso: string | undefined, fallback: Date): Date {
  if (!iso) return fallback;
  const date = new Date(`${iso}T12:00:00Z`);
  return Number.isNaN(date.getTime()) ? fallback : date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // All locs use https://www.glowguide.love with no trailing slash.
  // Trailing-slash paths 308 to the non-slash form; apex glowguide.love
  // 307s to www — never put those variants in the sitemap.
  const buildTime = new Date();

  const staticLastMod = (key: string) =>
    toLastMod(effectiveModified(STATIC_PAGE_DATES[key]), buildTime);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: buildTime,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/quiz`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/free-guide`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides`,
      lastModified: buildTime,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/dupes`,
      lastModified: buildTime,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/brands`,
      lastModified: buildTime,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/tools/ingredient-checker`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/pore-clogging-checker`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/routine-builder`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/expiry-checker`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/sunscreen-finder`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/routine-cost-calculator`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/ingredients`,
      lastModified: buildTime,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/embed`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: staticLastMod("about"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: buildTime,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/how-we-pick`,
      lastModified: staticLastMod("how-we-pick"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/affiliate-disclosure`,
      lastModified: buildTime,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: buildTime,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: buildTime,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const toolPairPages: MetadataRoute.Sitemap = getAllSeoPairs().map((pair) => ({
    url: `${BASE_URL}/tools/ingredient-checker/${pair.slug}`,
    lastModified: toLastMod(effectiveModified(getPairDates(pair.slug)), buildTime),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const ingredientPages: MetadataRoute.Sitemap = getAllIngredientGlossary().map(
    (entry) => ({
      url: `${BASE_URL}/ingredients/${entry.slug}`,
      lastModified: toLastMod(
        effectiveModified(getIngredientDates(entry.slug)),
        buildTime,
      ),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }),
  );

  const guidePages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${BASE_URL}/guides/${guide.slug}`,
    lastModified: toLastMod(
      effectiveModified(getGuideDates(guide.slug)) ??
        guide.reviewed ??
        guide.published,
      buildTime,
    ),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const dupePages: MetadataRoute.Sitemap = dupes.map((dupe) => ({
    url: `${BASE_URL}/dupes/${dupe.slug}`,
    lastModified: toLastMod(effectiveModified(getDupeDates(dupe.slug)), buildTime),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const routinePages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/routines`,
      lastModified: buildTime,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...routineProfiles.map((profile) => ({
      url: `${BASE_URL}/routines/${profile.id}`,
      lastModified: toLastMod(
        effectiveModified(getRoutineDates(profile.id)),
        buildTime,
      ),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const resultPages: MetadataRoute.Sitemap = allResultSlugs().map((slug) => ({
    url: `${BASE_URL}/result/${slug}`,
    lastModified: buildTime,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...toolPairPages,
    ...ingredientPages,
    ...guidePages,
    ...dupePages,
    ...routinePages,
    ...resultPages,
  ];
}
