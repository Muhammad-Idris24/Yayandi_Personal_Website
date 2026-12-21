type Props = { className?: string; variant?: "hero" | "cta" };

/**
 * The site's one decorative gesture: a single hand-drawn Muted Gold line.
 * Purely decorative, so it is hidden from assistive technology.
 */
export function GoldStroke({ className = "", variant = "hero" }: Props) {
  const d =
    variant === "hero"
      ? "M 830 30 C 650 -20, 430 50, 390 215 S 520 470, 680 385 S 770 150, 570 165 S 270 400, 40 320"
      : "M-20 150 C 160 40, 320 210, 520 120 S 860 10, 1040 110 S 1300 190, 1460 70";
  const viewBox = variant === "hero" ? "0 0 800 520" : "0 0 1440 220";
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={viewBox}
      preserveAspectRatio={variant === "hero" ? "xMaxYMin meet" : "xMidYMid slice"}
      className={`stroke-draw pointer-events-none absolute select-none ${className}`}
      fill="none"
    >
      <path
        d={d}
        pathLength={1}
        stroke="var(--color-gold)"
        strokeWidth={variant === "hero" ? 1.6 : 2}
        strokeLinecap="round"
      />
    </svg>
  );
}
