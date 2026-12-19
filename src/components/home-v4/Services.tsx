import {
  AppWindow,
  Bot,
  LayoutDashboard,
  Layers,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { GradientIcon } from "@/components/home-v2/GradientIcon";
import { TextLink } from "@/components/home/Cta";
import { Section } from "@/components/home/Section";
import { Reveal } from "@/components/motion/Reveal";

import { services, servicesIntro } from "./content";
import { serviceWidgets } from "./ServiceWidgets";

// One per service, in the order the services are listed in content.ts.
const icons: LucideIcon[] = [Bot, Workflow, AppWindow, Layers, LayoutDashboard, Smartphone];

export function Services() {
  return (
    <Section id="services" labelledBy="services-title" className="bg-secondary">
      <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
        <h2
          id="services-title"
          className="font-display text-[2.125rem] font-semibold leading-10 tracking-[-0.025em] lg:text-5xl lg:leading-[3.25rem] max-w-xl text-balance"
        >
          {servicesIntro.heading}
        </h2>
        <p className="type-lead max-w-xl">{servicesIntro.intro}</p>
      </Reveal>

      <ol className="mt-12 border-t lg:mt-14">
        {services.map((service, i) => {
          const Widget = serviceWidgets[i];
          const Icon = icons[i];
          return (
            <li key={service.id} id={`service-${service.id}`} className="scroll-mt-24 border-b">
              <Reveal>
                <article className="grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:py-14">
                  {/* Every row: the text on the left, the visual on the right, so the edges line up down the page. */}
                  <div className="max-w-xl">
                    {Icon && <GradientIcon icon={Icon} className="size-7" />}
                    <h3 className="mt-2 text-balance font-display text-[1.625rem] font-semibold leading-8 tracking-tight lg:text-[2rem] lg:leading-10">
                      {service.headline}
                    </h3>
                    <p className="type-body mt-4">{service.text}</p>
                    <TextLink href="#contact" className="mt-6">
                      {servicesIntro.more}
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
    </Section>
  );
}
