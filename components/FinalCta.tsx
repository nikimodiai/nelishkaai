import { Reveal } from "@/components/Reveal";
import { Glow, GridLines } from "@/components/Backdrop";
import { site } from "@/lib/site";

export function FinalCta() {
  return (
    <section
      id="contact"
      className="noise relative scroll-mt-24 overflow-hidden bg-navy-975 py-20 sm:py-28"
    >
      <div aria-hidden className="seam absolute inset-x-0 top-0 h-px" />
      <GridLines />
      <Glow className="left-1/2 top-1/2 h-[380px] w-[720px] -translate-x-1/2 -translate-y-1/2 bg-cyan-500/14" />

      <div className="container-page relative">
        <Reveal className="mx-auto max-w-2xl rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-navy-850/90 to-navy-950 p-10 text-center shadow-card-lg sm:p-14">
          <h2 className="font-display text-3xl font-700 text-ink-50 text-balance sm:text-4xl">
            See what we&rsquo;ve built — or tell us what to build next.
          </h2>
          <p className="mx-auto mt-5 max-w-prose text-lg leading-relaxed text-ink-300 text-pretty">
            Start with Swarnix to see how a Nelishka product runs in a real
            business. If you have an operation that an AI product could carry,
            we&rsquo;d like to hear about it.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href={site.swarnixUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan-400 px-7 py-3.5 text-sm font-600 text-navy-975 shadow-cta transition-all hover:-translate-y-0.5 hover:bg-cyan-300 sm:w-auto"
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
            <a
              href={`mailto:${site.email}`}
              className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-7 py-3.5 text-sm font-600 text-ink-100 transition-colors hover:border-white/30 hover:bg-white/5 sm:w-auto"
            >
              Email us
            </a>
          </div>
          <p className="mt-6 text-caption text-ink-400">
            Reach the team directly at{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-cyan-300 transition-colors hover:text-cyan-200"
            >
              {site.email}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
