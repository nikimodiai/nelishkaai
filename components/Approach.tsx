import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

const values = [
  {
    title: "Reliability first",
    body: "Our software runs during business hours when mistakes cost money. We build for uptime, clean failure, and data you can trust.",
    icon: (
      <path
        d="M12 3l7 3v6c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V6l7-3z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Real integrations",
    body: "Inventory that reflects the actual shelf, and an agent wired into the channels customers already use. No copy-paste between tools.",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10.5 7h4a2 2 0 012 2v4.5" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  {
    title: "Multilingual AI",
    body: "Customers write in Hindi, English, Gujarati, or a mix of all three. Our agents understand them and reply in kind.",
    icon: (
      <>
        <path d="M4 5h9M8.5 5v0c0 5-2.5 8-5 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M6 9c1.5 3 3.5 4.5 5.5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M13 20l3.5-9 3.5 9M14.2 17h4.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "Security by default",
    body: "Customer and business data stays protected, access is scoped, and we keep only what the product genuinely needs to work.",
    icon: (
      <>
        <rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 10V7.5a4 4 0 018 0V10" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="15" r="1.3" fill="currentColor" />
      </>
    ),
  },
];

export function Approach() {
  return (
    <section id="approach" className="relative scroll-mt-24 bg-navy-975 py-20 sm:py-28">
      <div className="container-page">
        {/* Asymmetric split: heading anchored on the left, values stacked as a
            divided list on the right. Breaks the grid rhythm of the sections
            above and below it. */}
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow">
              <span aria-hidden className="h-px w-5 bg-cyan-400/70" />
              Why Nelishka
            </span>
            <h2 className="mt-4 font-display text-3xl font-700 text-ink-50 text-balance sm:text-4xl">
              Serious engineering behind every feature
            </h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-ink-300 text-pretty">
              The interesting part of an AI product isn&apos;t the demo —
              it&apos;s everything that keeps it dependable once a business is
              counting on it.
            </p>
          </Reveal>

          <RevealGroup className="divide-y divide-white/10 border-y border-white/10">
            {values.map((v) => (
              <RevealItem
                key={v.title}
                as="article"
                className="group flex gap-5 py-7 transition-colors first:pt-0 sm:gap-6 sm:py-8"
              >
                <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition-all group-hover:border-cyan-400/40 group-hover:bg-cyan-400/15">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                    {v.icon}
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-xl font-600 text-ink-50">
                    {v.title}
                  </h3>
                  <p className="mt-2 max-w-prose text-base leading-relaxed text-ink-300">
                    {v.body}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
