import { ImageResponse } from "next/og";
import {
  getAllIngredientGlossary,
  getIngredientGlossary,
} from "@/lib/ingredient-glossary";
import { BrandOgCard } from "@/lib/og-card";

export const alt = "GlowGuide ingredient";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllIngredientGlossary().map((entry) => ({ slug: entry.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getIngredientGlossary(slug);

  return new ImageResponse(
    (
      <BrandOgCard
        title={entry?.name ?? "Ingredient"}
        description={entry?.summary}
        eyebrow="Ingredient glossary"
      />
    ),
    { ...size },
  );
}
