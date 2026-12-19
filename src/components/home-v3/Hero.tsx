import { Check } from "lucide-react";

import { BookCallButton, TextLink } from "@/components/home/Cta";

import { hero } from "./content";

// CSS entrance so the first screen appears without waiting for scripts.
const enter =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:fill-mode-both";

/** A concrete picture of what the product does: one after-hours call, start to finish. */
function WorkflowCard() {
  const { demo } = hero;
  return (
    <figure className="relative mx-auto w-full max-w-xl">
      <div className="rounded-3xl border bg-card p-6 shadow-soft sm:p-8">
        <p className="type-caption text-muted-foreground">{demo.label}</p>
        <figcaption className="mt-1 font-display text-xl font-semibold tracking-tight sm:text-2xl">
          {demo.title}
        </figcaption>

        <ol className="mt-7 grid gap-5">
          {demo.steps.map((step) => (
            <li key={step.text} className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-gradient text-foreground"
              >
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="type-body">{step.text}</p>
              </div>
              <span className="type-caption shrink-0 pt-0.5 font-normal tabular-nums text-muted-foreground">
                {step.time}
              </span>
            </li>
          ))}
        </ol>

        <p className="type-caption mt-7 border-t pt-5 font-normal text-muted-foreground">
          {demo.footer}
        </p>
      </div>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="hero" className="pb-16 pt-32 lg:pb-24 lg:pt-44" aria-labelledby="hero-title">
      <div className="mx-auto grid w-full max-w-[1340px] items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className={`type-caption text-muted-foreground ${enter}`}>{hero.eyebrow}</p>
          <h1 id="hero-title" className={`type-h1 mt-4 max-w-2xl text-balance ${enter}`}>
            {hero.title}
          </h1>
          <p className={`type-lead mt-6 max-w-xl motion-safe:delay-150 ${enter}`}>{hero.subhead}</p>

          <div
            className={`mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 motion-safe:delay-300 ${enter}`}
          >
            <BookCallButton />
            <TextLink href="#services" arrow={false}>
              {hero.secondary}
            </TextLink>
          </div>
          <p className={`type-caption mt-4 font-normal text-muted-foreground ${enter}`}>
            {hero.reassurance}
          </p>

          <ul
            className={`mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t pt-6 motion-safe:delay-300 ${enter}`}
          >
            {hero.trust.map((item) => (
              <li key={item} className="type-caption">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className={`motion-safe:delay-200 ${enter}`}>
          <WorkflowCard />
        </div>
      </div>
    </section>
  );
}
