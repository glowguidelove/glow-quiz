import type { SkinConcern, SkinType } from "@/types";
import {
  CONCERN_LABELS,
  SKIN_TYPE_LABELS,
  resultCardCopy,
} from "@/lib/share-result";

type CardVariant = "og" | "story";

/**
 * JSX for next/og ImageResponse. Keep styles flexbox-only (Satori).
 */
export function ResultOgCard({
  skinType,
  concern,
  variant,
}: {
  skinType: SkinType;
  concern: SkinConcern;
  variant: CardVariant;
}) {
  const { headline } = resultCardCopy(skinType, concern);
  const isStory = variant === "story";
  const skin = SKIN_TYPE_LABELS[skinType];
  const concernLabel = CONCERN_LABELS[concern];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: isStory ? "96px 72px" : "64px 72px",
        background: "linear-gradient(145deg, #FFF9F5 0%, #F2D1DC 55%, #E8D9B8 100%)",
        color: "#2D2D2D",
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div
          style={{
            display: "flex",
            fontSize: isStory ? 36 : 28,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#B8647E",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          GlowGuide
        </div>
        <div
          style={{
            display: "flex",
            fontSize: isStory ? 22 : 18,
            color: "#8A8A8A",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          glowguide.love
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: isStory ? 28 : 20 }}>
        <div
          style={{
            display: "flex",
            fontSize: isStory ? 28 : 22,
            fontWeight: 600,
            color: "#B8647E",
            fontFamily: "system-ui, sans-serif",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          My quiz result
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            fontSize: isStory ? 56 : 44,
            lineHeight: 1.2,
            fontWeight: 700,
            maxWidth: isStory ? 900 : 1000,
          }}
        >
          <span style={{ display: "flex" }}>My skin type: {skin}</span>
          <span style={{ display: "flex" }}>Main concern: {concernLabel}</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 8,
            fontSize: isStory ? 28 : 24,
            color: "#5A5A5A",
            fontFamily: "system-ui, sans-serif",
            maxWidth: 900,
            lineHeight: 1.4,
          }}
        >
          {headline}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            padding: isStory ? "22px 36px" : "18px 28px",
            borderRadius: 999,
            background: "#D4849A",
            color: "#FFFFFF",
            fontSize: isStory ? 28 : 22,
            fontWeight: 700,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          Take the free skin quiz
        </div>
        <div
          style={{
            display: "flex",
            fontSize: isStory ? 22 : 18,
            color: "#8A8A8A",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          No email required to start
        </div>
      </div>
    </div>
  );
}
