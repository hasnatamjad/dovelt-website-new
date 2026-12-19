import { TextLink } from "@/components/home/Cta";
import { Section } from "@/components/home/Section";
import { Reveal } from "@/components/motion/Reveal";

import { bookHref, process } from "./content";

export function Process() {
  return (
    <Section id="process" labelledBy="process-title">
      <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
        <h2 id="process-title" className="type-h2 max-w-xl text-balance">
          {process.heading}
        </h2>
        <p className="type-lead max-w-xl">{process.intro}</p>
      </Reveal>

      <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-20 xl:grid-cols-4">
        {process.steps.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-3xl border bg-card p-7 lg:p-8">
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-full bg-brand-gradient font-display text-sm font-semibold text-foreground"
                >
                  {i + 1}
                </span>
                <h3 className="type-h3 mt-6">{step.title}</h3>
                <p className="type-body mt-3">{step.text}</p>
                <div className="mt-auto pt-6">
                  <p className="type-body border-t pt-5 italic">
                    <span className="font-semibold">You get: </span>
                    {step.youGet}
                  </p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-12 flex flex-col gap-6 lg:mt-16 lg:flex-row lg:items-center lg:justify-between">
        <p className="type-lead max-w-2xl font-medium">{process.closing}</p>
        <TextLink href={bookHref} className="self-start lg:self-auto">
          {process.cta}
        </TextLink>
      </Reveal>
    </Section>
  );
}
