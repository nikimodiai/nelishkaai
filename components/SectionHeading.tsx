import { Reveal } from "@/components/Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  /** Constrain the heading block width; useful for centered intros. */
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: Props) {
  const centered = align === "center";

  return (
    <Reveal
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <span className={`eyebrow ${centered ? "justify-center" : ""}`}>
        <span aria-hidden className="h-px w-5 bg-cyan-400/70" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-700 text-ink-50 text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-lg leading-relaxed text-ink-300 text-pretty ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
