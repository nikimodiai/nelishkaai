import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { GridLines, Glow } from "@/components/Backdrop";
import { site } from "@/lib/site";

const swarnixCapabilities = [
  {
    title: "Smart inventory",
    body: "Live stock by item, weight, and purity — no spreadsheets, no end-of-day reconciliation.",
  },
  {
    title: "AI WhatsApp agent",
    body: "Answers customer questions, shares availability, and books visits in the language they message in.",
  },
  {
    title: "Owner dashboard",
    body: "See what's selling, what's low, and what needs a decision — in one clear view.",
  },
];

export function Products() {
  return (
    <section
      id="products"
      className="noise relative scroll-mt-24 overflow-hidden bg-navy-900 py-20 sm:py-28"
    >
      {/* Seam at the top so this raised surface reads as a distinct plane. */}
      <div aria-hidden className="seam absolute inset-x-0 top-0 h-px" />
      <GridLines className="opacity-50" />
      <Glow className="left-[-8%] top-[10%] h-[360px] w-[360px] bg-cyan-500/12" />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Products"
          title="One product live today. More on the way."
          description="Each Nelishka product solves a specific, expensive problem for a specific kind of business. Swarnix is where we started."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Flagship Swarnix card — the focal object of the page. */}
          <Reveal
            as="article"
            className="relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-navy-800 to-navy-950 p-8 shadow-card-lg sm:p-10 lg:col-span-2"
          >
            <Glow className="right-[-12%] top-[-22%] h-[300px] w-[300px] bg-cyan-500/18" />
            <div className="relative">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400 text-navy-975 shadow-[0_0_28px_-4px_rgba(46,169,232,0.65)]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M12 3l2.6 5.6L20.5 9l-4.3 4 1 6-5.2-2.9L6.8 19l1-6L3.5 9l5.9-.4L12 3z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-2xl font-700 text-ink-50">
                    Swarnix
                  </h3>
                  <span className="mt-0.5 inline-flex items-center gap-1.5 text-caption font-600 text-cyan-300">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    </span>
                    Live in production
                  </span>
                </div>
              </div>

              <p className="mt-7 max-w-prose text-lg leading-relaxed text-ink-200">
                Smart inventory and an AI WhatsApp agent for jewellery store
                owners. Swarnix keeps stock accurate to the gram and answers
                customers around the clock, so the shop runs whether or not
                someone&apos;s free to pick up the phone.
              </p>

              <ul className="mt-9 grid gap-4 sm:grid-cols-3">
                {swarnixCapabilities.map((c) => (
                  <li
                    key={c.title}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-cyan-400/25 hover:bg-white/[0.05]"
                  >
                    <div className="flex items-center gap-2 text-sm font-600 text-ink-50">
                      <Check />
                      {c.title}
                    </div>
                    <p className="mt-2 text-caption leading-relaxed text-ink-300">
                      {c.body}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={site.swarnixUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-600 text-navy-975 shadow-cta transition-all hover:-translate-y-0.5 hover:bg-cyan-300"
                >
                  Visit Swarnix
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  >
                    <path
                      d="M5 11L11 5M11 5H6M11 5v5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <span className="text-caption text-ink-400">
                  Opens swarnixai.in in a new tab
                </span>
              </div>
            </div>
          </Reveal>

          {/* Future products — a deliberate "reserved" panel, not an empty box. */}
          <Reveal
            as="article"
            delay={0.12}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-dashed border-white/15 bg-white/[0.015] p-8 transition-colors hover:border-white/25"
          >
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ink-300 transition-colors group-hover:text-cyan-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <h3 className="mt-6 font-display text-xl font-600 text-ink-100">
                More coming soon
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-300">
                We&apos;re building the next Nelishka product the same way we
                built Swarnix — with one industry&apos;s real workflow in front
                of us. We&apos;ll announce it when it&apos;s earning its keep,
                not before.
              </p>
            </div>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-600 text-cyan-300 transition-colors hover:text-cyan-200"
            >
              Tell us what you&apos;d build
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden>
        <path
          d="M2.5 6.5l2.2 2.2L9.5 3.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
