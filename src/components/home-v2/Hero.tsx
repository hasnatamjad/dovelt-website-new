import { placeholders } from "@/assets/placeholders";
import { hero } from "@/components/home/content";
import { BookCallButton, TextLink } from "@/components/home/Cta";
import { cn } from "@/lib/utils";

import { copy, demo } from "./content";
import { useSteps } from "./playback";

// CSS entrance so the first screen appears without waiting for scripts.
const enter =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:fill-mode-both";

// TODO: replace with real project screenshots
// Built in HTML and sized in em, so the whole sample site scales with its frame.
function WebsiteMockup() {
  const site = demo.site;
  return (
    <div className="@container w-[86%]">
      <div className="overflow-hidden rounded-2xl border bg-card text-[length:1.75cqw] leading-[1.4]">
        <div className="flex items-center gap-[0.6em] border-b bg-background px-[1.6em] py-[1.1em]">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-[0.9em] rounded-full bg-foreground/15" />
          ))}
          <span className="ml-[1.4em] flex-1 rounded-full border bg-card px-[1.4em] py-[0.35em] text-[0.95em] text-muted-foreground">
            {site.url}
          </span>
        </div>

        <div className="px-[3.2em] pb-[3.4em] pt-[2em]">
          <div className="flex items-center justify-between gap-[2em]">
            <span className="flex items-center gap-[0.55em] font-display text-[1.35em] font-semibold">
              <span className="size-[0.8em] rounded-full bg-brand-gradient" />
              {site.brand}
            </span>
            <span className="flex gap-[2.2em]">
              {site.links.map((link) => (
                <span key={link}>{link}</span>
              ))}
            </span>
            <span className="rounded-full bg-primary px-[1.5em] py-[0.65em] font-medium text-primary-foreground">
              {site.book}
            </span>
          </div>

          <div className="mt-[3em] grid grid-cols-[1.08fr_1fr] items-start gap-[3.4em]">
            <div>
              <p className="font-display text-[2.9em] font-semibold leading-[1.1] tracking-tight">
                {site.headline}
              </p>
              <p className="mt-[1em] text-[1.15em]">{site.text}</p>
              <span className="mt-[1.7em] inline-block rounded-full bg-brand-gradient px-[1.6em] py-[0.8em] font-medium">
                {site.primary}
              </span>
              <p className="mt-[1.3em] text-[0.95em] text-muted-foreground">{site.note}</p>
            </div>

            <div className="relative">
              <img
                src={placeholders.propertyPhoto}
                alt=""
                width={1024}
                height={1024}
                fetchPriority="high"
                decoding="async"
                className="aspect-[5/4.7] w-full rounded-[1.6em] object-cover"
              />
              <div className="absolute -left-[2.2em] bottom-[1.6em] rounded-[1.1em] border bg-card px-[1.3em] py-[0.9em]">
                <p className="text-[0.85em] text-muted-foreground">{site.slotLabel}</p>
                <p className="font-display text-[1.15em] font-semibold">{site.slot}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// How many messages are on screen at each step, and whether the assistant is typing.
const CHAT = [
  { shown: 1, typing: false, ms: 1500 },
  { shown: 2, typing: false, ms: 900 },
  { shown: 2, typing: true, ms: 1300 },
  { shown: 3, typing: false, ms: 1700 },
  { shown: 4, typing: false, ms: 900 },
  { shown: 4, typing: true, ms: 1300 },
  { shown: 5, typing: false, ms: 5000 },
] as const;
const CHAT_MS = CHAT.map((step) => step.ms);

const bubbleIn =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300";

function PhoneChat() {
  const phone = demo.phone;
  const { ref, step } = useSteps(CHAT_MS);
  const state = CHAT[step] ?? { shown: phone.messages.length, typing: false };

  return (
    <div ref={ref} className="@container absolute bottom-0 right-0 w-[30%]">
      <div className="flex aspect-[9/17] flex-col overflow-hidden rounded-[13%/7%] border-[0.7em] border-primary bg-card text-[length:4.6cqw] leading-[1.35] shadow-soft">
        <div className="flex items-center gap-[0.8em] border-b px-[1.1em] pb-[0.9em] pt-[1.3em]">
          <span className="size-[2.4em] shrink-0 rounded-full bg-brand-gradient" />
          <span className="min-w-0">
            <span className="block truncate font-display text-[1.1em] font-semibold">
              {phone.name}
            </span>
            <span className="block text-[0.85em] text-muted-foreground">{phone.role}</span>
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-end gap-[0.6em] overflow-hidden px-[0.9em] py-[0.9em]">
          {phone.messages.slice(0, state.shown).map((message) => {
            const ai = message.from === "ai";
            return (
              <p
                key={message.text}
                className={cn(
                  "max-w-[86%] rounded-[1.2em] px-[0.9em] py-[0.6em]",
                  bubbleIn,
                  ai ? "self-start bg-secondary" : "self-end bg-primary text-primary-foreground",
                )}
              >
                {message.text}
              </p>
            );
          })}
          {state.typing && (
            <p
              className={cn(
                "flex items-center gap-[0.35em] self-start rounded-[1.2em] bg-secondary px-[0.9em] py-[0.85em]",
                bubbleIn,
              )}
            >
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  style={{ animationDelay: `${dot * 180}ms` }}
                  className="size-[0.5em] rounded-full bg-foreground/60 motion-safe:animate-pulse"
                />
              ))}
            </p>
          )}
        </div>

        <div className="mx-[0.9em] mb-[1em] rounded-full border bg-background px-[1.1em] py-[0.6em] text-[0.9em] text-muted-foreground">
          {phone.input}
        </div>
      </div>
    </div>
  );
}

function HeroVisual() {
  return (
    <div role="img" aria-label={demo.heroAlt} className="relative mx-auto w-full max-w-2xl pb-14">
      <WebsiteMockup />
      <PhoneChat />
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
          <p className={`type-lead mt-6 max-w-xl motion-safe:delay-150 ${enter}`}>
            {copy.heroSubhead}
          </p>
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
