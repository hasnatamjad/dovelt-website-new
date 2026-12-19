import type { CSSProperties } from "react";

import goHighLevelLogo from "@/assets/go-high-level-logo.png";
import { tools, toolsLabel } from "@/components/home/content";
import { cn } from "@/lib/utils";

const itemClass =
  "group/tool flex w-[40cqw] shrink-0 items-center justify-center gap-3 whitespace-nowrap font-display text-base font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground sm:w-[25cqw] lg:w-[20cqw] lg:text-lg";

function ToolList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      {...(hidden ? { "aria-hidden": true } : {})}
      className={cn("flex shrink-0 items-center", hidden && "motion-reduce:hidden")}
    >
      {tools.map((tool) =>
        tool.name === "GoHighLevel" ? (
          // The official logo is a picture with the name in it, so it replaces the icon and the text.
          // It is grey like the other logos and shows its colours on hover.
          <li key={tool.name} className={itemClass}>
            <img
              src={goHighLevelLogo}
              alt="GoHighLevel"
              width={1853}
              height={420}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-6 w-auto opacity-60 grayscale transition-[filter,opacity] duration-200 group-hover/tool:opacity-100 group-hover/tool:grayscale-0 lg:h-7"
            />
          </li>
        ) : (
          <li
            key={tool.name}
            style={{ "--logo": tool.hex ? `#${tool.hex}` : "currentColor" } as CSSProperties}
            className={itemClass}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="currentColor"
              {...(tool.evenOdd ? { fillRule: "evenodd" as const } : {})}
              className="size-6 shrink-0 transition-colors duration-200 group-hover/tool:text-(--logo) lg:size-7"
            >
              <path d={tool.path} />
            </svg>
            {tool.name}
          </li>
        ),
      )}
    </ul>
  );
}

/** The tools marquee, as in home-v2, with the official GoHighLevel logo in place of the stand-in icon. */
export function Tools() {
  return (
    <section aria-label={toolsLabel} className="border-y bg-card py-10">
      <div className="mx-auto max-w-[1340px] px-6">
        {/* A slow marquee on every screen size. It rests under the pointer and for reduced motion. */}
        <div className="group/marquee @container overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
          <div className="flex w-max motion-safe:animate-marquee group-hover/marquee:[animation-play-state:paused]">
            <ToolList />
            <ToolList hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
