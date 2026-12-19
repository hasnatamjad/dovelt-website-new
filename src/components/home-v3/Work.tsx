import { BookCallButton, TextLink } from "@/components/home/Cta";
import { Section } from "@/components/home/Section";
import { Reveal } from "@/components/motion/Reveal";
import { caseStudies } from "@/data/caseStudies";
import { testimonials } from "@/data/testimonials";

import { bookHref, work } from "./content";

/** Real testimonials only. The placeholder entry in the data file stays off the page. */
const realTestimonials = testimonials.filter((item) => item.name !== "Client name");

export function Work() {
  return (
    <Section id="work" labelledBy="work-title" className="border-y bg-card">
      <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
        <h2 id="work-title" className="type-h2 max-w-xl text-balance">
          {work.heading}
        </h2>
        <p className="type-lead max-w-xl">{work.intro}</p>
      </Reveal>

      <ul className="mt-14 grid gap-6 md:grid-cols-3 lg:mt-20">
        {caseStudies.map((study, i) => (
          <li key={study.title}>
            <Reveal delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border bg-background">
                <img
                  src={study.image}
                  alt={study.imageAlt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full bg-secondary object-cover"
                />
                <div className="flex flex-1 flex-col p-7 lg:p-8">
                  <h3 className="font-display text-2xl font-semibold leading-8 tracking-tight">
                    {study.title}
                  </h3>
                  <p className="type-caption mt-1 text-muted-foreground">{study.tools}</p>
                  <dl className="mt-6 grid gap-5">
                    <div>
                      <dt className="type-caption text-muted-foreground">{work.labels.problem}</dt>
                      <dd className="type-body mt-1">{study.problem}</dd>
                    </div>
                    <div>
                      <dt className="type-caption text-muted-foreground">{work.labels.built}</dt>
                      <dd className="type-body mt-1">{study.built}</dd>
                    </div>
                    {study.result && (
                      <div className="border-t pt-5">
                        <dt className="type-caption text-muted-foreground">{work.labels.result}</dt>
                        <dd className="mt-1 font-display text-xl font-semibold">{study.result}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      {realTestimonials.length > 0 && (
        <ul className="mt-16 grid gap-10 border-t pt-14 lg:mt-20 lg:grid-cols-2 lg:gap-16 lg:pt-16">
          {realTestimonials.map((item) => (
            <li key={`${item.name}-${item.company}`}>
              <figure>
                <blockquote className="font-display text-2xl font-semibold leading-9 tracking-tight">
                  “{item.quote}”
                </blockquote>
                <figcaption className="type-body mt-6">
                  <span className="font-semibold">{item.name}</span>
                  <span className="block text-muted-foreground">
                    {item.role}, {item.company}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}

      <Reveal className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-5 lg:mt-20">
        <BookCallButton />
        <TextLink href={bookHref}>{work.cta}</TextLink>
      </Reveal>
    </Section>
  );
}
