import { ImageResponse } from "next/og";
import { ResultOgCard } from "@/lib/result-og-card";
import { parseResultSlug } from "@/lib/share-result";

const SIZE = { width: 1080, height: 1920 };

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const parsed = parseResultSlug(slug);

  if (!parsed) {
    return new Response("Not found", { status: 404 });
  }

  return new ImageResponse(
    (
      <ResultOgCard
        skinType={parsed.skinType}
        concern={parsed.concern}
        variant="story"
      />
    ),
    {
      ...SIZE,
      headers: {
        "Cache-Control": "public, max-age=86400, immutable",
        "Content-Disposition": `inline; filename="glowguide-${parsed.slug}-story.png"`,
      },
    },
  );
}
