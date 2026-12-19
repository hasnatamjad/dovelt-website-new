import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const GRADIENT_ID = "dovelt-icon-gradient";

/** Rendered once per page; every GradientIcon strokes with this brand gradient. */
export function IconGradientDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        {/* userSpaceOnUse: straight lines have no bounding box to stretch a gradient over. */}
        <linearGradient
          id={GRADIENT_ID}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="24"
          y2="24"
        >
          <stop offset="0" style={{ stopColor: "var(--brand-soft)" }} />
          <stop offset="0.45" style={{ stopColor: "var(--brand-bright)" }} />
          <stop offset="1" style={{ stopColor: "var(--brand-deep)" }} />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** A line icon drawn in the brand gradient, with no coloured container behind it. */
export function GradientIcon({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string | undefined;
}) {
  return (
    <Icon
      aria-hidden="true"
      stroke={`url(#${GRADIENT_ID})`}
      strokeWidth={1.75}
      className={cn("size-9 shrink-0", className)}
    />
  );
}
