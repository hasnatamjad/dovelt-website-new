import { useEffect, useState } from "react";
import { siWhatsapp } from "simple-icons";

import { cn } from "@/lib/utils";

import { whatsappHref, linkTarget } from "./content";
import { BookCallButton } from "./Cta";

/** The WhatsApp button, plus a slim "Book a free call" bar on phones once the hero is out of view. */
export function FloatingActions() {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("hero");
    const contactEl = document.getElementById("contact");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === heroEl) setPastHero(!entry.isIntersecting);
        // The bar steps aside from the contact form onwards.
        if (entry.target === contactEl) {
          setAtContact(entry.isIntersecting || entry.boundingClientRect.top < 0);
        }
      }
    });
    if (heroEl) observer.observe(heroEl);
    if (contactEl) observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  const barShown = pastHero && !atContact;

  return (
    <>
      {/* TODO: add WhatsApp number (WHATSAPP_NUMBER in content.ts) */}
      <a
        href={whatsappHref}
        {...linkTarget(whatsappHref)}
        aria-label="WhatsApp us"
        className={cn(
          "fixed right-4 z-40 grid size-14 place-items-center rounded-full border border-primary-foreground/15 bg-primary text-primary-foreground transition-[bottom,transform] duration-300 hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:bottom-6 md:right-6",
          barShown ? "bottom-24" : "bottom-4",
        )}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="size-6">
          <path d={siWhatsapp.path} />
        </svg>
      </a>

      <div
        {...(barShown ? {} : { inert: true })}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t bg-card px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 transition-transform duration-300 md:hidden",
          barShown ? "translate-y-0" : "translate-y-full",
        )}
      >
        <BookCallButton className="w-full" />
      </div>
    </>
  );
}
