import { useScroll } from "framer-motion";
import { Build, Design, Discover, Launch, type DoveltIcon } from "@/components/icons/DoveltIcons";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { TextLink } from "@/components/home/Cta";
import { Section } from "./Section";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

import { bookHref, process } from "./content";
import { gradientText } from "@/components/GradientText";

const icons: DoveltIcon[] = [Discover, Design, Build, Launch];
const STEPS = process.steps.length;

export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  // How many steps are filled. All of them by default; with motion allowed, scrolling fills them one by one.
  const [filled, setFilled] = useState(STEPS);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });

  useEffect(() => {
    const el = listRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const apply = (progress: number) => {
      el.style.setProperty("--p", String(progress));
      // A step fills as the line reaches it.
      setFilled(Math.max(0, Math.ceil(progress * STEPS - 0.04)));
    };
    apply(scrollYProgress.get());
    return scrollYProgress.on("change", apply);
  }, [scrollYProgress]);

  return (
    <Section id="process" labelledBy="process-title" className="bg-white">
      <Reveal>
        <h2
          id="process-title"
          className="font-display text-[1.75rem] font-semibold leading-[2.125rem] tracking-[-0.02em] sm:text-[2.25rem] sm:leading-[2.75rem] lg:text-[2.75rem] lg:leading-[3.25rem] max-w-xl text-pretty"
        >
          {gradientText(process.heading)}
        </h2>
      </Reveal>

      <ol
        ref={listRef}
        style={{ "--p": 1 } as CSSProperties}
        className="relative mt-16 grid gap-12 lg:mt-24 lg:grid-cols-4 lg:gap-10"
      >
        {/* Progress line: runs down the steps on phones, across them on wide screens. */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-7 top-0 w-px bg-border lg:inset-x-0 lg:bottom-auto lg:top-7 lg:h-px lg:w-auto"
        >
          <span className="absolute inset-0 origin-top scale-y-(--p) bg-brand-gradient lg:origin-left lg:scale-x-(--p) lg:scale-y-100" />
        </span>

        {process.steps.map((step, i) => {
          const Icon = icons[i];
          const lit = i < filled;
          return (
            <li key={step.title} className="relative pl-20 lg:pl-0 lg:pt-24">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 grid size-14 place-items-center overflow-hidden rounded-full bg-muted"
              >
                <span
                  className={cn(
                    "absolute inset-0 rounded-full bg-brand-gradient transition-transform duration-500 ease-out",
                    lit ? "scale-100" : "scale-0",
                  )}
                />
                {Icon && (
                  <Icon
                    strokeWidth={1.75}
                    className={cn(
                      "relative size-6 transition-colors duration-500",
                      lit ? "text-foreground [--icon-dot:currentColor]" : "text-muted-foreground",
                    )}
                  />
                )}
              </span>
              <Reveal delay={i * 0.1}>
                <p aria-hidden="true" className="type-caption text-muted-foreground">
                  Step {i + 1}
                </p>
                <h3 className="type-h3 mt-1">{step.title}</h3>
                <p className="type-body mt-3">{step.text}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Reveal className="mt-16 flex flex-col gap-6 lg:mt-24 lg:flex-row lg:items-center lg:justify-between">
        <p className="type-lead max-w-2xl font-medium">{process.closing}</p>
        <TextLink href={bookHref} className="self-start lg:self-auto">
          {process.cta}
        </TextLink>
      </Reveal>
    </Section>
  );
}
