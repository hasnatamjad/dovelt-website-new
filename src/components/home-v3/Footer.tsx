import { Logo } from "@/components/Logo";

import { EMAIL, footer } from "./content";

const linkClass =
  "transition-colors duration-200 hover:text-brand-bright focus-visible:text-brand-bright focus-visible:outline-hidden";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-[1340px] px-6 pb-28 pt-16 md:pb-16 lg:pt-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a
              href="#top"
              className="inline-block rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-bright focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              <Logo variant="dark" className="h-7" />
            </a>
            <p className="type-body mt-5 max-w-sm text-ink-foreground/80">{footer.tagline}</p>
            <a
              href={`mailto:${EMAIL}`}
              className={`type-body mt-5 inline-block font-medium ${linkClass}`}
            >
              {EMAIL}
            </a>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-4 md:max-w-sm md:justify-end">
              {footer.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={`type-body font-medium ${linkClass}`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="type-caption mt-14 border-t border-ink-foreground/10 pt-8 font-normal text-ink-foreground/70">
          © 2026 Dovelt · Faisalabad, Pakistan
        </p>
      </div>
    </footer>
  );
}
