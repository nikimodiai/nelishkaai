import { navLinks, site } from "@/lib/site";
import { LogoFull } from "@/components/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-navy-975">
      <div className="container-page py-14">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <a
              href="#top"
              className="block w-44 transition-opacity hover:opacity-90"
              aria-label={`${site.name} home`}
            >
              <LogoFull />
            </a>
            <p className="mt-5 text-sm leading-relaxed text-ink-300">
              AI SaaS products that businesses run on. Built and supported in
              India.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3.5">
            <span className="text-caption font-600 uppercase tracking-[0.14em] text-ink-400">
              Explore
            </span>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-ink-300 transition-colors hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3.5">
            <span className="text-caption font-600 uppercase tracking-[0.14em] text-ink-400">
              Products
            </span>
            <a
              href={site.swarnixUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink-300 transition-colors hover:text-cyan-300"
            >
              Swarnix ↗
            </a>
            <span className="text-sm text-ink-400">More coming soon</span>
          </div>

          <div className="flex flex-col gap-3.5">
            <span className="text-caption font-600 uppercase tracking-[0.14em] text-ink-400">
              Legal
            </span>
            <a
              href="/terms-of-service"
              className="text-sm text-ink-300 transition-colors hover:text-cyan-300"
            >
              Terms of Service
            </a>
            <a
              href="/privacy-policy"
              className="text-sm text-ink-300 transition-colors hover:text-cyan-300"
            >
              Privacy Policy
            </a>
          </div>

          <div className="flex flex-col gap-3.5">
            <span className="text-caption font-600 uppercase tracking-[0.14em] text-ink-400">
              Contact
            </span>
            <a
              href={`mailto:${site.email}`}
              className="text-sm text-ink-300 transition-colors hover:text-cyan-300"
            >
              {site.email}
            </a>
            <span className="text-sm text-ink-400">{site.domain}</span>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-caption text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Made in India</p>
        </div>
      </div>
    </footer>
  );
}
