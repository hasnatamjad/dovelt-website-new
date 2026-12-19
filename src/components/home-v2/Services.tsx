import { AppWindow, Bot, LayoutDashboard, Smartphone, type LucideIcon } from "lucide-react";

import { servicesIntro } from "@/components/home/content";
import { CtaRow, TextLink } from "@/components/home/Cta";
import { Section } from "@/components/home/Section";
import { Reveal } from "@/components/motion/Reveal";

import { copy, links, services } from "./content";
import { GradientIcon } from "./GradientIcon";
import { serviceWidgets } from "./ServiceWidgets";

const icons: LucideIcon[] = [AppWindow, Bot, LayoutDashboard, Smartphone];

export function Services() {
  return (
    <Section id="services" labelledBy="services-title" className="border-y bg-card">
      <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
        <h2 id="services-title" className="type-h2 max-w-xl text-balance">
          {servicesIntro.heading}
        </h2>
        <p className="type-lead max-w-xl">{copy.servicesIntro}</p>
      </Reveal>

      <ol className="mt-14 border-t lg:mt-20">
        {services.map((service, i) => {
          const icon = icons[i];
          const Widget = serviceWidgets[i];
          return (
            <li key={service.name} className="border-b">
              <Reveal>
                <article className="grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:py-16">
                  <div className="max-w-xl">
                    {icon && <GradientIcon icon={icon} className="size-10" />}
                    <p className="type-caption mt-3 text-muted-foreground">{service.name}</p>
                    <h3 className="mt-3 text-balance font-display text-[1.75rem] font-semibold leading-9 tracking-tight lg:text-4xl lg:leading-[2.75rem]">
                      {service.headline}
                    </h3>
                    <p className="type-body mt-5">{service.text}</p>
                    {/* TODO: point at this service's own page once it exists */}
                    <TextLink href={links.service} className="mt-8">
                      {copy.serviceCta}
                      <span className="sr-only"> about {service.name}</span>
                    </TextLink>
                  </div>

                  {Widget && (
                    <div aria-hidden="true" className="flex justify-center lg:justify-end">
                      <Widget />
                    </div>
                  )}
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Reveal className="mt-12 lg:mt-16">
        <CtaRow />
      </Reveal>
    </Section>
  );
}
