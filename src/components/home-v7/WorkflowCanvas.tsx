import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";

import { useSteps } from "@/components/home-v2/playback";
import { cn } from "@/lib/utils";

/**
 * The animated workflow canvas shared by the workflow sections. Each section supplies its own
 * nodes, lines and timing. The canvas is drawn on a 1200 x 500 grid, and the nodes and the
 * lines use the same coordinates so they always meet.
 */
const W = 1200;
const H = 500;

export type WorkflowIcon = { lucide: LucideIcon } | { path: string; hex: string };

export type WorkflowNode = {
  /** The step this node lights up on. */
  at: number;
  x: number;
  y: number;
  icon: WorkflowIcon;
  label: string;
  note?: string;
  /** Delay in ms, so a row of nodes lights up one after another. */
  delay?: number;
  /** The agent node: wider, with its label inside, so the tool lines can hang from it. */
  wide?: boolean;
  /** Put the label above the node instead of below, for nodes that feed in from the top. */
  above?: boolean;
};

export type WorkflowEdge = {
  d: string;
  at: number;
  dashed?: boolean;
  delay?: number;
  /** Show a travelling light along this line. Solid lines do by default, dashed ones do not. */
  pulse?: boolean;
  /** A small tag on the line, such as the name of a branch. */
  label?: { text: string; x: number; y: number };
};

/** Where a line starts and ends, so a small dot can sit on each port. */
function ends(d: string): [number, number][] {
  const start = /^M\s*([\d.]+)\s+([\d.]+)/.exec(d);
  const end = /([\d.]+)\s+([\d.]+)\s*$/.exec(d);
  const points: [number, number][] = [];
  if (start) points.push([Number(start[1]), Number(start[2])]);
  if (end) points.push([Number(end[1]), Number(end[2])]);
  return points;
}

const pos = (x: number, y: number): CSSProperties => ({
  left: `${(x / W) * 100}%`,
  top: `${(y / H) * 100}%`,
});

function Node({ node, step }: { node: WorkflowNode; step: number }) {
  const { at, x, y, icon, label, note, delay = 0, wide = false, above = false } = node;
  const active = step === at;
  const lit = step >= at;
  const color = "path" in icon && lit ? `#${icon.hex}` : undefined;

  return (
    <div
      style={{ ...pos(x, y), transitionDelay: `${delay}ms` }}
      className="absolute -translate-x-1/2 -translate-y-1/2"
    >
      <div
        style={color ? ({ color } as CSSProperties) : undefined}
        className={cn(
          "flex items-center justify-center rounded-[1.1cqw] border transition-[background-color,box-shadow,transform,color,border-color] duration-500",
          wide ? "h-[7.3cqw] w-[19.2cqw] justify-start gap-[1.4cqw] px-[1.8cqw]" : "size-[4.67cqw]",
          lit
            ? "bg-white text-foreground"
            : "border-transparent bg-ink-foreground/10 text-ink-foreground/40",
          active && "scale-110 border-brand-bright ring-4 ring-brand-bright/25",
          lit && !active && "border-transparent",
        )}
      >
        {"lucide" in icon ? (
          <icon.lucide className="size-[2.1cqw] shrink-0" strokeWidth={1.6} />
        ) : (
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="currentColor"
            className="size-[2.1cqw] shrink-0"
          >
            <path d={icon.path} />
          </svg>
        )}
        {wide && (
          <p className="text-left text-[max(12px,1.2cqw)] font-medium leading-[1.25]">
            {label}
            {note && <span className="block font-normal opacity-60">{note}</span>}
          </p>
        )}
      </div>
      {!wide && label && (
        <p
          className={cn(
            "absolute left-1/2 w-[11cqw] -translate-x-1/2 text-center text-[max(11px,1.05cqw)] font-medium leading-[1.25] text-ink-foreground",
            above ? "bottom-full mb-[0.8cqw]" : "top-full mt-[0.8cqw]",
          )}
        >
          {label}
          {note && <span className="block font-normal text-ink-foreground/60">{note}</span>}
        </p>
      )}
    </div>
  );
}

export function WorkflowCanvas({
  nodes,
  edges,
  stepMs,
  alt,
}: {
  nodes: readonly WorkflowNode[];
  edges: readonly WorkflowEdge[];
  /** How long each step stays, in ms. The last one is the finished state it rests on. */
  stepMs: readonly number[];
  alt: string;
}) {
  const { ref, step, active } = useSteps(stepMs);

  return (
    <div className="overflow-x-auto rounded-3xl bg-ink py-6 lg:py-10">
      <div
        ref={ref}
        role="img"
        aria-label={alt}
        className="@container relative mx-auto aspect-[1200/500] w-full min-w-[960px]"
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          aria-hidden="true"
          className="absolute inset-0 size-full"
          fill="none"
        >
          {edges.map((edge) => {
            const lit = step >= edge.at;
            return (
              <g key={edge.d}>
                <path
                  d={edge.d}
                  pathLength={1}
                  strokeWidth={2}
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray={edge.dashed ? "0.02 0.015" : undefined}
                  style={{ transitionDelay: `${lit ? (edge.delay ?? 0) : 0}ms` }}
                  className={cn(
                    "transition-[stroke] duration-500",
                    lit ? "stroke-brand-bright" : "stroke-ink-foreground/20",
                  )}
                />
                {ends(edge.d).map(([cx, cy]) => (
                  <circle
                    key={`${cx}-${cy}`}
                    cx={cx}
                    cy={cy}
                    r={4}
                    className={cn(
                      "transition-[fill] duration-500",
                      lit ? "fill-brand-bright" : "fill-ink-foreground/40",
                    )}
                  />
                ))}
                {/* A small light travels along the line that has just switched on. */}
                {active && step === edge.at && (edge.pulse ?? !edge.dashed) && (
                  <circle key={`${edge.d}-${step}`} r={5} className="fill-brand-bright">
                    <animateMotion dur="0.9s" path={edge.d} fill="freeze" />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {edges.map(
          (edge) =>
            edge.label && (
              <span
                key={`label-${edge.d}`}
                style={pos(edge.label.x, edge.label.y)}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-[0.9cqw] py-[0.25cqw] text-[max(10px,0.95cqw)] font-medium transition-colors duration-500",
                  step >= edge.at
                    ? "bg-brand-bright/20 text-brand-bright"
                    : "bg-ink-foreground/10 text-ink-foreground/50",
                )}
              >
                {edge.label.text}
              </span>
            ),
        )}

        {nodes.map((node) => (
          <Node key={`${node.x}-${node.y}`} node={node} step={step} />
        ))}
      </div>
    </div>
  );
}
