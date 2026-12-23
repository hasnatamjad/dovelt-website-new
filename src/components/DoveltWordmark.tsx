import wordmarkInk from "@/assets/dovelt-wordmark-ink.svg";
import wordmarkWhite from "@/assets/dovelt-wordmark-white.svg";
import { cn } from "@/lib/utils";

/**
 * The final "dovelt." wordmark (Montserrat SemiBold, teal gradient dot), served from this repo
 * so it loads on Vercel. `ink` is for light backgrounds, `white` for dark ones.
 * Never recolor, stretch or retype it.
 */
export function DoveltWordmark({
  tone = "ink",
  className,
}: {
  tone?: "ink" | "white";
  className?: string | undefined;
}) {
  return (
    <img
      src={tone === "white" ? wordmarkWhite : wordmarkInk}
      alt="Dovelt"
      width={1354}
      height={300}
      className={cn("h-6 w-auto", className)}
    />
  );
}
