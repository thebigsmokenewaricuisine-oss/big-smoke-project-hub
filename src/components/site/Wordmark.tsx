import { Link } from "@tanstack/react-router";

import { brand } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * The restaurant's name mark. With `logo` it shows the official primary logo beside the
 * descriptor. Its lettering is black, so in dark mode it sits on a white plate; without it, the name set in type.
 * Pass href="/" to link to the homepage; any other href is a plain in-page anchor.
 */
export function Wordmark({
  className,
  href = "#top",
  logo = false,
}: {
  className?: string;
  href?: string;
  logo?: boolean;
}) {
  const classes = cn(
    logo ? "inline-flex items-center gap-4" : "inline-flex flex-col leading-none",
    className,
  );
  const content = logo ? (
    <>
      <span className="shrink-0 rounded-lg bg-paper dark:px-2.5 dark:py-1">
        <img
          src={brand.logo.src}
          alt={brand.fullName}
          width={brand.logo.width}
          height={brand.logo.height}
          className="h-12 w-auto"
        />
      </span>
      <span
        aria-hidden="true"
        className="hidden border-l border-border pl-4 text-[0.6875rem] leading-relaxed font-semibold tracking-[0.26em] uppercase sm:block"
      >
        {brand.headerDescriptor}
      </span>
    </>
  ) : (
    <>
      <span className="font-display text-2xl font-bold tracking-tight">{brand.name}</span>
      <span className="mt-1.5 text-[0.6875rem] font-semibold tracking-[0.26em] uppercase">
        {brand.descriptor}
      </span>
    </>
  );

  if (href === "/") {
    return (
      <Link to="/" aria-label={`${brand.fullName}, home`} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} aria-label={`${brand.fullName}, back to top`} className={classes}>
      {content}
    </a>
  );
}
