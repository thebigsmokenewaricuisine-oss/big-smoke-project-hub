import { Minus, Plus } from "lucide-react";

import { photoUrl, type MenuItem } from "@/lib/menu";
import { formatNpr, MAX_QUANTITY } from "@/lib/order";

const stepButton =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-brand hover:text-brand-deep disabled:cursor-not-allowed disabled:opacity-40";

export function DishCard({
  item,
  quantity,
  onAdd,
  onQuantity,
}: {
  item: MenuItem;
  quantity: number;
  onAdd: () => void;
  onQuantity: (quantity: number) => void;
}) {
  return (
    <li className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground">
      {item.imagePath ? (
        <img
          src={photoUrl(item.imagePath)}
          alt={item.name}
          width={800}
          height={600}
          loading="lazy"
          className="aspect-4/3 w-full object-cover"
        />
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
          <h3 className="min-w-0 font-display text-2xl leading-tight font-semibold break-words">
            {item.name}
          </h3>
          <p className="shrink-0 font-semibold">{formatNpr(item.priceNpr)}</p>
        </div>
        {item.description ? (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        ) : null}
        <div className="mt-auto pt-6">
          {!item.isAvailable ? (
            <p className="inline-flex min-h-11 items-center rounded-full bg-muted px-5 text-sm font-semibold text-muted-foreground">
              Currently unavailable
            </p>
          ) : quantity > 0 ? (
            <div
              role="group"
              aria-label={`Quantity of ${item.name}`}
              className="flex items-center gap-4"
            >
              <button
                type="button"
                className={stepButton}
                aria-label={`Remove one ${item.name}`}
                onClick={() => onQuantity(quantity - 1)}
              >
                <Minus aria-hidden="true" className="size-4" />
              </button>
              <span aria-live="polite" className="min-w-6 text-center font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                className={stepButton}
                aria-label={`Add one more ${item.name}`}
                disabled={quantity >= MAX_QUANTITY}
                onClick={() => onQuantity(quantity + 1)}
              >
                <Plus aria-hidden="true" className="size-4" />
              </button>
              <span className="text-sm text-muted-foreground">in your basket</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={onAdd}
              aria-label={`Add ${item.name} to basket`}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-charcoal hover:text-paper dark:hover:bg-paper dark:hover:text-charcoal motion-reduce:transition-none"
            >
              <Plus aria-hidden="true" className="size-4" />
              Add to basket
            </button>
          )}
        </div>
      </div>
    </li>
  );
}
