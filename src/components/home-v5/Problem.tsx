import { PhoneMissed, Repeat2, Unplug, type LucideIcon } from "lucide-react";

import { placeholders } from "@/assets/placeholders";
import { GradientIcon } from "@/components/home-v2/GradientIcon";
import { Section } from "@/components/home/Section";
import { Reveal } from "@/components/motion/Reveal";

import { problem } from "./content";

// One picture per point, in the same order: manual data entry, missed meetings and calls, scattered tools.
const pictures = [
  placeholders.problemRepeatWork,
  placeholders.problemMissed,
  placeholders.problemScattered,
];

// One icon above each point's title, in the same order as the pictures.
const icons: LucideIcon[] = [Repeat2, PhoneMissed, Unplug];

export function Problem() {
  return (
    <Section labelledBy="problem-title" className="py-24 lg:py-32">
      <Reveal className="max-w-3xl">
        <h2
          id="problem-title"
          className="font-display text-[2.125rem] font-semibold leading-10 tracking-[-0.025em] lg:text-5xl lg:leading-[3.25rem] text-balance"
        >
          {problem.heading}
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
                  <GradientIcon icon={icons[i] ?? Repeat2} className="mt-0.5 size-6 shrink-0" />
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight xl:text-2xl">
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
