/**
 * Shared JSX for next/og ImageResponse (Satori — flexbox only).
 */
export function BrandOgCard({
  title,
  description,
  eyebrow = "GlowGuide",
}: {
  title: string;
  description?: string;
  eyebrow?: string;
}) {
  const shortDesc =
    description && description.length > 160
      ? `${description.slice(0, 157).trim()}…`
      : description;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 64px",
        background: "linear-gradient(145deg, #FFF9F5 0%, #F2D1DC 52%, #E8D9B8 100%)",
        color: "#2D2D2D",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 14,
            background: "#C9918A",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          G
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 700,
            color: "#9A3F58",
            letterSpacing: "-0.02em",
          }}
        >
          {eyebrow}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 980 }}>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 70 ? 42 : 52,
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
            color: "#2D2D2D",
          }}
        >
          {title}
        </div>
        {shortDesc ? (
          <div
            style={{
              display: "flex",
              fontSize: 24,
              lineHeight: 1.35,
              color: "#6B6560",
            }}
          >
            {shortDesc}
          </div>
        ) : null}
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 20,
          fontWeight: 600,
          color: "#9A3F58",
        }}
      >
        glowguide.love
      </div>
    </div>
  );
}
