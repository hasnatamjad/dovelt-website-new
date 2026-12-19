import { CtaRow, TextLink } from "@/components/home/Cta";
import { Section } from "@/components/home/Section";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

import { services, servicesIntro } from "./content";

export function Services() {
  return (
    <Section id="services" labelledBy="services-title" className="border-y bg-card">
      <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
        <h2 id="services-title" className="type-h2 max-w-xl text-balance">
          {servicesIntro.heading}
        </h2>
        <p className="type-lead max-w-xl">{servicesIntro.intro}</p>
      </Reveal>

      {/* The two main focus areas are larger; the other four sit in a row beneath them. */}
      <ul className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4 lg:mt-20">
        {services.map((service, i) => (
          <li key={service.name} className={cn(service.featured && "xl:col-span-2")}>
            <Reveal delay={(i % 4) * 0.06} className="h-full">
              <article
                className={cn(
                  "flex h-full flex-col rounded-3xl border p-7 lg:p-9",
                  service.featured ? "bg-secondary lg:p-12" : "bg-background",
                )}
              >
                <p className="type-caption text-muted-foreground">
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")} / </span>
                  {service.name}
                </p>
                <h3
                  className={cn(
                    "mt-4 text-balance font-display font-semibold tracking-tight",
                    service.featured
                      ? "text-[1.75rem] leading-9 lg:text-4xl lg:leading-[2.75rem]"
                      : "text-xl leading-7 lg:text-2xl lg:leading-8",
                  )}
                >
                  {service.headline}
                </h3>
                <p className="type-body mt-4 max-w-xl">{service.text}</p>

                {service.examples.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.examples.map((example) => (
                      <li
                        key={example}
                        className="type-caption rounded-full border bg-card px-3.5 py-1.5"
                      >
                        {example}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-8">
                  <TextLink href="#contact">{service.cta}</TextLink>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-12 flex flex-col gap-6 lg:mt-16 lg:flex-row lg:items-center lg:gap-10">
        <p className="type-lead font-medium">{servicesIntro.closingPrompt}</p>
        <CtaRow />
      </Reveal>
    </Section>
  );
}
