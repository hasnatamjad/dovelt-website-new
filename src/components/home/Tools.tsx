import { Pause, Play } from "lucide-react";
import { useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

import { tools, toolsLabel } from "./content";

function ToolList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      {...(hidden ? { "aria-hidden": true } : {})}
      className={cn(
        "flex shrink-0 items-center gap-10 pr-10 xl:w-full xl:justify-between xl:gap-4 xl:pr-0",
        hidden && "motion-reduce:hidden xl:hidden",
      )}
    >
      {tools.map((tool) => (
        <li
          key={tool.name}
          style={{ "--logo": tool.hex ? `#${tool.hex}` : "currentColor" } as CSSProperties}
          className="group/tool flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-[0.9375rem] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="currentColor"
            {...(tool.evenOdd ? { fillRule: "evenodd" as const } : {})}
            className="size-[22px] shrink-0 transition-colors duration-200 group-hover/tool:text-(--logo)"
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
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label={toolsLabel} className="border-y bg-card py-9">
      <div className="mx-auto max-w-[1340px] px-6">
        <div className="flex items-center justify-between gap-4 xl:justify-center">
          <p className="type-caption text-muted-foreground">{toolsLabel}</p>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Play the tools list" : "Pause the tools list"}
            className="grid size-8 cursor-pointer place-items-center rounded-full border text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring motion-reduce:hidden xl:hidden"
          >
            {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          </button>
        </div>

        {/* One row: a slow marquee on small screens, a still row on wide ones. */}
        <div className="mt-6 overflow-hidden motion-reduce:overflow-x-auto xl:overflow-visible">
          <div
            className={cn(
              "flex w-max motion-safe:animate-marquee xl:w-full xl:animate-none!",
              paused && "[animation-play-state:paused]",
            )}
          >
            <ToolList />
            <ToolList hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
