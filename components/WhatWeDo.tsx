import { RevealGroup, RevealItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const pillars = [
  {
    title: "Products, not prototypes",
    body: "Anyone can wire up a chatbot for a demo. We ship software that handles the messy edge cases of a real business day after day — and we maintain it.",
    icon: (
      <path
        d="M4 7h16M4 12h16M4 17h10"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    ),
  },
  {
    title: "Built for Indian businesses",
    body: "Multiple languages, WhatsApp-first workflows, and the way owners actually run their shops. We design for how work happens here, not a template from somewhere else.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M3.5 12h17M12 3.5c2.5 2.3 2.5 14.7 0 17M12 3.5c-2.5 2.3-2.5 14.7 0 17"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </>
    ),
  },
  {
    title: "AI that does the work",
    body: "Our agents answer customers, update stock, and surface what needs attention — measured by tasks completed, not messages sent. If it doesn't save someone time, it doesn't ship.",
    icon: (
      <>
        <rect x="4.5" y="6" width="15" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
        <path d="M9 12h6M12 6V3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="9" cy="12" r="1" fill="currentColor" />
        <circle cx="15" cy="12" r="1" fill="currentColor" />
      </>
    ),
  },
];

export function WhatWeDo() {
  return (
    <section className="relative bg-navy-975 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="What we do"
          title="A small team shipping AI that earns its place"
          description="Nelishka builds and runs AI SaaS for businesses. Three things guide every product we put our name on."
        />

        {/* Three pillars as an indexed list — numbered, left-aligned, with a
            top hairline that lights up on hover. Reads as principles, not a
            grid of identical cards. */}
        <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] md:grid-cols-3">
          {pillars.map((p, i) => (
            <RevealItem
              key={p.title}
              as="article"
              className="group relative bg-navy-950 p-8 transition-colors hover:bg-navy-925 sm:p-9"
            >
              {/* Accent line that grows on hover */}
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px w-0 bg-cyan-400/80 transition-all duration-500 group-hover:w-full"
              />
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition-colors group-hover:bg-cyan-400/15">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    {p.icon}
                  </svg>
                </span>
                <span className="font-display text-2xl font-700 text-ink-400/40 tabular-nums">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-600 text-ink-50">
                {p.title}
              </h3>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-ink-300">
                {p.body}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
