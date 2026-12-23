import { motion } from "framer-motion";
import { Bell, Check, Inbox, Loader2, MousePointer2, Phone, Zap } from "lucide-react";

import { useSteps } from "@/components/home-v2/playback";
import { CountUp } from "@/components/motion/CountUp";
import { cn } from "@/lib/utils";

import { demo } from "./content";

// TODO: replace the sample content in these widgets with real project details.
const frame =
  "w-full max-w-[34rem] overflow-hidden rounded-xl border border-foreground/15 bg-card text-[0.9375rem] leading-6";
const spring = { type: "spring", stiffness: 260, damping: 30 } as const;
const barRow = "flex items-center justify-between border-b px-6 py-4";

function LiveDot({ label }: { label: string }) {
  return (
    <p className="flex items-center gap-2 text-xs font-medium">
      <span className="size-1.5 rounded-full bg-brand-deep" />
      {label}
    </p>
  );
}

/* ---------- 1. AI agents: one call, three agents handing over ---------- */

const AGENTS_MS = [1500, 1600, 1600, 1600, 3600] as const;
const BARS = [0.5, 0.9, 0.6, 1, 0.7, 0.45, 0.85, 0.6, 0.95, 0.5, 0.75, 0.4];

function AgentsWidget() {
  const d = demo.agents;
  const { ref, step, active } = useSteps(AGENTS_MS);
  const talking = active && step >= 1 && step <= 3;
  const finished = step >= 4;

  return (
    <div ref={ref} className={frame}>
      <div className="flex items-center gap-4 border-b px-6 py-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
          <Phone className="size-4" />
        </span>
        <p className="min-w-0">
          <span className="block font-semibold">{d.call[step] ?? d.call[0]}</span>
          <span className="text-muted-foreground">{d.caller}</span>
        </p>
        <span className="ml-auto flex h-7 items-center gap-[3px]">
          {BARS.map((height, i) => (
            <span
              key={i}
              style={{ height: `${height * 100}%`, animationDelay: `${i * -110}ms` }}
              className={cn(
                "w-[3px] rounded-full bg-foreground transition-opacity duration-300",
                talking ? "animate-wave opacity-100" : "opacity-25",
              )}
            />
          ))}
        </span>
      </div>

      <ol className="relative px-6 py-2">
        <span aria-hidden="true" className="absolute bottom-9 left-[35px] top-9 w-px bg-border" />
        {d.agents.map((agent, i) => {
          const working = step === i + 1;
          const done = step > i + 1;
          return (
            <li key={agent.name} className="relative flex items-center gap-4 py-4">
              <span className="grid size-6 shrink-0 place-items-center rounded-full border bg-background">
                {done ? (
                  <Check className="size-3.5 stroke-[2.5] text-brand-deep" />
                ) : working ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : null}
              </span>
              <span
                className={cn(
                  "font-medium transition-opacity duration-300",
                  !working && !done && "opacity-50",
                )}
              >
                {agent.name}
              </span>
              <span className="ml-auto text-right text-muted-foreground">
                {done ? agent.done : working ? agent.working : d.waiting}
              </span>
            </li>
          );
        })}
      </ol>

      <p
        className={cn(
          "border-t px-6 py-4 font-semibold transition-opacity duration-500",
          finished ? "opacity-100" : "opacity-0",
        )}
      >
        {d.result}
      </p>
    </div>
  );
}

/* ---------- 2. AI workflows: an enquiry moving through a pipeline ---------- */

const WORKFLOW_MS = [1400, 1500, 1500, 1500, 3600] as const;

