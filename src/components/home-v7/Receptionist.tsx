import {
  ArrowRight,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import {
  AgentAnswers,
  Books,
  CallIn,
  CrmUpdated,
  FollowUp,
  Qualifies,
  type DoveltIcon,
} from "@/components/icons/DoveltIcons";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { receptionist } from "./content";
import { gradientText } from "@/components/GradientText";

const icons: DoveltIcon[] = [CallIn, AgentAnswers, Qualifies, Books, CrmUpdated, FollowUp];
const LAST = receptionist.flow.length - 1;

/** The one dark section on the page, as the brand allows. */
export function Receptionist() {
  const flowRef = useRef<HTMLOListElement>(null);
  // Everything is lit by default; with motion allowed, scrolling lights the steps one by one.
  const [active, setActive] = useState(LAST);

  useEffect(() => {
    const el = flowRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      setActive(0);
      const ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { "--p": 0 },
          {
            "--p": 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
              end: "bottom 62%",
              scrub: 0.5,
              onUpdate: (self) => setActive(Math.round(self.progress * LAST)),
            },
          },
        );
      }, el);
      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section
      id="ai-receptionist"
      aria-labelledby="receptionist-title"
      className="scroll-mt-24 px-4 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] rounded-2xl bg-primary text-primary-foreground lg:rounded-3xl">
        <div className="px-6 py-20 lg:px-16 lg:py-28">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="type-caption text-primary-foreground/60">{receptionist.eyebrow}</p>
            <h2
              id="receptionist-title"
              className="font-display text-[1.75rem] font-semibold leading-[2.125rem] tracking-[-0.02em] sm:text-[2.25rem] sm:leading-[2.75rem] lg:text-[2.75rem] lg:leading-[3.25rem] mt-4 text-pretty"
            >
              {gradientText(receptionist.heading, "dark")}
            </h2>
            <p className="type-lead mt-5 text-primary-foreground/80">{receptionist.text}</p>
          </Reveal>

          <ol
            ref={flowRef}
            style={{ "--p": 1 } as CSSProperties}
            className="relative mt-14 grid gap-7 lg:mt-24 lg:grid-cols-6 lg:gap-0"
          >
            <span
              aria-hidden="true"
              className="absolute bottom-7 left-7 top-7 w-px bg-primary-foreground/15 lg:inset-x-[8.333%] lg:bottom-auto lg:h-px lg:w-auto"
            >
              <span className="absolute inset-0 origin-top scale-y-(--p) bg-brand-gradient lg:origin-left lg:scale-x-(--p) lg:scale-y-100" />
            </span>

            {receptionist.flow.map((step, i) => {
              const lit = i <= active;
              const Icon = icons[i];
              return (
                <li
                  key={step.label}
                  className="relative flex items-center gap-5 lg:flex-col lg:text-center"
                >
                  <span className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full border border-primary-foreground/15 bg-primary">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-0 bg-brand-gradient transition-opacity duration-500",
                        lit ? "opacity-100" : "opacity-0",
                      )}
                    />
                    {Icon && (
                      <Icon
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className={cn(
                          "relative size-6 transition-colors duration-500",
                          lit ? "text-foreground [--icon-dot:currentColor]" : "text-primary-foreground/50",
                        )}
                      />
                    )}
                  </span>
                  <span
                    className={cn(
                      "font-display text-base font-semibold transition-opacity duration-500",
                      lit ? "opacity-100" : "opacity-50",
                    )}
                  >
                    {step.label}
                  </span>
                </li>
              );
            })}
          </ol>

          <Reveal className="mt-14 flex flex-col items-center gap-8 border-t border-primary-foreground/10 pt-10 text-center lg:mt-24 lg:flex-row lg:justify-between lg:text-left">
            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="type-caption mr-1 text-primary-foreground/60">
                {receptionist.usedByLabel}
              </span>
              {receptionist.usedBy.map((item) => (
                <span
                  key={item}
                  className="type-caption rounded-md border border-primary-foreground/20 px-4 py-2"
                >
                  {item}
                </span>
              ))}
            </div>
            <Button
              asChild
              variant="brand"
              size="pill"
              className="focus-visible:ring-primary-foreground focus-visible:ring-offset-primary lg:self-auto"
            >
              <a href="#contact">
                {receptionist.primary}
                <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
