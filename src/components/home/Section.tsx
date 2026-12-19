import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string | undefined;
  labelledBy?: string;
}) {
  return (
    <section
      {...(id ? { id } : {})}
      {...(labelledBy ? { "aria-labelledby": labelledBy } : {})}
      className={cn("scroll-mt-24 py-24 lg:py-36", className)}
    >
      <div className="mx-auto w-full max-w-[1340px] px-6">{children}</div>
    </section>
  );
}
