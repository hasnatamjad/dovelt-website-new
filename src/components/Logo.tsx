import logoDark from "@/assets/dovelt-logo-dark.svg.asset.json";
import logoLight from "@/assets/dovelt-logo-light.svg.asset.json";
import { cn } from "@/lib/utils";

/**
 * The supplied Dovelt wordmark. `light` is for light backgrounds, `dark` for dark ones.
 * Never recolor, stretch or recreate it in text.
 */
export function Logo({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string | undefined;
}) {
  const asset = variant === "dark" ? logoDark : logoLight;
  return (
    <img
      src={asset.url}
      alt="Dovelt"
      width={1354}
      height={300}
      className={cn("h-6 w-auto min-w-[90px]", className)}
    />
  );
}
