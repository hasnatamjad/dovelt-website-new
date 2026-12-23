import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";

import { DoveltWordmark } from "@/components/DoveltWordmark";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { bookHref, CTA_PRIMARY, navLinks } from "./content";

const linkClass =
  "type-caption relative text-foreground after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-gradient after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:outline-hidden focus-visible:after:scale-x-100";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // On wider screens the bar shrinks to the logo and button while the visitor scrolls down,
  // and opens again with the menu as soon as they scroll back up.
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();
  const last = useRef(0);
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 16);
    const delta = y - last.current;
    // Small movements add up before they count, so the bar does not flicker.
    if (y > 120 && Math.abs(delta) < 6) return;
    last.current = y;
    setCompact(y > 120 && delta > 0);
  });

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={cn(
          "mx-auto rounded-2xl border transition-[max-width,box-shadow,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          compact ? "md:max-w-[34rem] lg:max-w-[40rem]" : "md:max-w-[46rem] lg:max-w-[58rem]",
          // At the top: no border, soft shadow on a light frosted bar. Scrolled: liquid glass. Menu open: solid.
          open
            ? "border-white bg-white shadow-soft"
            : scrolled
              ? "liquid-glass"
              : "border-transparent bg-white/70 shadow-soft backdrop-blur-md",
        )}
      >
        <div className="flex h-16 items-center justify-between gap-6 pl-5 pr-3 md:pl-6">
          <a
            href="#top"
            className="shrink-0 rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
          >
            <DoveltWordmark />
          </a>

          <nav
            aria-label="Main"
            inert={compact}
            className={cn(
              "hidden items-center gap-6 overflow-hidden whitespace-nowrap py-2 transition-[max-width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:flex lg:gap-8",
              compact ? "max-w-0 opacity-0" : "max-w-[30rem] opacity-100",
            )}
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            {/* The one action, in the brand button, visible at every screen size. */}
            <Button asChild variant="brand" size="pillSm">
              <a href={bookHref}>
                <span className="md:hidden">Book a call</span>
                <span className="hidden md:inline">{CTA_PRIMARY}</span>
              </a>
            </Button>
            <button
              type="button"
              className="grid size-10 cursor-pointer place-items-center rounded-full text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              className="flex flex-col gap-1 border-t px-6 pb-6 pt-4 md:hidden"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="type-body py-2.5 font-medium text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
