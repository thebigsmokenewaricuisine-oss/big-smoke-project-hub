import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useState } from "react";

import { Basket } from "@/components/menu/Basket";
import { DishCard } from "@/components/menu/DishCard";
import { outlineButton } from "@/components/site/buttons";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { groupByCategory } from "@/lib/menu";
import { menuQueryOptions } from "@/lib/menu-queries";
import {
  addToBasket,
  basketCount,
  basketTotal,
  formatNpr,
  setQuantity,
  type BasketLine,
} from "@/lib/order";

const title = "Our Menu — The Big Smoke Newari Cuisine";
const description =
  "Explore the menu at The Big Smoke Newari Cuisine in Thamel, Kathmandu, and send your order on WhatsApp.";

export const Route = createFileRoute("/menu")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(menuQueryOptions);
  },
  component: MenuPage,
  errorComponent: MenuError,
  notFoundComponent: () => <MenuShell>{null}</MenuShell>,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function MenuShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="min-h-[70vh] bg-background text-foreground">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <header className="text-center">
            <p className="text-xs font-semibold tracking-[0.28em] text-brand-deep uppercase">
              The Big Smoke · Thamel
            </p>
            <h1 className="mt-5 font-display text-5xl font-bold sm:text-7xl">Our Menu</h1>
          </header>
          {children}
          <div className="mt-14 text-center">
            <Link
              to="/"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground hover:text-brand-deep"
            >
              <ArrowLeft className="size-4" aria-hidden="true" /> Back to home
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

function MenuError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <MenuShell>
      <div role="alert" className="mx-auto mt-12 max-w-xl rounded-3xl border border-border bg-card p-8 text-center">
        <h2 className="font-display text-2xl font-semibold">We couldn’t load the menu</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Please check your connection and try again.
        </p>
        <button
          type="button"
          className={`${outlineButton} mt-6`}
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Try again
        </button>
      </div>
    </MenuShell>
  );
}

function MenuPage() {
  const { data } = useSuspenseQuery(menuQueryOptions);
  const [basket, setBasket] = useState<BasketLine[]>([]);

  if (data.items.length === 0) {
    return (
      <MenuShell>
        <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-border bg-card p-8 text-center sm:p-12">
          <UtensilsCrossed className="mx-auto size-10 text-brand" aria-hidden="true" />
          <h2 className="mt-5 font-display text-2xl font-semibold">The menu is coming soon</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Our menu is being prepared. We’ll add the dishes and confirmed prices here as soon as
            they’re ready, and you’ll be able to build your order and send it to us on WhatsApp.
          </p>
        </div>
      </MenuShell>
    );
  }

  // Dishes removed or changed since they were added are shown at the price the visitor saw.
  const quantityOf = (id: string) => basket.find((line) => line.id === id)?.quantity ?? 0;
  const count = basketCount(basket);

  return (
    <MenuShell>
      <p className="mx-auto mt-6 max-w-xl text-center text-lg leading-relaxed text-muted-foreground">
        Choose your dishes, set the quantities and send your order to us on WhatsApp.
      </p>
      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start">
        <div className="min-w-0 space-y-14">
          {groupByCategory(data.items).map((group) => (
            <section key={group.category} aria-label={group.category || "Dishes"}>
              {group.category ? (
                <h2 className="border-b border-border pb-4 font-display text-3xl font-bold">
                  {group.category}
                </h2>
              ) : null}
              <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                {group.items.map((item) => (
                  <DishCard
                    key={item.id}
                    item={item}
                    quantity={quantityOf(item.id)}
                    onAdd={() =>
                      setBasket((lines) =>
                        addToBasket(lines, {
                          id: item.id,
                          name: item.name,
                          priceNpr: item.priceNpr,
                        }),
                      )
                    }
                    onQuantity={(quantity) =>
                      setBasket((lines) => setQuantity(lines, item.id, quantity))
                    }
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="lg:sticky lg:top-24">
          <Basket
            lines={basket}
            orderWhatsApp={data.orderWhatsApp}
            onQuantity={(id, quantity) => setBasket((lines) => setQuantity(lines, id, quantity))}
          />
        </div>
      </div>

      {count > 0 ? (
        <a
          href="#basket"
          className="fixed inset-x-4 bottom-4 z-40 flex min-h-14 items-center justify-between gap-4 rounded-full bg-charcoal px-6 text-sm font-semibold text-paper shadow-deep lg:hidden"
        >
          <span className="inline-flex items-center gap-2">
            <ShoppingBag aria-hidden="true" className="size-5" />
            View basket · {count} {count === 1 ? "item" : "items"}
          </span>
          <span className="tabular-nums">{formatNpr(basketTotal(basket))}</span>
        </a>
      ) : null}
    </MenuShell>
  );
}
