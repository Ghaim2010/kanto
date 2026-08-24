import type { CSSProperties } from "react";

type LogoProps = {
  /** Size classes for the square badge, e.g. "h-16 w-16 md:h-20 md:w-20". */
  className?: string;
  /** Image alt text; defaults to the brand name. */
  label?: string;
  /** Inline styles (e.g. animationDelay for the stamp entrance). */
  style?: CSSProperties;
};

/**
 * Circular KANTO CLUB badge, served from the local static link
 * `/kanto-logo.png` (file: public/kanto-logo.png).
 *
 * The source is a transparent PNG (remove.bg export), so the navy mark
 * composites cleanly on every surface — off-white header, footer, the
 * mobile drawer, and directly over the hero photo. No blend or crop
 * tricks needed. The canvas carries ~11% invisible padding per side,
 * so size boxes generously: the visible ring is ~78% of the box.
 */
export function Logo({
  className = "h-16 w-16 md:h-20 md:w-20",
  label = "KANTO CLUB",
  style,
}: LogoProps) {
  return (
    <img
      src="/kanto-logo.png"
      alt={label}
      style={style}
      width={500}
      height={500}
      draggable={false}
      decoding="sync"
      fetchPriority="high"
      className={`block select-none ${className}`}
    />
  );
}
