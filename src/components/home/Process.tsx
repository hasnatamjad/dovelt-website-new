import { motion } from "framer-motion";

import { Reveal } from "@/components/motion/Reveal";

import { bookHref, process } from "./content";
import { TextLink } from "./Cta";
import { Section } from "./Section";

export function Process() {
  return (
    <Section id="process" labelledBy="process-title" className="pt-12 lg:pt-16">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 id="process-title" className="type-h2 text-balance">
          {process.heading}
        </h2>
        <p className="type-lead mt-5">{process.intro}</p>
      </Reveal>

      <ol className="relative mt-16 grid gap-12 lg:mt-24 lg:grid-cols-4 lg:gap-10">
        {/* Progress line: runs down the steps on phones, across them on wide screens. */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-5 top-0 w-px bg-border lg:inset-x-0 lg:bottom-auto lg:top-5 lg:h-px lg:w-auto"
        >
          <motion.span
            className="absolute inset-0 origin-top bg-foreground lg:origin-left"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </span>

        {process.steps.map((step, i) => (
          <li key={step.title} className="relative pl-16 lg:pl-0 lg:pt-20">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-foreground bg-background font-display text-sm font-semibold"
            >
              {i + 1}
            </span>
            <Reveal delay={i * 0.1}>
              <h3 className="type-h3">{step.title}</h3>
              <p className="type-body mt-3">{step.text}</p>
              <p className="type-body mt-5 border-t pt-5 italic">
                <span className="font-semibold">You get: </span>
                {step.youGet}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-16 flex flex-col gap-6 lg:mt-24 lg:flex-row lg:items-center lg:justify-between">
        <p className="type-lead max-w-2xl font-medium">{process.closing}</p>
        <TextLink href={bookHref} className="self-start lg:self-auto">
          {process.cta}
        </TextLink>
      </Reveal>
    </Section>
  );
}
