export function BrandLogo({ size = 34 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      className="shrink-0"
      aria-label="DealRadar Logo"
    >
      <rect width="64" height="64" rx="16" fill="#1E211E" />
      <rect x="2" y="2" width="60" height="60" rx="14" stroke="#2D322D" stroke-width="2" />
      <circle cx="32" cy="32" r="20" stroke="#7C9A82" strokeWidth="2.5" strokeOpacity="0.35" />
      <circle cx="32" cy="32" r="12" stroke="#7C9A82" strokeWidth="2.5" strokeOpacity="0.65" />
      <path
        d="M18 39L26 30L33 35L45 21"
        stroke="#EAECE8"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="45" cy="21" r="4" fill="#7C9A82" />
    </svg>
  );
}
