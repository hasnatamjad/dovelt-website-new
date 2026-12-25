import { placeholders } from "@/assets/placeholders";
import { BookCallButton } from "@/components/home/Cta";
import { Reveal } from "@/components/motion/Reveal";

import { heroImage } from "./content";

/**
 * Third hero for comparison: the same copy as the second hero over a muted, looping
 * background video. Visitors who ask for less motion see the still poster instead.
 */
export function HeroVideo() {
  return (
    <section
      id="hero-video"
      aria-labelledby="hero-video-title"
      className="relative isolate overflow-hidden bg-[#07131A] text-white"
    >
      <img
        src={placeholders.heroVideoPoster}
        alt=""
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-30 size-full object-cover"
      />
      <video
        className="absolute inset-0 -z-20 size-full object-cover motion-reduce:hidden"
        src={placeholders.heroVideo}
        poster={placeholders.heroVideoPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      {/* Overlay: darker on the text side so the heading stays readable over the moving video. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#07131A]/60 lg:bg-[radial-gradient(70%_80%_at_50%_50%,rgb(7_19_26/0.8)_0%,rgb(7_19_26/0.35)_100%)]"
      />

      <div className="mx-auto flex min-h-[640px] w-full max-w-[1240px] items-center justify-center px-6 py-24 lg:min-h-[720px] lg:py-32">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-wide text-[#7DF3DF]">{heroImage.eyebrow}</p>
          <h2
            id="hero-video-title"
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
        </Reveal>
      </div>
    </section>
  );
}
