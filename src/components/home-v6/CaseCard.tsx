import type { caseStudies } from "@/data/caseStudies-v5";

import { TextLink } from "@/components/home/Cta";

import { links, work } from "./content";

/**
 * One case study: picture on one side, the problem and what was built on the other.
 * Light picture panel beside a dark brand panel that holds the text and the link.
 * The result row appears only once a real result is filled in.
 */
export function CaseCard({ study }: { study: (typeof caseStudies)[number] }) {
  return (
    <article className="grid h-full overflow-hidden rounded-3xl border lg:grid-cols-2">
      <div className="bg-secondary">
        <img
          src={study.image}
          alt={study.imageAlt}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="aspect-[4/3] size-full object-cover"
        />
      </div>
      <div className="flex flex-col justify-center bg-primary p-8 text-primary-foreground lg:p-14">
        <h3 className="font-display text-[1.75rem] font-semibold leading-9 tracking-tight lg:text-4xl lg:leading-[2.75rem]">
          {study.title}
        </h3>
        <p className="type-caption mt-2 text-primary-foreground/70">{study.tools}</p>
        <dl className="mt-8 grid gap-6">
          <div>
            <dt className="type-caption text-primary-foreground/70">{work.labels.problem}</dt>
            <dd className="type-body mt-1">{study.problem}</dd>
          </div>
          <div>
            <dt className="type-caption text-primary-foreground/70">{work.labels.built}</dt>
            <dd className="type-body mt-1">{study.built}</dd>
          </div>
          {/* TODO: add the real result in src/data/caseStudies-v5.ts to show this row. */}
          {study.result && (
            <div className="border-t border-primary-foreground/15 pt-6">
              <dt className="type-caption text-primary-foreground/70">{work.labels.result}</dt>
              <dd className="mt-1 font-display text-xl font-semibold lg:text-2xl">
                {study.result}
              </dd>
            </div>
          )}
        </dl>
        {/* TODO: point at this project's case study page once it exists */}
        <TextLink href={links.caseStudy} className="mt-10 self-start">
          {work.viewCase}
          <span className="sr-only">: {study.title}</span>
        </TextLink>
      </div>
    </article>
  );
}
