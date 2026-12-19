import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { receptionist, SAMPLE_CALL_URL } from "./content";

const LAST = receptionist.flow.length - 1;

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
      <div className="mx-auto max-w-[1340px] rounded-[2rem] bg-primary text-primary-foreground lg:rounded-[2.5rem]">
        <div className="px-6 py-20 lg:px-16 lg:py-28">
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:gap-20">
            <h2 id="receptionist-title" className="type-h2 text-balance">
              Never miss a{" "}
              <span className="bg-brand-gradient bg-clip-text text-transparent">lead</span> again.
            </h2>
            <p className="type-lead max-w-xl text-primary-foreground/90">{receptionist.text}</p>
          </Reveal>

          <ol
            ref={flowRef}
            style={{ "--p": 1 } as CSSProperties}
            className="relative mt-16 grid gap-9 lg:mt-24 lg:grid-cols-6 lg:gap-8"
          >
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-[5px] top-2 w-px bg-primary-foreground/15 lg:inset-x-0 lg:bottom-auto lg:top-[5px] lg:h-px lg:w-auto"
            >
              <span className="absolute inset-0 origin-top scale-y-(--p) bg-brand-gradient lg:origin-left lg:scale-x-(--p) lg:scale-y-100" />
            </span>

            {receptionist.flow.map((step, i) => {
              const lit = i <= active;
              return (
                <li key={step.label} className="relative pl-10 lg:pl-0 lg:pt-10">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-0 top-1.5 size-[11px] rounded-full border transition-colors duration-500 lg:top-0",
                      lit
                        ? "border-brand-bright bg-brand-bright"
                        : "border-primary-foreground/30 bg-primary",
                    )}
                  />
                  <div
                    className={cn(
                      "transition-opacity duration-500",
                      lit ? "opacity-100" : "opacity-45",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="font-display text-sm font-semibold text-primary-foreground/60"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold">{step.label}</h3>
                    <p className="type-caption mt-2 font-normal text-primary-foreground/75">
                      {step.caption}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          <Reveal className="mt-16 grid gap-14 border-t border-primary-foreground/10 pt-14 lg:mt-24 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:pt-16">
            <div>
              <h3 className="type-h3">{receptionist.howTitle}</h3>
              <ul className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2">
                {receptionist.how.map((item) => (
                  <li key={item.lead} className="type-body">
                    <span className="block font-semibold">{item.lead}</span>
                    <span className="text-primary-foreground/80">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-10">
              <p className="type-body">
                <span className="type-caption block text-primary-foreground/60">
                  {receptionist.usedByLabel}
                </span>
                <span className="mt-2 block font-medium">{receptionist.usedBy.join(" · ")}</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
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
                {/* TODO: add sample audio; hidden until SAMPLE_CALL_URL is set in content.ts */}
                {SAMPLE_CALL_URL && (
                  <a
                    href={SAMPLE_CALL_URL}
                    className="font-display text-base font-semibold underline decoration-brand-bright decoration-2 underline-offset-[6px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-foreground lg:text-lg"
                  >
                    {receptionist.secondary}
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
