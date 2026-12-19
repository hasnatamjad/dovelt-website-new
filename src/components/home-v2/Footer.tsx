import { siInstagram, siX } from "simple-icons";

import { EMAIL, footer } from "@/components/home/content";
import { Logo } from "@/components/Logo";

import { PHONE, copy, links, services, socials } from "./content";

const text = copy.footer;

// LinkedIn is not in the icon set, so its mark is kept here.
const LINKEDIN_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";
const socialPaths: Record<(typeof socials)[number]["name"], string> = {
  Instagram: siInstagram.path,
  LinkedIn: LINKEDIN_PATH,
  X: siX.path,
};

const linkClass =
  "rounded-sm transition-colors duration-200 hover:text-brand-bright focus-visible:text-brand-bright focus-visible:outline-hidden";
const titleClass = "type-caption text-ink-foreground/60";
const listClass = "type-body mt-5 grid gap-3";

export function Footer() {
  const phoneHref = `tel:${PHONE.replace(/[^\d+]/g, "")}`;

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-[1340px] px-6 pb-28 pt-16 md:pb-12 lg:pt-24">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-10">
          <div>
            <a
              href="#top"
              className="inline-block rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-bright focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              <Logo variant="dark" className="h-7" />
            </a>
            <p className="type-body mt-5 max-w-xs text-ink-foreground/80">{footer.tagline}</p>
            <ul className="mt-8 flex gap-5">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`block ${linkClass}`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      fill="currentColor"
                      className="size-5"
                    >
                      <path d={socialPaths[social.name]} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={text.servicesTitle}>
            <h2 className={titleClass}>{text.servicesTitle}</h2>
            <ul className={listClass}>
              {services.map((service) => (
                <li key={service.name}>
                  <a href="#services" className={linkClass}>
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={text.companyTitle}>
            <h2 className={titleClass}>{text.companyTitle}</h2>
            <ul className={listClass}>
              {footer.links
                .filter((link) => link.href !== "#services")
                .map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={linkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
            </ul>
          </nav>

          <div>
            <h2 className={titleClass}>{text.contactTitle}</h2>
            <ul className={listClass}>
              <li>
                <a href={`mailto:${EMAIL}`} className={linkClass}>
                  {EMAIL}
                </a>
              </li>
              {/* TODO: dummy number for now (PHONE in content.ts) */}
              {PHONE && (
                <li>
                  <a href={phoneHref} className={linkClass}>
                    {PHONE}
                  </a>
                </li>
              )}
              <li className="text-ink-foreground/80">{text.location}</li>
            </ul>
          </div>
        </div>

        <div className="type-caption mt-16 flex flex-col gap-4 border-t border-ink-foreground/10 pt-8 font-normal text-ink-foreground/70 sm:flex-row sm:items-center sm:justify-between md:pr-20">
          <p>{text.rights}</p>
          {/* TODO: point at the Privacy Policy and Terms of Service pages once they exist */}
          <ul className="flex gap-8">
            <li>
              <a href={links.privacy} className={linkClass}>
                {text.privacy}
              </a>
            </li>
            <li>
              <a href={links.terms} className={linkClass}>
                {text.terms}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
