import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { receptionist, SAMPLE_CALL_URL } from "./content";

/** The one dark feature section: the AI receptionist, with an example call beside the steps. */
export function Receptionist() {
  return (
    <section
      id="ai-receptionist"
      aria-labelledby="receptionist-title"
      className="scroll-mt-24 px-4 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1340px] rounded-[2rem] bg-primary text-primary-foreground lg:rounded-[2.5rem]">
        <div className="grid gap-14 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-16 lg:py-24">
          <Reveal>
            <p className="type-caption text-primary-foreground/70">{receptionist.eyebrow}</p>
            <h2 id="receptionist-title" className="type-h2 mt-4 text-balance">
              {receptionist.headline}
            </h2>
            <p className="type-lead mt-6 max-w-xl text-primary-foreground/90">
              {receptionist.text}
            </p>

            <ol className="mt-10 grid gap-6 border-t border-primary-foreground/10 pt-8 sm:grid-cols-2">
              {receptionist.flow.map((step, i) => (
                <li key={step.label} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="font-display text-sm font-semibold text-brand-bright"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{step.label}</h3>
                    <p className="type-caption mt-1 font-normal text-primary-foreground/75">
                      {step.caption}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button
                asChild
                variant="brand"
                size="pill"
                className="focus-visible:ring-primary-foreground focus-visible:ring-offset-primary"
              >
                <a href="#contact">
                  {receptionist.primary}
                  <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </Button>
              {/* TODO: add sample audio; hidden until SAMPLE_CALL_URL is set in home/content.ts */}
              {SAMPLE_CALL_URL && (
                <a
                  href={SAMPLE_CALL_URL}
                  className="font-display text-base font-semibold underline decoration-brand-bright decoration-2 underline-offset-[6px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-foreground lg:text-lg"
                >
                  {receptionist.secondary}
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-8">
            <figure className="rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 sm:p-8">
              <figcaption className="type-caption text-primary-foreground/70">
                {receptionist.transcriptLabel}
              </figcaption>
              <ul className="mt-5 grid gap-3">
                {receptionist.transcript.map((line) => (
                  <li
                    key={line.text}
                    className={cn(
                      "type-body max-w-[85%] rounded-2xl px-4 py-2.5",
                      line.who === "ai"
                        ? "justify-self-start bg-primary-foreground/10"
                        : "justify-self-end bg-brand-gradient text-foreground",
                    )}
                  >
                    {line.text}
                  </li>
                ))}
              </ul>
            </figure>

            <div>
              <h3 className="type-caption text-primary-foreground/70">{receptionist.howTitle}</h3>
              <ul className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {receptionist.how.map((item) => (
                  <li key={item.lead} className="type-body">
                    <span className="block font-semibold">{item.lead}</span>
                    <span className="text-primary-foreground/80">{item.text}</span>
                  </li>
                ))}
              </ul>
              <p className="type-caption mt-8 font-normal text-primary-foreground/70">
                {receptionist.usedByLabel}:{" "}
                <span className="font-medium text-primary-foreground">
                  {receptionist.usedBy.join(" · ")}
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
