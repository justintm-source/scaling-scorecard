interface WordmarkProps {
  withDot?: boolean;
  className?: string;
}

/**
 * ABO wordmark.
 *
 * Used as the primary brand mark in nav across all pages. Placeholder text-only
 * version of the ABO monogram from the brand guide. Swap in the real SVG when
 * available.
 */
export default function Wordmark({
  withDot = true,
  className = "",
}: WordmarkProps) {
  return (
    <span className={`abo-wordmark ${className}`}>
      <span>ABO</span>
      {withDot && <span className="abo-dot" aria-hidden="true" />}
    </span>
  );
}
