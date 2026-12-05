import { MessageCircle, Minus, Plus, Trash2 } from "lucide-react";

import { primaryButton } from "@/components/site/buttons";
import {
  basketCount,
  basketTotal,
  formatNpr,
  lineSubtotal,
  MAX_QUANTITY,
  whatsappOrderUrl,
  orderRecipient,
  type BasketLine,
} from "@/lib/order";

const iconButton =
  "inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-brand hover:text-brand-deep disabled:cursor-not-allowed disabled:opacity-40";

export function Basket({
  lines,
  orderWhatsApp,
  onQuantity,
}: {
  lines: BasketLine[];
  orderWhatsApp: string;
  onQuantity: (id: string, quantity: number) => void;
}) {
  const count = basketCount(lines);
  const configured = orderRecipient(orderWhatsApp) !== null;
  const sendUrl = whatsappOrderUrl(orderWhatsApp, lines);

  return (
    <section
      id="basket"
      aria-labelledby="basket-heading"
      className="scroll-mt-24 rounded-3xl border border-border bg-card p-6 text-left text-card-foreground sm:p-8"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="basket-heading" className="font-display text-2xl font-semibold">
          Your basket
        </h2>
        <p className="text-sm text-muted-foreground">
          {count} {count === 1 ? "item" : "items"}
        </p>
      </div>

      {lines.length === 0 ? (
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
          Your basket is empty. Add dishes from the menu and they will appear here.
        </p>
      ) : (
        <ul className="mt-5 divide-y divide-border border-y border-border">
          {lines.map((line) => (
            <li key={line.id} className="py-4">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4">
                <div className="min-w-0">
                  <p className="font-semibold break-words">{line.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {formatNpr(line.priceNpr)} each
                  </p>
                </div>
                <p className="shrink-0 font-semibold tabular-nums">
                  {formatNpr(lineSubtotal(line))}
                </p>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  className={iconButton}
                  aria-label={`Decrease quantity of ${line.name}`}
                  onClick={() => onQuantity(line.id, line.quantity - 1)}
                >
                  <Minus aria-hidden="true" className="size-4" />
                </button>
                <span className="min-w-6 text-center font-semibold tabular-nums">
                  {line.quantity}
                </span>
                <button
                  type="button"
                  className={iconButton}
                  aria-label={`Increase quantity of ${line.name}`}
                  disabled={line.quantity >= MAX_QUANTITY}
                  onClick={() => onQuantity(line.id, line.quantity + 1)}
                >
                  <Plus aria-hidden="true" className="size-4" />
                </button>
                <button
                  type="button"
                  className={`${iconButton} ml-auto`}
                  aria-label={`Remove ${line.name} from basket`}
                  onClick={() => onQuantity(line.id, 0)}
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex items-center justify-between text-lg font-semibold">
        <span>Total</span>
        <span className="tabular-nums" data-testid="basket-total">
          {formatNpr(basketTotal(lines))}
        </span>
      </div>

      {sendUrl ? (
        <a
          href={sendUrl}
          target="_blank"
          rel="noreferrer"
          className={`${primaryButton} mt-6 w-full min-h-14 text-base`}
        >
          <MessageCircle aria-hidden="true" className="size-5" />
          Send order via WhatsApp
        </a>
      ) : (
        <button type="button" disabled className={`${primaryButton} mt-6 w-full min-h-14 text-base`}>
          <MessageCircle aria-hidden="true" className="size-5" />
          Send order via WhatsApp
        </button>
      )}

      {!configured ? (
        <p role="status" className="mt-4 rounded-2xl bg-muted p-4 text-sm font-medium">
          Our order WhatsApp number will be added soon. You can build your basket now, but orders
          cannot be sent yet.
        </p>
      ) : lines.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">Add a dish to send your order.</p>
      ) : null}
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        No payment is taken on this website. Your order opens in WhatsApp as a message for you to
        send to us.
      </p>
    </section>
  );
}