function WorkflowWidget() {
  const d = demo.workflow;
  const { ref, step } = useSteps(WORKFLOW_MS);
  const finished = step >= 4;

  return (
    <div ref={ref} className={frame}>
      <div className={barRow}>
        <p className="font-display text-base font-semibold">{d.title}</p>
        <LiveDot label={d.live} />
      </div>

      <div className="px-6 py-5">
        <div
          className={cn(
            "flex items-center gap-3 rounded-lg border px-4 py-3 transition-colors duration-500",
            step >= 1 ? "border-brand-deep/40 bg-background" : "bg-card",
          )}
        >
          <Zap className="size-5 text-brand-deep" />
          <p className="min-w-0">
            <span className="block font-semibold">{d.trigger}</span>
            <span className="text-muted-foreground">{d.triggerNote}</span>
          </p>
        </div>

        <ol className="relative mt-2">
          <span aria-hidden="true" className="absolute bottom-6 left-[11px] top-0 w-px bg-border" />
          {d.nodes.map((node, i) => {
            const working = step === i + 1;
            const done = step > i + 1;
            return (
              <li key={node.name} className="relative flex items-center gap-4 pl-0 pt-4">
                <span className="grid size-6 shrink-0 place-items-center rounded-full border bg-background">
                  {done ? (
                    <Check className="size-3.5 stroke-[2.5] text-brand-deep" />
                  ) : working ? (
                    <Loader2 className="size-3.5 animate-spin" />
                  ) : null}
                </span>
                <span
                  className={cn(
                    "font-medium transition-opacity duration-300",
                    !working && !done && "opacity-50",
                  )}
                >
                  {node.name}
                </span>
                <span className="ml-auto text-right text-muted-foreground">
                  {done ? node.done : working ? node.working : d.waiting}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <p
        className={cn(
          "border-t px-6 py-4 font-semibold transition-opacity duration-500",
          finished ? "opacity-100" : "opacity-0",
        )}
      >
        {d.result}
      </p>
    </div>
  );
}

/* ---------- 3. SaaS apps: accounts arriving in a product you own ---------- */

const SAAS_MS = [1500, 1300, 3600] as const;

function SaasWidget() {
  const d = demo.saas;
  const { ref, step } = useSteps(SAAS_MS);

  return (
    <div ref={ref} className={frame}>
      <div className={barRow}>
        <p className="font-display text-base font-semibold">{d.title}</p>
        <LiveDot label={d.live} />
      </div>

      <div className="grid grid-cols-2 gap-3 px-6 pb-2 pt-5">
        <div className="rounded-lg bg-background px-4 py-3">
          <p className="text-xs text-muted-foreground">{d.metricLabel}</p>
          <p className="mt-1 font-display text-2xl font-semibold tracking-tight">
            <CountUp value={d.metric} />
          </p>
        </div>
        <div className="rounded-lg bg-background px-4 py-3">
          <p className="text-xs text-muted-foreground">{d.plansLabel}</p>
          <p className="mt-1 font-display text-2xl font-semibold tracking-tight">{d.plans}</p>
        </div>
      </div>

      <div className="px-6 pb-5 pt-3">
        <p className="text-xs font-medium text-muted-foreground">{d.recentLabel}</p>
        <ul className="mt-2 grid gap-2">
          {d.recent.map((account, i) => (
            <li
              key={account.name}
              className={cn(
                "flex items-center gap-3 rounded-lg border bg-card px-3 py-2.5 transition-[opacity,transform] duration-500 ease-out",
                step > i ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
              )}
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-xs font-semibold text-foreground">
                {account.name.slice(0, 1)}
              </span>
              <span className="font-medium">{account.name}</span>
              <span className="ml-auto text-xs text-muted-foreground">{account.plan}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="border-t px-6 py-4 font-semibold">{d.footer}</p>
    </div>
  );
}

/* ---------- 4. Custom software: an order moving across a live board ---------- */

const SOFTWARE_MS = [1700, 1700, 3200] as const;

function SoftwareWidget() {
  const d = demo.software;
  const { ref, step } = useSteps(SOFTWARE_MS);

  return (
    <div ref={ref} className={frame}>
      <div className={barRow}>
        <p className="font-display text-base font-semibold">{d.title}</p>
        <LiveDot label={d.live} />
      </div>
      <div className="grid grid-cols-3 gap-2 p-4">
        {d.columns.map((title, column) => {
          const here = step === column;
          const cards = d.cards[column] ?? [];
          return (
            <div key={title} className="min-h-48 rounded-lg bg-background p-2">
              <p className="px-1 pb-2 pt-1 text-xs font-semibold">
                {title} ({cards.length + (here ? 1 : 0)})
              </p>
              <div className="grid gap-2">
                {here && (
                  <motion.div
                    layoutId="home-v5-moving-order"
                    transition={spring}
                    className="rounded-md bg-primary px-2.5 py-2 text-xs text-primary-foreground"
                  >
                    <span className="block font-semibold">{d.moving.id}</span>
                    {d.moving.note}
                  </motion.div>
                )}
                {cards.map((card) => (
                  <motion.div
                    layout
                    transition={spring}
                    key={card.id}
                    className="rounded-md border bg-card px-2.5 py-2 text-xs"
                  >
                    <span className="block font-semibold">{card.id}</span>
                    <span className="text-muted-foreground">{card.note}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- 5. Mobile apps: a field team ticking off the day's jobs ---------- */

const MOBILE_MS = [1300, 1100, 1100, 1100, 3600] as const;

function MobileWidget() {
  const d = demo.mobile;
  const { ref, step } = useSteps(MOBILE_MS);
  const finished = step >= 4;

  return (
    <div ref={ref} className={cn(frame, "flex justify-center px-6 pt-8")}>
      <div className="relative w-64 rounded-t-[2.25rem] border-[6px] border-b-0 border-primary bg-background px-4 pb-6 pt-6">
        <div
          className={cn(
            "absolute inset-x-3 top-3 z-10 flex items-center gap-3 rounded-2xl bg-primary px-3.5 py-3 text-primary-foreground transition-[opacity,transform] duration-500 ease-out",
            finished ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0",
          )}
        >
          <Bell className="size-4 shrink-0" />
          <p className="text-xs leading-4">
            <span className="block font-semibold">{d.doneTitle}</span>
            <span className="text-primary-foreground/70">{d.doneNote}</span>
          </p>
        </div>

        <p className="text-xs text-muted-foreground">{d.greeting}</p>
        <p className="mt-1 flex items-baseline justify-between font-display text-lg font-semibold">
          {d.title}
          <span className="text-xs font-medium text-muted-foreground">
            {Math.min(step, d.jobs.length)}/{d.jobs.length}
          </span>
        </p>
        <ul className="mt-4 grid gap-2">
          {d.jobs.map((job, i) => {
            const done = step > i;
            return (
              <li
                key={job.name}
                className="flex items-center gap-3 rounded-lg border bg-card px-3 py-2.5"
              >
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    done && "border-transparent bg-brand-deep text-white",
                  )}
                >
                  <Check
                    className={cn(
                      "size-3 stroke-[3] transition-transform duration-300",
                      done ? "scale-100" : "scale-0",
                    )}
                  />
                </span>
                <span className="min-w-0 text-xs leading-4">
                  <span
                    className={cn(
                      "block text-sm font-semibold transition-opacity duration-300",
                      done && "opacity-50",
                    )}
                  >
                    {job.name}
                  </span>
                  <span className="text-muted-foreground">{job.note}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* ---------- 6. Websites: a visitor clicks, an enquiry arrives ---------- */

const WEB_MS = [1400, 900, 450, 3400] as const;

function WebWidget() {
  const d = demo.web;
  const { ref, step } = useSteps(WEB_MS);
  const over = step >= 1;
  const pressed = step === 2;
  const sent = step >= 3;

  return (
    <div ref={ref} className={frame}>
      <div className="flex items-center gap-1.5 border-b bg-background px-4 py-3">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-2 rounded-full bg-foreground/15" />
        ))}
        <span className="ml-3 text-xs text-muted-foreground">{d.url}</span>
      </div>
      <div className="px-6 pb-8 pt-6">
        <p className="text-xs font-medium text-muted-foreground">{d.eyebrow}</p>
        <p className="mt-2 font-display text-2xl font-semibold leading-8 tracking-tight">
          {d.headline}
        </p>
        <p className="mt-2">{d.text}</p>
        <div className="relative mt-5 inline-block">
          <span
            className={cn(
              "inline-flex h-10 items-center rounded-full bg-primary px-5 font-medium text-primary-foreground transition-transform duration-150",
              pressed && "scale-95",
            )}
          >
            {d.button}
          </span>
          <MousePointer2
            className={cn(
              "absolute -bottom-4 right-3 size-5 fill-foreground text-card transition-transform duration-700 ease-out",
              over ? "translate-x-0 translate-y-0" : "translate-x-28 translate-y-8",
            )}
          />
        </div>
      </div>
      <div
        className={cn(
          "flex items-center gap-3 border-t px-6 py-4 transition-[opacity,transform] duration-500",
          sent ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
        )}
      >
        <Inbox className="size-6 text-brand-deep" />
        <p>
          <span className="block font-semibold">{d.enquiryTitle}</span>
          <span className="text-muted-foreground">{d.enquiryNote}</span>
        </p>
      </div>
    </div>
  );
}

/** One widget per service, in the order the services are listed in content.ts. */
export const serviceWidgets = [
  AgentsWidget,
  WorkflowWidget,
  WebWidget,
  SaasWidget,
  SoftwareWidget,
  MobileWidget,
];
