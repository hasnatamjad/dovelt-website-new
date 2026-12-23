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
          "liquid-glass mx-auto transition-[border-radius,background-color] duration-300 motion-reduce:transition-none",
          "md:max-w-[44rem] lg:max-w-[52rem]",
          // Liquid glass at all times. A full pill while closed; the open phone menu gets a
          // softer corner and a whiter pane so the links stay easy to read.
          open ? "rounded-[1.75rem] bg-white/85" : "rounded-full",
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

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              className="flex flex-col gap-1 border-t border-white/60 px-6 pb-6 pt-4 md:hidden"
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
