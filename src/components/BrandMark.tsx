import Image from "next/image";

/** Full GlowGuide mark — script G with face + watercolor (header/footer). */
export default function BrandMark({
  className = "h-8 w-8",
  title = "GlowGuide",
  priority = false,
}: {
  className?: string;
  title?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/glowguide-mark-64.webp"
      alt={title}
      width={64}
      height={64}
      className={className}
      priority={priority}
    />
  );
}
