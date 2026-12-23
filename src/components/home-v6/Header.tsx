import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { DoveltWordmark } from "@/components/DoveltWordmark";
import { cn } from "@/lib/utils";

import { navLinks } from "./content";

const linkClass =
  "type-caption relative text-foreground after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-gradient after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:outline-hidden focus-visible:after:scale-x-100";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={cn(
          // The bar stays the same liquid-glass pill at all times; the phone menu opens as its own panel below.
          "liquid-glass mx-auto rounded-full md:max-w-[44rem] lg:max-w-[52rem]",
        )}
      >
        <div className="flex h-14 items-center justify-between gap-6 pl-6 pr-2 md:px-7">
          <a
            href="#top"
            className="shrink-0 rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
          >
            <DoveltWordmark />
          </a>

          <nav
            aria-label="Main"
            className={cn(
              "hidden items-center gap-6 whitespace-nowrap py-2 md:flex lg:gap-8",
            )}
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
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
      </div>

      {/* Phone menu: a separate glass panel under the bar, unrolled from the top like a curtain. */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="liquid-glass mx-auto mt-2 flex flex-col rounded-3xl bg-white/80 px-6 py-3 md:hidden"
            initial={{ clipPath: "inset(-48px -48px 100% -48px round 1.5rem)", opacity: 0, y: -6 }}
            animate={{ clipPath: "inset(-48px -48px -48px -48px round 1.5rem)", opacity: 1, y: 0 }}
            exit={{ clipPath: "inset(-48px -48px 100% -48px round 1.5rem)", opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="type-body border-b border-foreground/10 py-3 font-medium text-foreground last:border-b-0"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
