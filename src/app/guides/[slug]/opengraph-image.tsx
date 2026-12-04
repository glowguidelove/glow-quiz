import { ImageResponse } from "next/og";
import { getGuide, guides } from "@/data/guides";
import { BrandOgCard } from "@/lib/og-card";

export const alt = "GlowGuide guide";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);

  return new ImageResponse(
    (
      <BrandOgCard
        title={guide?.title ?? "GlowGuide guide"}
        description={guide?.description}
        eyebrow="GlowGuide guide"
      />
    ),
    { ...size },
  );
}
