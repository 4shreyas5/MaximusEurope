/**
 * MAXIMUS's proprietary mark — a single hairline stroke tracing the geometry
 * of the M initial. Used small and deliberately (a hero crest, a divider
 * ornament) rather than as decorative filler, so it stays a signature rather
 * than a background pattern.
 */
export function SignatureMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 60"
      fill="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 50 L34 10 L60 36 L86 10 L112 50"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
