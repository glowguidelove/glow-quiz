import { MetadataRoute } from "next";
import { dupes } from "@/data/dupes";
import { guides } from "@/data/guides";
import { routineProfiles } from "@/data/products";
import { getAllIngredientGlossary } from "@/lib/ingredient-glossary";
import { getAllSeoPairs } from "@/lib/ingredient-checker";
import { allResultSlugs } from "@/lib/share-result";
import { siteOrigin } from "@/lib/site";

const BASE_URL = siteOrigin();

export default function sitemap(): MetadataRoute.Sitemap {
  // All locs use https://www.glowguide.love with no trailing slash.
  // Trailing-slash paths 308 to the non-slash form; apex glowguide.love
  // 307s to www — never put those variants in the sitemap.
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/quiz`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/free-guide`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/guides`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/dupes`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/brands`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/tools/ingredient-checker`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/pore-clogging-checker`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/routine-builder`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/expiry-checker`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/sunscreen-finder`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tools/routine-cost-calculator`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/ingredients`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/embed`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/how-we-pick`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/affiliate-disclosure`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const toolPairPages: MetadataRoute.Sitemap = getAllSeoPairs().map((pair) => ({
    url: `${BASE_URL}/tools/ingredient-checker/${pair.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const ingredientPages: MetadataRoute.Sitemap = getAllIngredientGlossary().map(
    (entry) => ({
      url: `${BASE_URL}/ingredients/${entry.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }),
  );

  const guidePages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${BASE_URL}/guides/${guide.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const dupePages: MetadataRoute.Sitemap = dupes.map((dupe) => ({
    url: `${BASE_URL}/dupes/${dupe.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const routinePages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/routines`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...routineProfiles.map((profile) => ({
      url: `${BASE_URL}/routines/${profile.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const resultPages: MetadataRoute.Sitemap = allResultSlugs().map((slug) => ({
    url: `${BASE_URL}/result/${slug}`,
    lastModified,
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
