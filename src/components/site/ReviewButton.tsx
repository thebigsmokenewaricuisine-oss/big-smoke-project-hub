import { Star } from "lucide-react";
import { useState } from "react";

import { googleReview } from "@/content/site";
import { reviewLink } from "@/lib/review";

const classes =
  "inline-flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-full bg-brand px-9 text-base font-semibold tracking-wide text-ink transition-colors duration-300 hover:bg-charcoal hover:text-paper dark:bg-paper dark:text-charcoal dark:hover:bg-brand dark:hover:text-ink motion-reduce:transition-none";

/**
 * Opens the Google review page once `googleReview.url` is set in the site content.
 * Until then it stays visible but goes nowhere, and tells the visitor the page is on its way.
 */
export function ReviewButton() {
  const [noticeShown, setNoticeShown] = useState(false);
  const href = reviewLink(googleReview.url);

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        <Star aria-hidden="true" className="size-5" />
        {googleReview.label}
      </a>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <button type="button" className={classes} onClick={() => setNoticeShown(true)}>
        <Star aria-hidden="true" className="size-5" />
        {googleReview.label}
      </button>
      <p role="status" className="text-sm font-medium text-muted-foreground">
        {noticeShown ? googleReview.pendingNotice : ""}
      </p>
    </div>
  );
}
