import { BookCallButton } from "@/components/home/Cta";
import { Section } from "./Section";
import { Reveal } from "@/components/motion/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { faq, faqs } from "./content";
import { gradientText } from "@/components/GradientText";

/** One column of questions beside a sticky heading, so the next step stays on screen. */
export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-title" className="bg-white">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2
            id="faq-title"
            className="font-display text-[1.75rem] font-semibold leading-[2.125rem] tracking-[-0.02em] sm:text-[2.25rem] sm:leading-[2.75rem] lg:text-[2.75rem] lg:leading-[3.25rem] max-w-md text-pretty"
          >
            {gradientText(faq.heading)}
          </h2>
          <div className="mt-10 max-w-sm rounded-3xl border bg-card p-6 lg:p-8">
            <h3 className="type-h3">{faq.sidebarTitle}</h3>
            <p className="type-body mt-2">{faq.sidebarText}</p>
            <BookCallButton className="mt-6" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="border-t">
            {faqs.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger className="gap-6 py-6 text-left font-display text-lg font-semibold hover:no-underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring lg:text-xl [&>svg]:size-5 [&>svg]:text-foreground">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="type-body max-w-xl pb-7">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </Section>
  );
}
