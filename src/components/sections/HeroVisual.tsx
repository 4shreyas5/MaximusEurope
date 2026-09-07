/**
 * The Maximus hero composition — overlapping translucent planes (scale,
 * regions) crossed by the M-line signature (connection, pathways). Purely
 * abstract and geometric, built from the same design tokens as the rest of
 * the site rather than hardcoded hex values.
 */
export function HeroVisual({
  className = "",
  simplified = false,
}: {
  className?: string;
  simplified?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="420" cy="190" r="190" fill="var(--color-bay-mist)" />
      <circle cx="255" cy="365" r="150" fill="var(--color-pale-sand)" />
      {!simplified ? (
        <circle cx="470" cy="440" r="60" fill="var(--color-bay)" fillOpacity="0.35" />
      ) : null}

      <path
        d="M110 435 L215 250 L320 350 L420 190 L525 300"
        stroke="var(--color-bay)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {!simplified ? (
        <path
          d="M160 475 L260 310 L360 400 L460 240"
          stroke="var(--color-bay-deep)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
      ) : null}

      <circle cx="110" cy="435" r="4" fill="var(--color-bay-deep)" />
      <circle cx="420" cy="190" r="4" fill="var(--color-bay-deep)" />
      <circle cx="525" cy="300" r="4" fill="var(--color-bay-deep)" />
    </svg>
  );
}
