import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq } from "@/content/site";

import { Eyebrow } from "./primitives";
import { Reveal } from "./Reveal";

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-18 bg-paper text-charcoal"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:py-28">
        <Reveal className="min-w-0">
          <Eyebrow className="text-brand-deep">{faq.eyebrow}</Eyebrow>
          <h2
            id="faq-heading"
            className="mt-7 font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {faq.heading}
          </h2>
        </Reveal>

        <Reveal delay={100} className="min-w-0">
          <Accordion type="single" collapsible className="border-t border-border">
            {faq.items.map((item) => (
              <AccordionItem key={item.question} value={item.question} className="border-border">
                <AccordionTrigger className="gap-6 py-6 font-display text-xl leading-snug font-semibold hover:text-brand-deep hover:no-underline sm:text-2xl [&>svg]:size-5 [&>svg]:text-charcoal">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="max-w-prose pb-7 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
