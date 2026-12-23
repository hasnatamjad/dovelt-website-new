import { Bot, LifeBuoy, PlugZap, UserCheck, type LucideIcon } from "lucide-react";

import { placeholders } from "@/assets/placeholders";
import { BookCallButton } from "@/components/home/Cta";
import { Section } from "@/components/home/Section";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

import { about, numbers } from "./content";

// One icon per point, in the same order: AI, senior engineers, integrations, support.
const icons: LucideIcon[] = [Bot, UserCheck, PlugZap, LifeBuoy];

export function About() {
  return (
    <Section id="about" labelledBy="about-title" className="lg:py-40">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2
            id="about-title"
            className="font-display text-[2.125rem] font-semibold leading-10 tracking-[-0.025em] lg:text-5xl lg:leading-[3.25rem] max-w-md text-balance"
          >
            {about.heading}{" "}
            <span className="bg-gradient-to-r from-[#2DD4BF] to-[#0E9F90] bg-clip-text text-transparent">
              {about.headingHighlight}
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-7">{about.intro}</p>
          {/* TODO: replace with a real photo of the team or office */}
          <img
            src={placeholders.workspacePhoto}
            alt={about.photoAlt}
            width={1472}
            height={1104}
            loading="lazy"
            decoding="async"
            className="mt-10 aspect-[4/3] w-full rounded-3xl object-cover"
          />
          <p className="type-body mt-8 max-w-xl border-l-2 border-brand pl-5 font-medium">
            {about.support}
          </p>
          <BookCallButton className="mt-9" />
        </Reveal>

        {/* Each point: a teal icon tile, then a short title and one line. */}
        <ul className="grid content-start gap-10 lg:gap-14">
          {about.points.map((point, i) => {
            const Icon = icons[i];
            return (
              <li key={point.title}>
                <Reveal className="flex items-start gap-5 lg:gap-7">
                  {Icon && (
                    <span
                      aria-hidden="true"
                      className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-foreground lg:size-16"
                    >
                      <Icon className="size-6 lg:size-7" strokeWidth={1.75} />
                    </span>
                  )}
                  <div className="pt-1">
                    <h3 className="font-display text-xl font-semibold tracking-tight lg:text-2xl">
                      {point.title}
                    </h3>
                    <p className="type-body mt-2 max-w-xl text-muted-foreground">{point.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>

      <Reveal className="mt-20 lg:mt-32">
        <dl className="grid gap-12 sm:grid-cols-3 sm:gap-8">
          {numbers.map((item, i) => (
            <div
              key={item.label}
              className={cn(
                "flex flex-col",
                i === 1 && "sm:items-center sm:text-center",
                i === 2 && "sm:items-end sm:text-right",
              )}
            >
              <dd className="order-1 font-display text-7xl font-semibold leading-none tracking-tighter lg:text-[7rem]">
                {item.value === null ? (
                  item.display
                ) : (
                  <CountUp value={item.value} suffix="+" pad={2} />
                )}
              </dd>
              <dt className="order-2 mt-4 font-display text-xl font-semibold">{item.label}</dt>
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
