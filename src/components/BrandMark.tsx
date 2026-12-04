/** Shared GlowGuide mark — dusty rose tile with G + spark accent. */
export default function BrandMark({
  className = "h-8 w-8",
  title = "GlowGuide",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      role="img"
      aria-label={title}
    >
      <rect width="32" height="32" rx="8" fill="#C9918A" />
      <text
        x="16"
        y="22"
        textAnchor="middle"
        fontSize="18"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fill="white"
      >
        G
      </text>
      <circle cx="24" cy="8" r="3" fill="#F5C542" opacity="0.9" />
      <circle cx="23" cy="7" r="1" fill="#FFE082" />
    </svg>
  );
}
