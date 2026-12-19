import {
  ClipboardList,
  Gauge,
  Globe,
  Loader,
  MessagesSquare,
  PhoneMissed,
  Table2,
  Unplug,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { problem } from "@/components/home/content";
import { TextLink } from "@/components/home/Cta";
import { Section } from "@/components/home/Section";
import { Reveal } from "@/components/motion/Reveal";

import { copy, demo } from "./content";
import { GradientIcon } from "./GradientIcon";

const d = demo.problem;

function Panel({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-52 flex-col justify-center rounded-2xl border bg-card px-6 text-sm"
    >
      {children}
    </div>
  );
}

function SlowVisual() {
  return (
    <Panel>
      <p className="flex items-center gap-2 rounded-full border px-3.5 py-2 text-muted-foreground">
        <Globe className="size-3.5" />
        {d.slow.url}
      </p>
      <div className="mt-4 h-1 overflow-hidden rounded-full bg-muted">
        <div className="h-full w-1/3 rounded-full bg-foreground" />
      </div>
      <p className="mt-5 flex items-center gap-3 font-display text-xl font-semibold">
        <Loader className="size-5" />
        {d.slow.title}
      </p>
      <p className="mt-1 text-muted-foreground">{d.slow.note}</p>
    </Panel>
  );
}

function MissedVisual() {
  return (
    <Panel>
      <ul className="divide-y">
        {d.missed.map((row, i) => (
          <li key={i} className="flex items-center gap-3 py-3">
            <PhoneMissed className="size-4 shrink-0" />
            <span className="font-medium">{row.label}</span>
            <span className="ml-auto text-muted-foreground">{row.time}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

const toolIcons: LucideIcon[] = [Table2, MessagesSquare, ClipboardList];

function ToolsVisual() {
  return (
    <Panel>
      <ul className="divide-y">
        {d.tools.map((row, i) => {
          const Icon = toolIcons[i] ?? Table2;
          return (
            <li key={row.label} className="flex items-center gap-3 py-3">
              <Icon className="size-4 shrink-0" />
              <span className="font-medium">{row.label}</span>
              <span className="ml-auto text-muted-foreground">{row.where}</span>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

const visuals: { icon: LucideIcon; visual: ReactNode }[] = [
  { icon: Gauge, visual: <SlowVisual /> },
  { icon: PhoneMissed, visual: <MissedVisual /> },
  { icon: Unplug, visual: <ToolsVisual /> },
];

export function Problem() {
  return (
    <Section labelledBy="problem-title" className="py-24 lg:py-32">
      <Reveal className="max-w-3xl">
        <h2 id="problem-title" className="type-h2 text-balance">
          {problem.heading}
        </h2>
        <p className="type-lead mt-5">{problem.intro}</p>
      </Reveal>

      <ol className="mt-10 grid gap-14 md:grid-cols-3 md:gap-8 lg:mt-12 lg:gap-12">
        {copy.problemPoints.map((point, i) => {
          const item = visuals[i];
          return (
            <li key={point.lead}>
              <Reveal delay={i * 0.08}>
                {item?.visual}
                <div className="mt-9 flex items-start gap-4">
                  {item && <GradientIcon icon={item.icon} className="mt-0.5 size-8" />}
                  <div>
                    <h3 className="type-h3">{point.lead}</h3>
                    <p className="type-body mt-2">{point.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Reveal className="mt-12 border-t pt-10">
        <TextLink href="#services">{problem.closing}</TextLink>
      </Reveal>
    </Section>
  );
}
