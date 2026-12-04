/** Inline brand hero art — line-art face + dropper in cream/rose. */
export default function HeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration of a face and serum dropper"
    >
      <rect width="420" height="420" rx="48" fill="#F2D1DC" fillOpacity="0.45" />
      <circle cx="210" cy="210" r="150" fill="#FFF9F5" />
      <circle cx="210" cy="210" r="148" stroke="#E8E0D8" strokeWidth="2" />

      {/* Face outline */}
      <path
        d="M140 175c8-48 40-78 70-78s62 30 70 78c6 36 4 78-10 104-12 22-34 36-60 36s-48-14-60-36c-14-26-16-68-10-104Z"
        stroke="#9A3F58"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="#FFF9F5"
      />
      {/* Eyes */}
      <path d="M168 198c8 6 20 6 28 0" stroke="#9A3F58" strokeWidth="3" strokeLinecap="round" />
      <path d="M224 198c8 6 20 6 28 0" stroke="#9A3F58" strokeWidth="3" strokeLinecap="round" />
      {/* Soft smile */}
      <path d="M186 248c10 12 28 14 42 0" stroke="#9A3F58" strokeWidth="3" strokeLinecap="round" />
      {/* Cheek dots */}
      <circle cx="164" cy="228" r="5" fill="#D4849A" opacity="0.55" />
      <circle cx="256" cy="228" r="5" fill="#D4849A" opacity="0.55" />

      {/* Dropper */}
      <g transform="translate(268 92) rotate(28)">
        <rect x="18" y="8" width="22" height="36" rx="6" fill="#C9918A" />
        <rect x="22" y="44" width="14" height="78" rx="7" fill="#FFF9F5" stroke="#9A3F58" strokeWidth="3" />
        <path d="M29 122v28" stroke="#9A3F58" strokeWidth="3" strokeLinecap="round" />
        <circle cx="29" cy="158" r="7" fill="#D4849A" />
        <circle cx="29" cy="70" r="4" fill="#D4849A" opacity="0.7" />
        <circle cx="29" cy="88" r="3.5" fill="#D4849A" opacity="0.55" />
      </g>

      {/* Accent spark */}
      <circle cx="118" cy="118" r="10" fill="#F5C542" opacity="0.85" />
      <circle cx="114" cy="114" r="3.5" fill="#FFE082" />
    </svg>
  );
}
