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
      <img
        src={placeholders.techBackground}
        alt=""
        width={2400}
        height={1350}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
      />
      {/* Overlay: dark on the text side, lighter where the network shows through. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07131A] via-[#07131A]/85 to-[#07131A]/30 max-lg:bg-[#07131A]/75"
      />

      <div className="mx-auto flex min-h-[640px] w-full max-w-[1340px] items-center px-6 py-24 lg:min-h-[720px] lg:py-32">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-[#7DF3DF]">{heroImage.eyebrow}</p>
          <h2
            id="hero-alt-title"
            className="mt-5 text-balance font-display text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-6xl"
          >
            {heroImage.titleStart}{" "}
            <span className="bg-gradient-to-r from-[#7DF3DF] via-[#2DD4BF] to-[#0E9F90] bg-clip-text text-transparent">
              {heroImage.titleHighlight}
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 lg:text-xl">
            {heroImage.subhead}
          </p>

          <div className="mt-9">
            <BookCallButton />
          </div>
          <p className="mt-4 text-sm text-white/60">{heroImage.reassurance}</p>

          <ul className="mt-12 flex flex-wrap gap-3">
            {heroImage.services.map((service) => (
              <li
                key={service}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85 backdrop-blur-sm"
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
