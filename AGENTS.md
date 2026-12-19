# Project guidelines

## Project rules

- Homepage sections live in `src/components/home/`, one file per section, with all copy in `content.ts`, except case studies and testimonials, which live in `src/data/`. Why: the owner supplies the copy and it must stay exact and easy to swap.
- `gsap`, `lenis` and `lottie-react` load only through dynamic `import()` inside effects or `React.lazy`. Why: they are browser-only and the page is server-rendered.
- Placeholder visuals live only in `src/assets/placeholders.ts`. Why: one place to replace them with real images.
- Alternate homepage versions get their own route and folder (`/home-v2` → `src/components/home-v2/`) holding only the sections that differ; unchanged sections and unchanged copy are imported from `src/components/home/`. Copy that differs, link targets and sample text inside demo visuals live in that folder's `content.ts`. Why: versions stay comparable and the original is never touched by version work.
- Looping demo widgets take their timing from `useSteps` in `home-v2/playback.tsx` and rest on their last step. Why: a correct server-rendered state and reduced-motion support without per-widget timers.
