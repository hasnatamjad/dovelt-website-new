import { Reveal } from "@/components/motion/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { faqs } from "./content";
import { Section } from "./Section";

const half = Math.ceil(faqs.length / 2);
const columns = [faqs.slice(0, half), faqs.slice(half)];

export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-title" className="border-y bg-card py-20 lg:py-28">
      <Reveal>
        <h2 id="faq-title" className="type-h2">
          Questions
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 grid lg:mt-14 lg:grid-cols-2 lg:gap-x-20">
        {columns.map((column, i) => (
          <Accordion
            key={i}
            type="single"
            collapsible
            className={i === 0 ? "border-t" : "lg:border-t"}
          >
            {column.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="gap-6 py-6 text-left font-display text-lg font-semibold hover:no-underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring lg:text-xl [&>svg]:size-5 [&>svg]:text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="type-body max-w-xl pb-7">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ))}
      </Reveal>
    </Section>
  );
}
