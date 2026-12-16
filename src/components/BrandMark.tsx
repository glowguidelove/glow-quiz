/**
 * Watercolor avatar mark (script G + face) for header/footer chrome.
 * Favicons stay on the plain script-G glyph — fine detail does not survive 16px.
 */
export default function BrandMark({
  className = "h-11 w-11",
  title = "GlowGuide watercolor avatar mark",
  priority = false,
}: {
  className?: string;
  title?: string;
  priority?: boolean;
}) {
  return (
    <picture className={`inline-block shrink-0 overflow-hidden rounded-full ${className}`}>
      <source
        type="image/avif"
        srcSet="/brand/glowguide-avatar-circle-96.avif 1x, /brand/glowguide-avatar-circle-192.avif 2x"
      />
      <source
        type="image/webp"
        srcSet="/brand/glowguide-avatar-circle-96.webp 1x, /brand/glowguide-avatar-circle-192.webp 2x"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/glowguide-avatar-circle-192.webp"
        alt={title}
        width={192}
        height={192}
        className="h-full w-full rounded-full object-cover"
        decoding="async"
        {...(priority
          ? { fetchPriority: "high" as const }
          : { loading: "lazy" as const })}
      />
    </picture>
  );
}
