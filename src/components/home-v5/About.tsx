import { Globe, Handshake, Presentation, Users, type LucideIcon } from "lucide-react";

import { Section } from "@/components/home/Section";
import { Reveal } from "@/components/motion/Reveal";

import { about } from "./content";

// One icon per point, in the same order: output, fast start, prototypes, industry know-how.
const icons: LucideIcon[] = [Users, Handshake, Presentation, Globe];

/** Why Dovelt: a centred headline and subline, then four points, each with a teal icon tile. */
export function About() {
  return (
    <Section id="about" labelledBy="about-title" className="lg:py-36">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2
          id="about-title"
          className="font-display text-[2.125rem] font-semibold leading-10 tracking-[-0.025em] lg:text-5xl lg:leading-[3.5rem] text-balance"
        >
          {about.heading}
          <br />
          <span className="bg-gradient-to-r from-[#2DD4BF] to-[#0E9F90] bg-clip-text text-transparent">
            {about.headingHighlight}
          </span>
        </h2>
        <p className="type-lead mx-auto mt-6 max-w-2xl text-muted-foreground">{about.intro}</p>
      </Reveal>

      <ul className="mx-auto mt-14 grid max-w-5xl gap-10 sm:grid-cols-2 sm:gap-x-12 lg:mt-20 lg:gap-y-14">
        {about.points.map((point, i) => {
          const Icon = icons[i];
          return (
            <li key={point.title}>
              <Reveal delay={i * 0.06} className="flex items-start gap-5 lg:gap-6">
                {Icon && (
                  <span
                    aria-hidden="true"
                    className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-foreground lg:size-16"
                  >
                    <Icon className="size-6 lg:size-7" strokeWidth={1.75} />
                  </span>
                )}
                <div className="pt-1">
                  <h3 className="font-display text-xl font-semibold tracking-tight lg:text-2xl">
                    {point.title}
                  </h3>
                  <p className="type-body mt-2 text-muted-foreground">{point.text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
