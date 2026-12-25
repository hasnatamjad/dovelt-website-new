import { placeholders } from "@/assets/placeholders";
import { BookCallButton } from "@/components/home/Cta";
import { gradientText } from "@/components/GradientText";
import { cn } from "@/lib/utils";

import { hero } from "./content";

const mockups = placeholders.projectMockups;
// Each row shows all the mockups; the bottom row starts halfway through so the two rows never line up.
const half = Math.ceil(mockups.length / 2);
const rows = [
  { items: mockups, direction: "right" as const },
  { items: [...mockups.slice(half), ...mockups.slice(0, half)], direction: "left" as const },
];

function MarqueeRow({
  items,
  direction,
}: {
  items: readonly { src: string; alt: string }[];
  direction: "left" | "right";
}) {
  // The set is drawn twice and the track moves by half its width, so the loop has no seam.
  return (
    <div className="group flex overflow-hidden">
      <div
        className={cn(
          "flex w-max shrink-0 group-hover:[animation-play-state:paused] motion-reduce:animate-none",
          direction === "right" ? "animate-marquee-right" : "animate-marquee-left",
        )}
      >
        {[0, 1].map((copy) =>
          items.map((item) => (
            <img
              key={`${copy}-${item.alt}`}
              src={item.src}
              alt={copy === 0 ? item.alt : ""}
              aria-hidden={copy === 1 ? true : undefined}
              width={960}
              height={640}
              loading="lazy"
              decoding="async"
              className="mr-3 aspect-[3/2] w-[15rem] shrink-0 rounded-xl border object-cover sm:mr-4 sm:w-[20rem] lg:mr-5 lg:w-[26rem]"
            />
          )),
        )}
      </div>
    </div>
  );
}

/**
 * Fourth hero for comparison: the first hero's copy, centered, with two rows of project
 * mockups scrolling in opposite directions underneath instead of the animation.
 */
export function HeroMarquee() {
  return (
    <section
      id="hero-marquee"
      aria-labelledby="hero-marquee-title"
      className="overflow-hidden bg-white bg-[radial-gradient(60%_40%_at_50%_0%,#DCF6F0_0%,transparent_70%)] pb-16 pt-24 lg:pb-24 lg:pt-32"
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2
          id="hero-marquee-title"
          className="text-balance font-display text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[3rem] lg:text-[3.5rem]"
        >
          {gradientText(hero.title)}
        </h2>
        <p className="type-lead mx-auto mt-5 max-w-xl">{hero.subhead}</p>
        <div className="mt-8 flex justify-center">
          <BookCallButton />
        </div>
        <p className="type-caption mt-4 font-normal text-muted-foreground">{hero.reassurance}</p>
      </div>

      {/* Soft fade at both edges so the rows slide in and out instead of being cut off. */}
      <div className="mt-12 space-y-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] sm:space-y-4 lg:mt-16 lg:space-y-5">
        {rows.map((row) => (
          <MarqueeRow key={row.direction} items={row.items} direction={row.direction} />
        ))}
      </div>
    </section>
  );
}
