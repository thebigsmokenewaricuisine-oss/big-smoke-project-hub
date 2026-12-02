import { Link } from "@tanstack/react-router";

import { brand } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Typographic placeholder for the official logo. Replace the inner markup with the
 * official logo image once the brand files are in the project.
 * Pass href="/" to link to the homepage; any other href is a plain in-page anchor.
 */
export function Wordmark({ className, href = "#top" }: { className?: string; href?: string }) {
  const classes = cn("inline-flex flex-col leading-none", className);
  const content = (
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
