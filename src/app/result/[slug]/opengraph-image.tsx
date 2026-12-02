import { ImageResponse } from "next/og";
import { ResultOgCard } from "@/lib/result-og-card";
import { allResultSlugs, parseResultSlug } from "@/lib/share-result";

export const alt = "GlowGuide quiz result";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return allResultSlugs().map((slug) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsed = parseResultSlug(slug);
  if (!parsed) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#FFF9F5",
            color: "#B8647E",
            fontSize: 48,
            fontWeight: 700,
          }}
        >
          GlowGuide
        </div>
      ),
      { ...size },
    );
  }

  return new ImageResponse(
    (
      <ResultOgCard
        skinType={parsed.skinType}
        concern={parsed.concern}
        variant="og"
      />
    ),
    { ...size },
  );
}
