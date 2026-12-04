import { HelpCircle } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { faq } from "@/content/site";

import { ReviewButton } from "./ReviewButton";

/** The questions stay off the page: a button opens them in a pop-up. */
export function Faq() {
  return (
    <section id="faq" aria-label={faq.heading} className="scroll-mt-18 bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-start justify-center gap-4 px-5 py-14 sm:px-8 lg:py-16">
        <Dialog>
          <DialogTrigger asChild>
            <button
              type="button"
              className="inline-flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-full bg-charcoal px-9 text-base font-semibold tracking-wide text-paper transition-colors duration-300 hover:bg-ink dark:bg-brand dark:text-ink dark:hover:bg-paper motion-reduce:transition-none"
            >
              <HelpCircle aria-hidden="true" className="size-5" />
              {faq.buttonLabel}
            </button>
          </DialogTrigger>
          <DialogContent className="max-h-[85dvh] max-w-2xl gap-6 overflow-y-auto border-border bg-background p-6 text-foreground sm:rounded-3xl sm:p-10">
            <DialogHeader className="text-left">
              <DialogDescription className="text-xs font-semibold tracking-[0.28em] text-brand-deep uppercase">
                {faq.eyebrow}
              </DialogDescription>
              <DialogTitle className="pr-8 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                {faq.heading}
              </DialogTitle>
            </DialogHeader>
            <Accordion type="single" collapsible className="border-t border-border">
              {faq.items.map((item) => (
                <AccordionItem key={item.question} value={item.question} className="border-border">
                  <AccordionTrigger className="gap-6 py-5 text-left font-display text-lg leading-snug font-semibold hover:text-brand-deep hover:no-underline sm:text-xl [&>svg]:size-5 [&>svg]:text-foreground">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </DialogContent>
        </Dialog>
        <ReviewButton />
      </div>
    </section>
  );
}
