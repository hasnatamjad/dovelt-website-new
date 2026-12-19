import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { bookHref, CTA_PRIMARY, CTA_SECONDARY, linkTarget } from "./content";

/** The one primary action of the site. Same wording and same button everywhere. */
export function BookCallButton({ className }: { className?: string | undefined }) {
  return (
    <Button asChild variant="brand" size="pill" className={className}>
      <a href={bookHref} {...linkTarget(bookHref)}>
        {CTA_PRIMARY}
        <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
      </a>
    </Button>
  );
}

/** Plain text link with a brand underline, used for every secondary next step. */
export function TextLink({
  href,
  children,
  arrow = true,
  className,
}: {
  href: string;
  children: ReactNode;
  arrow?: boolean;
  className?: string | undefined;
}) {
  return (
    <a
      href={href}
      {...linkTarget(href)}
      className={cn(
        "group/link inline-flex items-center gap-2 rounded-sm font-display text-base font-semibold focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-transparent lg:text-lg",
        className,
      )}
    >
      <span className="underline decoration-brand decoration-2 underline-offset-[6px] transition-colors duration-200 group-hover/link:decoration-current">
        {children}
      </span>
      {arrow && (
        <span
          aria-hidden="true"
          className="transition-transform duration-200 group-hover/link:translate-x-1"
        >
          →
        </span>
      )}
    </a>
  );
}

/** Primary button with the secondary "send a message" link beside it. */
export function CtaRow({ className }: { className?: string | undefined }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-8 gap-y-5", className)}>
      <BookCallButton />
      <TextLink href="#contact" arrow={false}>
        {CTA_SECONDARY}
      </TextLink>
    </div>
  );
}
