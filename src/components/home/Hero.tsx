import { placeholders } from "@/assets/placeholders";

import { hero } from "./content";
import { BookCallButton, TextLink } from "./Cta";

// CSS entrance so the first screen appears without waiting for scripts.
const enter =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:fill-mode-both";

// TODO: replace with real project screenshots
function HeroVisual() {
  return (
    <div role="img" aria-label={hero.visualAlt} className="relative mx-auto w-full max-w-2xl pb-14">
      <img
        src={placeholders.heroWebsite}
        alt=""
        width={720}
        height={480}
        fetchPriority="high"
        decoding="async"
        className="w-[86%] rounded-2xl border bg-card"
      />
      <img
        src={placeholders.heroPhone}
        alt=""
        width={260}
        height={420}
        decoding="async"
        className="absolute bottom-0 right-0 w-[30%] rounded-[13%/8%] shadow-soft"
      />
    </div>
  );
}

export function Hero() {
  return (
    <section id="hero" className="pb-20 pt-36 lg:pb-28 lg:pt-48" aria-labelledby="hero-title">
      <div className="mx-auto grid w-full max-w-[1340px] items-center gap-16 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div>
          <h1 id="hero-title" className={`type-h1 max-w-xl text-balance ${enter}`}>
            {hero.title}
          </h1>
          <p className={`type-lead mt-6 max-w-xl motion-safe:delay-150 ${enter}`}>{hero.subhead}</p>
          <div
            className={`mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 motion-safe:delay-300 ${enter}`}
          >
            <BookCallButton />
            <TextLink href="#services" arrow={false}>
              {hero.secondary}
            </TextLink>
          </div>
          <p className={`type-caption mt-8 text-muted-foreground motion-safe:delay-300 ${enter}`}>
            {hero.trust.join(" · ")}
          </p>
        </div>

        <div className={`motion-safe:delay-200 ${enter}`}>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
