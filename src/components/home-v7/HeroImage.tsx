import { placeholders } from "@/assets/placeholders";
import { BookCallButton } from "@/components/home/Cta";
import { Reveal } from "@/components/motion/Reveal";

import { heroImage } from "./content";

/**
 * Second hero for comparison: no mockups, a full-width tech background with a navy overlay.
 * Sits right under the first hero so the owner can pick one.
 */
export function HeroImage() {
  return (
    <section
      id="hero-alt"
      aria-labelledby="hero-alt-title"
      className="relative isolate overflow-hidden bg-[#07131A] text-white"
    >
      {/* Phones get a portrait image (network at the top, grid at the bottom); larger screens the wide one. */}
      <picture>
        <source media="(max-width: 1023px)" srcSet={placeholders.techBackgroundMobile} />
        <img
          src={placeholders.techBackground}
          alt=""
          width={2400}
          height={1350}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 size-full object-cover object-top lg:object-[70%_center]"
        />
      </picture>
      {/* Overlay: on phones a light top-to-bottom wash, on desktop dark on the text side. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#07131A]/60 lg:bg-[radial-gradient(70%_80%_at_50%_50%,rgb(7_19_26/0.88)_0%,rgb(7_19_26/0.55)_100%)]"
      />

      <div className="mx-auto flex min-h-[640px] w-full max-w-[1240px] items-center justify-center px-6 py-24 lg:min-h-[720px] lg:py-32">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-wide text-[#7DF3DF]">{heroImage.eyebrow}</p>
          <h2
            id="hero-alt-title"
            className="mt-5 text-pretty font-display text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
          >
            {heroImage.titleStart}{" "}
            <span className="bg-gradient-to-r from-[#7DF3DF] via-[#2DD4BF] to-[#0E9F90] bg-clip-text text-transparent">
              {heroImage.titleHighlight}
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/80 lg:text-xl">
            {heroImage.subhead}
          </p>

          <div className="mt-9 flex justify-center">
            <BookCallButton />
          </div>
          <p className="mt-4 text-sm text-white/60">{heroImage.reassurance}</p>

          <ul className="mt-12 flex flex-wrap justify-center gap-3">
            {heroImage.services.map((service) => (
              <li
                key={service}
                className="rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85 backdrop-blur-sm"
              >
                {service}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
