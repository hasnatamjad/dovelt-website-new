import { motion, motionValue, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { TextLink } from "@/components/home/Cta";
import { Section } from "./Section";
import { Reveal } from "@/components/motion/Reveal";
import { caseStudies } from "@/data/caseStudies-v5";

import { CaseCard } from "./CaseCard";
import { links, work } from "./content";
import { gradientText } from "@/components/GradientText";

const TOP = 112; // where the first card rests, below the header
const PEEK = 18; // how much of each earlier card stays visible above the next
const GAP = 40; // space between cards before they stack (mb-10)

function StackCard({
  covered,
  style,
  setRef,
  children,
}: {
  /** 0 while this card is on top, 1 once the next card has settled over it. */
  covered: MotionValue<number>;
  style: CSSProperties | undefined;
  setRef: (el: HTMLDivElement | null) => void;
  children: ReactNode;
}) {
  const scale = useTransform(covered, [0, 1], [1, 0.93]);
  // The card stays solid and a veil in the section colour fades it, so nothing shows through it.
  const veil = useTransform(covered, [0, 1], [0, 0.65]);
  return (
    <div ref={setRef} style={style} className="mb-10 last:mb-0">
      <motion.div style={{ scale }} className="relative origin-top">
        {children}
        <motion.div
          aria-hidden="true"
          style={{ opacity: veil }}
          className="pointer-events-none absolute inset-0 rounded-3xl bg-secondary"
        />
      </motion.div>
    </div>
  );
}

/** The case studies, stacking over each other as the visitor scrolls. */
export function WorkStack() {
  const markers = useRef<(HTMLDivElement | null)[]>([]);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const covered = useMemo(() => caseStudies.map(() => motionValue(0)), []);
  // Where each card rests while stuck. Unset until measured, and for reduced motion: a plain list.
  const [tops, setTops] = useState<number[] | null>(null);
  const layout = useRef<{ tops: number[]; heights: number[] }>({ tops: [], heights: [] });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const update = () => {
      const viewport = window.innerHeight;
      covered.forEach((value, i) => {
        const next = markers.current[i + 1];
        const top = layout.current.tops[i];
        const height = layout.current.heights[i];
        const end = layout.current.tops[i + 1];
        if (!next || top === undefined || height === undefined || end === undefined) return;
        // The next card starts covering this one from where it sits once this one is stuck.
        const start = Math.min(viewport, top + height + GAP);
        const position = next.getBoundingClientRect().top;
        const range = start - end;
        value.set(range > 0 ? Math.min(1, Math.max(0, (start - position) / range)) : 0);
      });
    };

    const measure = () => {
      const viewport = window.innerHeight;
      const heights = cards.current.map((card) => card?.offsetHeight ?? 0);
      // A card taller than the screen rests with its bottom edge in view instead of its top.
      const next = heights.map((height, i) => Math.min(TOP + i * PEEK, viewport - height - 24));
      layout.current = { tops: next, heights };
      setTops((current) =>
        current && current.every((value, i) => value === next[i]) ? current : next,
      );
      update();
    };

    measure();
    const observer = new ResizeObserver(measure);
    for (const card of cards.current) if (card) observer.observe(card);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
    };
  }, [covered]);

  return (
    <Section id="work" labelledBy="work-title" className="bg-secondary">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2
          id="work-title"
          className="font-display text-[1.75rem] font-semibold leading-[2.125rem] tracking-[-0.02em] sm:text-[2.25rem] sm:leading-[2.75rem] lg:text-[2.75rem] lg:leading-[3.25rem] max-w-2xl text-pretty"
        >
          {gradientText(work.heading)}
        </h2>
        <p className="type-lead mx-auto mt-5 max-w-xl">{work.intro}</p>
      </Reveal>

      <div role="list" className="mt-14 lg:mt-20">
        {caseStudies.map((study, i) => {
          const value = covered[i];
          const top = tops?.[i];
          if (!value) return null;
          return (
            <div key={study.title} role="listitem" className="contents">
              <div
                aria-hidden="true"
                ref={(el) => {
                  markers.current[i] = el;
                }}
              />
              <StackCard
                covered={value}
                style={top === undefined ? undefined : { position: "sticky", top, zIndex: i + 1 }}
                setRef={(el) => {
                  cards.current[i] = el;
                }}
              >
                <CaseCard study={study} />
              </StackCard>
            </div>
          );
        })}
      </div>

      {/* TODO: point at the case studies page once it exists */}
      <Reveal className="mt-14 text-center lg:mt-20">
        <TextLink href={links.allCaseStudies}>{work.viewAll}</TextLink>
      </Reveal>
    </Section>
  );
}
