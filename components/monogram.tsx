/**
 * Monogram iz loga, precrtan u SVG (izmjereno s logo-tri-el-influence.webp).
 * Četiri poteza: „7“ (T), vanjski dio slova E, srednja crta slova E, okomita crta (I/L).
 * pathLength=1 omogućuje iscrtavanje preko stroke-dashoffset bez mjerenja.
 */
export const MONOGRAM_PATHS = ["M0 15H294V833", "M799 15H381V818H818", "M398 408H796", "M861 0V833"];

export function Monogram({ className, title, drawable }: { className?: string; title?: string; drawable?: boolean }) {
  return (
    <svg
      viewBox="-4 -4 888 842"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={32}
      strokeLinejoin="miter"
      strokeMiterlimit={10}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      {MONOGRAM_PATHS.map((d) => (
        <path key={d} d={d} pathLength={drawable ? 1 : undefined} />
      ))}
    </svg>
  );
}
