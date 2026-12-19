import { TextLink } from "@/components/home/Cta";
import { Section } from "@/components/home/Section";
import { Reveal } from "@/components/motion/Reveal";

import { problem } from "./content";

export function Problem() {
  return (
    <Section labelledBy="problem-title" className="py-20 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="problem-title" className="type-h2 text-balance">
            {problem.heading}
          </h2>
          <p className="type-lead mt-5 max-w-md">{problem.intro}</p>
          <TextLink href="#services" className="mt-8">
            {problem.closing}
          </TextLink>
        </Reveal>

        <ol className="border-t">
          {problem.points.map((point, i) => (
            <li key={point.lead} className="border-b py-8 lg:py-10">
              <Reveal delay={i * 0.06} className="grid gap-4 sm:grid-cols-[3rem_1fr]">
                <span
                  aria-hidden="true"
                  className="font-display text-sm font-semibold text-muted-foreground"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="type-h3">{point.lead}</h3>
                  <p className="type-body mt-3 max-w-xl">{point.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
