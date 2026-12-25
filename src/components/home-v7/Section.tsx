import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Home v6 section: one spacing rhythm for every section (64px phones, 80px tablets, 112px desktop). */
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
      className={cn("scroll-mt-24 py-16 sm:py-20 lg:py-28", className)}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6">{children}</div>
    </section>
  );
}
