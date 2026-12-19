import { KeyRound, Target, Terminal, Zap, type LucideIcon } from "lucide-react";

import { placeholders } from "@/assets/placeholders";
import { about, numbers } from "@/components/home/content";
import { Section } from "@/components/home/Section";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

import { copy, demo } from "./content";
import { GradientIcon } from "./GradientIcon";

const icons: LucideIcon[] = [Terminal, Target, Zap, KeyRound];

export function About() {
  return (
    <Section id="about" labelledBy="about-title" className="lg:py-40">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="about-title" className="type-h2 max-w-md text-balance">
            {about.heading}
          </h2>
          <p className="type-lead mt-6 max-w-xl">{copy.aboutIntro}</p>
          {/* TODO: replace with a real photo of the team or office */}
          <img
            src={placeholders.workspacePhoto}
            alt={demo.aboutPhotoAlt}
            width={1472}
            height={1104}
            loading="lazy"
            decoding="async"
            className="mt-10 aspect-[4/3] w-full rounded-3xl object-cover"
          />
          <p className="type-body mt-8 max-w-xl border-l-2 border-brand pl-5 font-medium">
            {about.support}
          </p>
        </Reveal>

        <ul className="border-t">
          {about.points.map((point, i) => {
            const icon = icons[i];
            return (
              <li key={point.title} className="border-b py-8 lg:py-10">
                <Reveal className="flex items-start gap-5">
                  {icon && <GradientIcon icon={icon} className="mt-0.5 size-8" />}
                  <div>
                    <h3 className="type-h3">{point.title}</h3>
                    <p className="type-body mt-3 max-w-xl">{point.text}</p>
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
              <dt className="order-2 mt-4 font-display text-xl font-semibold">{item.label}</dt>
              <dd className="order-1 font-display text-7xl font-semibold leading-none tracking-tighter lg:text-9xl">
                {item.value === null ? (
                  copy.alwaysOn
                ) : (
                  <CountUp value={item.value} suffix="+" pad={2} />
                )}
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
