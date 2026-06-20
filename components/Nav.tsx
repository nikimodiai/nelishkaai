"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { LogoMark } from "@/components/Logo";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-navy-975/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="container-page flex h-16 items-center justify-between sm:h-[4.5rem]"
      >
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label={`${site.name} home`}
        >
          <LogoMark className="h-11 w-11" />
          {/* Wordmark matched to the logo: NELISHKA over AI SOLUTIONS */}
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-700 tracking-[0.14em] text-ink-50">
              NELISHKA
            </span>
            <span className="mt-1 text-[0.6rem] font-600 tracking-[0.34em] text-cyan-300">
              AI SOLUTIONS
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-500 text-ink-300 transition-colors hover:text-ink-50"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#products"
            className="ml-3 rounded-full bg-cyan-400 px-4 py-2 text-sm font-600 text-navy-975 shadow-cta transition-all hover:bg-cyan-300"
          >
            Explore Products
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-200 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Burger open={open} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div id="mobile-menu" className={`md:hidden ${open ? "block" : "hidden"}`}>
        <div className="container-page flex flex-col gap-1 border-t border-white/10 bg-navy-975/95 pb-6 pt-3 backdrop-blur-xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-500 text-ink-200 transition-colors hover:bg-white/5 hover:text-ink-50"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#products"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-lg bg-cyan-400 px-3 py-3 text-center text-base font-600 text-navy-975"
          >
            Explore Products
          </a>
        </div>
      </div>
    </header>
  );
}

function Burger({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-5">
      <span
        className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
          open ? "top-1.5 rotate-45" : "top-0"
        }`}
      />
      <span
        className={`absolute left-0 top-1.5 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
          open ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
          open ? "top-1.5 -rotate-45" : "top-3"
        }`}
      />
    </span>
  );
}
