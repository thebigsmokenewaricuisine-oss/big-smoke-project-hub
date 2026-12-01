import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Small uppercase label with a rule. Inherits the text colour of its section. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-semibold tracking-[0.28em] uppercase",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-10 bg-current" />
      {children}
    </p>
  );
}

const ctaVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold tracking-wide transition-colors duration-300 motion-reduce:transition-none",
  {
    variants: {
      tone: {
        /* On brand (orange-red) fields */
        charcoal: "bg-charcoal text-paper hover:bg-ink",
        /* On charcoal fields */
        paper: "bg-paper text-charcoal hover:bg-brand hover:text-ink",
        /* Quiet text link on brand fields */
        ghost:
          "px-0 text-ink underline decoration-ink/40 decoration-1 underline-offset-8 hover:decoration-ink",
      },
    },
    defaultVariants: { tone: "charcoal" },
  },
);

export function CtaLink({
  className,
  tone,
  ...props
}: ComponentProps<"a"> & VariantProps<typeof ctaVariants>) {
  return <a className={cn(ctaVariants({ tone }), className)} {...props} />;
}
