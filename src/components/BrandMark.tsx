import Image from "next/image";

/** Clean script-G glyph mark (Italianno path) for header/footer chrome. */
export default function BrandMark({
  className = "h-9 w-9",
  title = "GlowGuide",
  priority = false,
}: {
  className?: string;
  title?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/glowguide-mark-72.webp"
      alt={title}
      width={72}
      height={72}
      className={className}
      priority={priority}
    />
  );
}
