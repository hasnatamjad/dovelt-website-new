import {
  ClipboardList,
  Hourglass,
  MessagesSquare,
  PhoneMissed,
  Repeat2,
  Table2,
  Unplug,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { GradientIcon } from "@/components/home-v2/GradientIcon";
import { Section } from "@/components/home/Section";
import { Reveal } from "@/components/motion/Reveal";

import { demo, problem } from "./content";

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

/** Rows of work that a person still does by hand. */
function ManualVisual() {
  return (
    <Panel>
      <p className="flex items-center gap-2 text-muted-foreground">
        <Hourglass className="size-3.5" />
        {d.manual.title}
      </p>
      <ul className="mt-2 divide-y">
        {d.manual.rows.map((row) => (
          <li key={row.label} className="flex items-center gap-3 py-3">
            <Repeat2 className="size-4 shrink-0" />
            <span className="font-medium">{row.label}</span>
            <span className="ml-auto text-right text-muted-foreground">{row.where}</span>
          </li>
        ))}
      </ul>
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

// One icon above each point's title, in the same order as the visuals.
const icons: LucideIcon[] = [Repeat2, PhoneMissed, Unplug];

const visuals: ReactNode[] = [<ManualVisual />, <MissedVisual />, <ToolsVisual />];

export function Problem() {
  return (
    <Section labelledBy="problem-title" className="py-24 lg:py-32">
      <Reveal className="max-w-3xl">
        <h2
          id="problem-title"
          className="font-display text-[2.125rem] font-semibold leading-10 tracking-[-0.025em] lg:text-5xl lg:leading-[3.25rem] text-balance"
        >
          {problem.heading}
        </h2>
        <p className="type-lead mt-5">{problem.intro}</p>
      </Reveal>

      <ol className="mt-10 grid gap-14 lg:mt-12 lg:grid-cols-3 lg:gap-12">
        {problem.points.map((point, i) => {
          return (
            <li key={point.lead}>
              <Reveal delay={i * 0.08}>
                {visuals[i]}
                {/* Same short title and same two-line text in every column, so the rows line up. */}
                {/* Icon on the left; heading and text share the column on the right. */}
                <div className="mt-8 flex items-start gap-3">
                  <GradientIcon icon={icons[i] ?? Repeat2} className="mt-0.5 size-6 shrink-0" />
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight xl:text-2xl">
                      {point.lead}
                    </h3>
                    <p className="mt-2 text-base leading-6">{point.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
