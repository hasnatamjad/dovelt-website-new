import { Reveal } from "@/components/motion/Reveal";

import { problem } from "./content";
import { TextLink } from "./Cta";
import { Section } from "./Section";

export function Problem() {
  return (
    <Section labelledBy="problem-title" className="py-24 lg:py-40">
      <Reveal className="max-w-3xl">
        <h2 id="problem-title" className="type-h2 text-balance">
          {problem.heading}
        </h2>
        <p className="type-lead mt-5">{problem.intro}</p>
      </Reveal>

      <ol className="mt-14 grid border-y md:grid-cols-3 md:divide-x lg:mt-20">
        {problem.points.map((point, i) => (
          <li key={point.lead} className="border-b py-10 last:border-b-0 md:border-b-0 md:px-10 md:py-12 md:first:pl-0 md:last:pr-0">
            <Reveal delay={i * 0.08}>
              <span aria-hidden="true" className="font-display text-sm font-semibold text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="type-h3 mt-6">{point.lead}</h3>
              <p className="type-body mt-3">{point.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-10">
        <TextLink href="#services">{problem.closing}</TextLink>
      </Reveal>
    </Section>
  );
}
