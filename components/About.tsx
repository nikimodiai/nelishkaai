import { Reveal } from "@/components/Reveal";
import { GridLines } from "@/components/Backdrop";

const facts = [
  ["Based in", "India"],
  ["Focus", "AI SaaS"],
  ["Products live", "Swarnix"],
  ["First market", "Jewellery retail"],
] as const;

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-navy-900 py-20 sm:py-28"
    >
      <div aria-hidden className="seam absolute inset-x-0 top-0 h-px" />
      <GridLines className="opacity-40" />
      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">
              <span aria-hidden className="h-px w-5 bg-cyan-400/70" />
              About Nelishka
            </span>
            <h2 className="mt-4 font-display text-3xl font-700 text-ink-50 text-balance sm:text-4xl">
              An Indian AI software company that ships and supports its own
              products.
            </h2>
            <div className="mt-6 max-w-prose space-y-5 text-base leading-relaxed text-ink-300 text-pretty">
              <p>
                Nelishka AI Solutions is a small, product-focused team based in
                India. We pick one industry at a time, learn how it actually
                runs, and build AI software that fits the work — then we stay on
                to keep it running well.
              </p>
              <p>
                We started with jewellery retail because the gap was obvious:
                owners were tracking valuable stock by hand and answering the
                same customer questions all day. Swarnix is our answer, and
                it&apos;s in use now. The next product will come from the same
                approach.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-navy-800 to-navy-950 p-8 shadow-card sm:p-9">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-7">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-caption font-500 uppercase tracking-[0.12em] text-ink-400">
                      {k}
                    </dt>
                    <dd className="mt-1.5 font-display text-lg font-600 text-ink-50">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 border-t border-white/10 pt-7">
                <p className="relative pl-5 text-base leading-relaxed text-ink-200">
                  <span
                    aria-hidden
                    className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-0.5 rounded-full bg-cyan-400/60"
                  />
                  &ldquo;Build software a business can lean on, support it like
                  you mean it, and only call something done when it works in the
                  real world.&rdquo;
                </p>
                <p className="mt-3 pl-5 text-caption font-500 text-ink-400">
                  — How we work
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
