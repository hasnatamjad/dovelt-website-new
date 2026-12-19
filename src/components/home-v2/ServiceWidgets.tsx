import { motion } from "framer-motion";
import { Bell, Check, Inbox, Loader2, MousePointer2, Phone } from "lucide-react";

import { cn } from "@/lib/utils";

import { demo } from "./content";
import { GradientIcon } from "./GradientIcon";
import { useSteps } from "./playback";

// TODO: replace the sample content in these widgets with real project details.
const frame =
  "w-full max-w-[34rem] overflow-hidden rounded-3xl border bg-background text-[0.9375rem] leading-6";
const spring = { type: "spring", stiffness: 260, damping: 30 } as const;

/* ---------- Web Development: a visitor clicks, an enquiry arrives ---------- */

const WEB_MS = [1400, 900, 450, 3400] as const;

function WebWidget() {
  const d = demo.web;
  const { ref, step } = useSteps(WEB_MS);
  const over = step >= 1;
  const pressed = step === 2;
  const sent = step >= 3;

  return (
    <div ref={ref} className={frame}>
      <div className="flex items-center gap-1.5 border-b bg-card px-4 py-3">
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
              "inline-flex h-10 items-center rounded-full bg-brand-gradient px-5 font-medium transition-transform duration-150",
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
        <GradientIcon icon={Inbox} className="size-6" />
        <p>
          <span className="block font-semibold">{d.enquiryTitle}</span>
          <span className="text-muted-foreground">{d.enquiryNote}</span>
        </p>
      </div>
    </div>
  );
}

/* ---------- AI Automation: one call, three agents handing over ---------- */

const AUTOMATION_MS = [1500, 1600, 1600, 1600, 3600] as const;
const BARS = [0.5, 0.9, 0.6, 1, 0.7, 0.45, 0.85, 0.6, 0.95, 0.5, 0.75, 0.4];

function AutomationWidget() {
  const d = demo.automation;
  const { ref, step, active } = useSteps(AUTOMATION_MS);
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
                  <GradientIcon icon={Check} className="size-3.5 stroke-[2.5]" />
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

/* ---------- Custom Software: an order moving across a live board ---------- */

const SOFTWARE_MS = [1700, 1700, 3200] as const;

function SoftwareWidget() {
  const d = demo.software;
  const { ref, step } = useSteps(SOFTWARE_MS);

  return (
    <div ref={ref} className={frame}>
      <div className="flex items-center justify-between border-b px-6 py-4">
        <p className="font-display text-base font-semibold">{d.title}</p>
        <p className="flex items-center gap-2 text-xs font-medium">
          <span className="size-2 rounded-full bg-brand-gradient" />
          {d.live}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2 p-4">
        {d.columns.map((title, column) => {
          const here = step === column;
          const cards = d.cards[column] ?? [];
          return (
            <div key={title} className="min-h-48 rounded-xl bg-card p-2">
              <p className="px-1 pb-2 pt-1 text-xs font-semibold">
                {title} ({cards.length + (here ? 1 : 0)})
              </p>
              <div className="grid gap-2">
                {here && (
                  <motion.div
                    layoutId="home-v2-moving-order"
                    transition={spring}
                    className="rounded-lg bg-primary px-2.5 py-2 text-xs text-primary-foreground"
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
                    className="rounded-lg border bg-background px-2.5 py-2 text-xs"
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

/* ---------- Mobile Apps: a field team ticking off the day's jobs ---------- */

const MOBILE_MS = [1300, 1100, 1100, 1100, 3600] as const;

function MobileWidget() {
  const d = demo.mobile;
  const { ref, step } = useSteps(MOBILE_MS);
  const finished = step >= 4;

  return (
    <div ref={ref} className={cn(frame, "flex justify-center px-6 pt-8")}>
      <div className="relative w-64 rounded-t-[2.25rem] border-[7px] border-b-0 border-primary bg-card px-4 pb-6 pt-6">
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
                className="flex items-center gap-3 rounded-xl border bg-background px-3 py-2.5"
              >
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    done && "border-transparent bg-brand-gradient",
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

/** One widget per service, in the order the services are listed. */
export const serviceWidgets = [WebWidget, AutomationWidget, SoftwareWidget, MobileWidget];
