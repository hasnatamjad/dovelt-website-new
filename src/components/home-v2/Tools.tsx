import type { CSSProperties } from "react";

import { tools, toolsLabel } from "@/components/home/content";
import { cn } from "@/lib/utils";

function ToolList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      {...(hidden ? { "aria-hidden": true } : {})}
      className={cn("flex shrink-0 items-center", hidden && "motion-reduce:hidden")}
    >
      {tools.map((tool) => (
        <li
          key={tool.name}
          style={{ "--logo": tool.hex ? `#${tool.hex}` : "currentColor" } as CSSProperties}
          // Widths are a share of the strip, so 2 to 3 show on phones, 4 on tablets and 5 on desktop.
          className="group/tool flex w-[40cqw] shrink-0 items-center justify-center gap-3 whitespace-nowrap font-display text-base font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground sm:w-[25cqw] lg:w-[20cqw] lg:text-lg"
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
      ))}
    </ul>
  );
}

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
