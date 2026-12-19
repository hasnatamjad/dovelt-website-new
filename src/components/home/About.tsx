import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";

import { about, numbers } from "./content";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" labelledBy="about-title" className="lg:py-40">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="about-title" className="type-h2 max-w-md text-balance">
            {about.heading}
          </h2>
          <p className="type-lead mt-6 max-w-xl">{about.intro}</p>
          <p className="type-body mt-8 max-w-xl border-l-2 border-brand pl-5 font-medium">
            {about.support}
          </p>
        </Reveal>

        <ul className="border-t">
          {about.points.map((point) => (
            <li key={point.title} className="border-b py-8 lg:py-10">
              <Reveal>
                <h3 className="type-h3">{point.title}</h3>
                <p className="type-body mt-3 max-w-xl">{point.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Reveal className="mt-20 lg:mt-32">
        <dl className="grid gap-12 sm:grid-cols-3 sm:gap-8">
          {numbers.map((item) => (
            <div key={item.label} className="flex flex-col">
              <dt className="order-2 mt-4 font-display text-xl font-semibold">{item.label}</dt>
              <dd className="order-1 font-display text-7xl font-semibold leading-none tracking-tighter lg:text-9xl">
                {item.value === null ? item.display : <CountUp value={item.value} suffix="+" />}
              </dd>
              <dd className="type-caption order-3 mt-1 font-normal text-muted-foreground">
                {item.context}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
