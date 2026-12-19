import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section aria-label="Testimonials" className="mt-20 border-t pt-16 lg:mt-28 lg:pt-24">
      <ul className={cn("grid gap-14", testimonials.length > 1 && "lg:grid-cols-2 lg:gap-20")}>
        {testimonials.map((item, i) => (
          <li key={`${item.name}-${i}`}>
            <figure className="max-w-3xl">
              <blockquote className="font-display text-2xl font-semibold leading-9 tracking-tight lg:text-4xl lg:leading-[3rem]">
                “{item.quote}”
              </blockquote>
              <figcaption className="type-body mt-8">
                <span className="font-semibold">{item.name}</span>
                <span className="block text-muted-foreground">
                  {item.role}, {item.company}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
