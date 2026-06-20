"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GridLines, Glow } from "@/components/Backdrop";
import { EASE } from "@/components/Reveal";

const trust = [
  ["Live in production", "Swarnix"],
  ["Languages handled", "Multilingual"],
  ["Works where owners are", "WhatsApp"],
  ["No spreadsheets", "Real inventory"],
] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: EASE },
  });

  return (
    <section className="noise relative overflow-hidden bg-navy-975 pt-28 sm:pt-32">
      {/* Backdrop: a single high glow anchored behind the headline, plus a
          quieter one off to the side. One light source, not a field of blobs. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-navy-925 via-navy-975 to-navy-975"
      />
      <GridLines />
      <Glow className="left-1/2 top-[-12%] h-[520px] w-[820px] -translate-x-1/2 bg-cyan-500/20" />
      <Glow className="right-[-10%] top-[26%] h-[300px] w-[300px] bg-steel-600/35" />

      <div className="container-page relative pb-16 sm:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-caption font-500 text-ink-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(46,169,232,0.65)]" />
              AI SaaS, built in India
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-7 font-display text-4xl font-700 text-ink-50 text-balance sm:text-5xl md:text-6xl"
          >
            We build the AI software{" "}
            <br className="hidden sm:block" />
            businesses actually{" "}
            <span className="text-gradient-cyan">run on</span>.
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-300 text-pretty"
          >
            Nelishka designs and ships AI products that hold up in daily
            operations — not demos that fall over the moment real work hits them.
            Our first product, Swarnix, already runs inside jewellery stores.
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <a
              href="#products"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3.5 text-sm font-600 text-navy-975 shadow-cta transition-all hover:-translate-y-0.5 hover:bg-cyan-300 sm:w-auto"
            >
              Explore Our Products
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform group-hover:translate-y-0.5"
                aria-hidden
              >
                <path
                  d="M8 3v10M3 8l5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#approach"
              className="group inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3.5 text-sm font-500 text-ink-200 transition-colors hover:text-ink-50 sm:w-auto"
            >
              How we build
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </motion.div>
        </div>

        {/* Trust strip — four facts framed as a single instrument panel.
            Hairline dividers between cells read cleaner than four boxes. */}
        <motion.div {...fadeUp(0.34)} className="mx-auto mt-16 max-w-4xl">
          <div className="grid grid-cols-2 divide-white/[0.07] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] sm:grid-cols-4 sm:divide-x">
            {trust.map(([label, value], i) => (
              <div
                key={label}
                className={`px-5 py-6 text-center ${
                  i < 2 ? "border-b border-white/[0.07] sm:border-b-0" : ""
                } ${i === 1 ? "border-l border-white/[0.07] sm:border-l-0" : ""} ${
                  i === 3 ? "border-l border-white/[0.07] sm:border-l-0" : ""
                }`}
              >
                <div className="font-display text-lg font-600 text-ink-50">
                  {value}
                </div>
                <div className="mt-1.5 text-caption text-ink-400">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom fade into the next section */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-navy-975"
      />
    </section>
  );
}
