import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";

import { TextLink } from "@/components/home/Cta";
import { Section } from "./Section";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

import { services, servicesIntro } from "./content";
import { serviceWidgets } from "./ServiceWidgets";
import { gradientText } from "@/components/GradientText";

/**
 * The six services as a numbered accordion. All closed to start; one open at a time.
 * Open: the service's demo animation, one line of text, then "Learn more".
 */
export function Services() {
  const [open, setOpen] = useState<string | null>(null);
  const baseId = useId();

  return (
    <Section id="services" labelledBy="services-title" className="bg-white">
      <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
        <h2
          id="services-title"
          className="font-display text-[1.75rem] font-semibold leading-[2.125rem] tracking-[-0.02em] sm:text-[2.25rem] sm:leading-[2.75rem] lg:text-[2.75rem] lg:leading-[3.25rem] max-w-xl text-pretty"
        >
          {gradientText(servicesIntro.heading)}
        </h2>
        <p className="type-lead max-w-xl">{servicesIntro.intro}</p>
      </Reveal>

      <ol className="mt-12 border-t lg:mt-14">
        {services.map((service, i) => {
          const Widget = serviceWidgets[i];
          const isOpen = open === service.id;
          const buttonId = `${baseId}-${service.id}-button`;
          const panelId = `${baseId}-${service.id}-panel`;
          const number = String(i + 1).padStart(2, "0");

          return (
            <li key={service.id} id={`service-${service.id}`} className="scroll-mt-24 border-b">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : service.id)}
                  className="group flex w-full items-center gap-4 py-6 text-left sm:gap-5 sm:py-7 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 lg:gap-10 lg:py-9"
                >
                  <span
                    className={cn(
                      "w-7 shrink-0 font-display text-sm font-semibold tabular-nums transition-colors sm:w-8 lg:w-12 lg:text-base",
                      isOpen ? "text-[#0E9F90]" : "text-muted-foreground",
                    )}
                  >
                    {number}
                  </span>
                  <span className="flex-1 text-pretty font-display text-[1.125rem] font-semibold leading-6 tracking-tight sm:text-[1.375rem] sm:leading-7 lg:text-[2rem] lg:leading-10">
                    {service.headline}
                  </span>
                  {/* Small plus that turns into a minus: the upright bar folds away when open. */}
                  <span
                    aria-hidden="true"
                    className="relative flex size-[1.375rem] shrink-0 items-center justify-center rounded-full bg-brand-gradient text-foreground transition-transform duration-300 group-hover:scale-110 lg:size-7"
                  >
                    <span className="absolute h-[1.5px] w-2 rounded-full bg-current lg:w-2.5" />
                    <span
                      className={cn(
                        "absolute h-2 w-[1.5px] rounded-full bg-current transition-transform duration-300 lg:h-2.5",
                        isOpen ? "scale-y-0" : "scale-y-100",
                      )}
                    />
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    key="panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    {/* On desktop, lined up under the heading, past the number column. */}
                    <div className="pb-10 lg:pb-14 lg:pl-[5.5rem]">
                      {Widget && (
                        <div aria-hidden="true" className="max-w-[34rem]">
                          <Widget />
                        </div>
                      )}
                      <p className="type-body mt-6 max-w-xl">{service.text}</p>
                      <TextLink href="#contact" className="mt-6">
                        {servicesIntro.more}
                      </TextLink>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
