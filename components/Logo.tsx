import Image from "next/image";

/**
 * Brand logo assets, derived from the official Nelishka AI Solutions logo.
 *
 * - LogoMark  → the stylized "N" on a rounded navy tile, for the nav + footer
 *   wordmark slot. Small, transparent corners, ~25KB.
 * - LogoFull  → the full lockup plate (mark + NELISHKA + AI SOLUTIONS +
 *   tagline), for the footer where there's room to show the whole identity.
 *
 * Both live in /public and were cropped from the source logo.
 */

export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <Image
      src="/nelishka-mark.png"
      alt="Nelishka AI Solutions"
      width={96}
      height={96}
      priority
      className={`object-contain ${className}`}
    />
  );
}

export function LogoFull({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/nelishka-logo-full.png"
      alt="Nelishka AI Solutions — Smart technology. Better future."
      width={640}
      height={554}
      className={`h-auto w-full ${className}`}
    />
  );
}
