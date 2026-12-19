import { Reveal } from "@/components/motion/Reveal";

import { services, servicesIntro } from "./content";
import { CtaRow, TextLink } from "./Cta";
import { Section } from "./Section";

export function Services() {
  return (
    <Section id="services" labelledBy="services-title" className="border-y bg-card">
      <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
        <h2 id="services-title" className="type-h2 max-w-xl text-balance">
          {servicesIntro.heading}
        </h2>
        <p className="type-lead max-w-xl">{servicesIntro.intro}</p>
      </Reveal>

      <ol className="mt-14 border-t lg:mt-20">
        {services.map((service, i) => (
          <li key={service.name} className="border-b">
            <Reveal>
              <article className="grid gap-8 py-12 lg:grid-cols-2 lg:gap-20 lg:py-16">
                <div>
                  <p className="type-caption text-muted-foreground">
                    <span aria-hidden="true">{String(i + 1).padStart(2, "0")} / </span>
                    {service.name}
                  </p>
                  <h3 className="mt-4 max-w-md text-balance font-display text-[1.75rem] font-semibold leading-9 tracking-tight lg:text-4xl lg:leading-[2.75rem]">
                    {service.headline}
                  </h3>
                </div>
                <div className="max-w-xl">
                  <p className="type-body">{service.text}</p>
                  <p className="type-body mt-5">
                    <span className="font-semibold">Includes: </span>
                    {service.includes}
                  </p>
                  <TextLink href="#contact" className="mt-8">
                    {service.cta}
                  </TextLink>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-12 lg:mt-16">
        <CtaRow />
      </Reveal>
    </Section>
  );
}
