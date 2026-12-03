import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ShoppingBag } from "lucide-react";

import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/menu")({
  component: MenuPage,
  head: () => ({
    meta: [
      { title: "Our Menu — The Big Smoke Newari Cuisine" },
      { name: "description", content: "Explore the menu at The Big Smoke Newari Cuisine in Thamel, Kathmandu." },
    ],
  }),
});

function MenuPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-[70vh] bg-background text-foreground">
        <section className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 lg:py-28">
          <p className="text-xs font-semibold tracking-[0.28em] text-brand uppercase">The Big Smoke · Thamel</p>
          <h1 className="mt-5 font-display text-5xl font-bold sm:text-7xl">Our Menu</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Our menu is being prepared. We’ll add the dishes and confirmed prices here as soon as they’re ready.
          </p>
          <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-border bg-card p-8 sm:p-12">
            <ShoppingBag className="mx-auto size-10 text-brand" aria-hidden="true" />
            <h2 className="mt-5 font-display text-2xl font-semibold">The menu is coming soon</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              No dishes or prices have been added yet. Once the restaurant menu is confirmed, you’ll be able to choose items, set quantities and prepare your order.
            </p>
            <div className="mt-7 rounded-2xl bg-muted p-5 text-left">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold">Your basket</span>
                <span className="text-muted-foreground">0 items</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">Your selected items will appear here.</p>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="font-semibold">Total</span>
                <span className="font-semibold">Rs. 0</span>
              </div>
              <button type="button" disabled className="mt-5 w-full cursor-not-allowed rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-paper opacity-50 dark:bg-brand dark:text-ink">
                WhatsApp order — available when menu is added
              </button>
            </div>
          </div>
          <Link to="/" className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-brand-deep">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to home
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
