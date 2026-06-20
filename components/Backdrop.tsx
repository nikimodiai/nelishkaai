/**
 * Decorative background layers — faint grid, soft glows, hairline seam.
 * All presentational and hidden from assistive tech. Kept here so every
 * section pulls depth from the same vocabulary instead of inventing its own.
 */

export function GridLines({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 bg-grid-faint [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)] ${className}`}
    />
  );
}

export function Glow({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute rounded-full blur-3xl animate-pulse-glow ${className}`}
    />
  );
}

/**
 * A hairline that fades at both ends. Dropped between sections to give the
 * page real seams so blocks read as separate rather than one long scroll.
 */
export function Seam({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`seam h-px w-full ${className}`} />;
}
