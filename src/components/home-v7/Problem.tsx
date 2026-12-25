
import { placeholders } from "@/assets/placeholders";
import { MissedCall, RepeatWork, Scattered, type DoveltIcon } from "@/components/icons/DoveltIcons";
import { Section } from "./Section";
import { Reveal } from "@/components/motion/Reveal";

import { problem } from "./content";
import { gradientText } from "@/components/GradientText";

// One picture per point, in the same order: manual data entry, missed meetings and calls, scattered tools.
const pictures = [
  placeholders.problemRepeatWork,
  placeholders.problemMissed,
  placeholders.problemScattered,
];

// One icon above each point's title, in the same order as the pictures.
const icons: DoveltIcon[] = [RepeatWork, MissedCall, Scattered];

export function Problem() {
  return (
    <Section labelledBy="problem-title" className="bg-secondary">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2
          id="problem-title"
          className="font-display text-[1.75rem] font-semibold leading-[2.125rem] tracking-[-0.02em] sm:text-[2.25rem] sm:leading-[2.75rem] lg:text-[2.75rem] lg:leading-[3.25rem] text-pretty"
        >
          {gradientText(problem.heading)}
        </h2>
        <p className="type-lead mt-5">{problem.intro}</p>
      </Reveal>

      <ol className="mt-10 grid gap-14 lg:mt-12 lg:grid-cols-3 lg:gap-12">
        {problem.points.map((point, i) => {
          return (
            <li key={point.lead}>
              <Reveal delay={i * 0.08}>
                <img
                  src={pictures[i]}
                  alt={point.alt}
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/2] w-full rounded-2xl border object-cover"
                />
                {/* Same short title and same two-line text in every column, so the rows line up. */}
                {/* Icon on the left; heading and text share the column on the right. */}
                <div className="mt-8 flex items-start gap-3">
                  {(() => {
                    const Icon = icons[i] ?? RepeatWork;
                    return <Icon className="mt-0.5 size-7 shrink-0 text-foreground" />;
                  })()}
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight lg:text-2xl">
                      {point.lead}
                    </h3>
                    <p className="mt-2 text-base leading-6">{point.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
