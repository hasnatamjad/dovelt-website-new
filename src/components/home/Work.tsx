import { Reveal } from "@/components/motion/Reveal";
import { caseStudies, RESULT_PLACEHOLDER } from "@/data/caseStudies";
import { cn } from "@/lib/utils";

import { bookHref, work } from "./content";
import { BookCallButton, TextLink } from "./Cta";
import { Section } from "./Section";
import { Testimonials } from "./Testimonials";

export function Work() {
  return (
    <Section id="work" labelledBy="work-title" className="border-y bg-card">
      <Reveal>
        <h2 id="work-title" className="type-h2 max-w-2xl text-balance">
          {work.heading}
        </h2>
        <p className="type-lead mt-5 max-w-xl">{work.intro}</p>
      </Reveal>

      <ul className="mt-14 grid gap-8 lg:mt-20 lg:gap-10">
        {caseStudies.map((study, i) => (
          <li key={study.title}>
            <Reveal>
              <article className="grid overflow-hidden rounded-3xl border lg:grid-cols-2">
                <div className={cn("bg-secondary", i % 2 === 1 && "lg:order-last")}>
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] size-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 lg:p-16">
                  <h3 className="font-display text-[1.75rem] font-semibold leading-9 tracking-tight lg:text-4xl lg:leading-[2.75rem]">
                    {study.title}
                  </h3>
                  <p className="type-caption mt-2 text-muted-foreground">{study.tools}</p>
                  <dl className="mt-8 grid gap-6">
                    <div>
                      <dt className="type-caption text-muted-foreground">{work.labels.problem}</dt>
                      <dd className="type-body mt-1">{study.problem}</dd>
                    </div>
                    <div>
                      <dt className="type-caption text-muted-foreground">{work.labels.built}</dt>
                      <dd className="type-body mt-1">{study.built}</dd>
                    </div>
                    <div className="border-t pt-6">
                      <dt className="type-caption text-muted-foreground">{work.labels.result}</dt>
                      <dd className="mt-1 font-display text-xl font-semibold lg:text-2xl">
                        {study.result ?? RESULT_PLACEHOLDER}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Testimonials />

      <Reveal className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-5 lg:mt-20">
        <BookCallButton />
        <TextLink href={bookHref}>{work.cta}</TextLink>
      </Reveal>
    </Section>
  );
}
