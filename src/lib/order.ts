/**
 * Basket and WhatsApp order rules. No payment is taken on the website: the basket only
 * becomes a prefilled WhatsApp message to the restaurant's order number.
 */

/** The personal help/support line. It must never receive food orders. */
export const SUPPORT_NUMBER_DIGITS = "9779869217263";

export const MAX_QUANTITY = 99;

export type BasketLine = {
  id: string;
  name: string;
  priceNpr: number;
  quantity: number;
};

export function formatNpr(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-US")}`;
}

/**
 * Turns what an admin typed into the stored form "+<country code><number>".
 * Returns null when it is not a full international number or is the support line.
 */
export function normalizeWhatsAppNumber(input: string): string | null {
  const compact = input.replace(/[\s\-().]/g, "");
  if (!/^\+[1-9]\d{7,14}$/.test(compact)) return null;
  if (compact.slice(1) === SUPPORT_NUMBER_DIGITS) return null;
  return compact;
}

/** Digits for a wa.me link, or null while no valid order number is configured. */
export function orderRecipient(stored: string): string | null {
  const normalized = normalizeWhatsAppNumber(stored);
  return normalized ? normalized.slice(1) : null;
}

export function lineSubtotal(line: BasketLine): number {
  return line.priceNpr * line.quantity;
}

export function basketTotal(lines: readonly BasketLine[]): number {
  return lines.reduce((sum, line) => sum + lineSubtotal(line), 0);
}

export function basketCount(lines: readonly BasketLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export function addToBasket(
  lines: readonly BasketLine[],
  item: Omit<BasketLine, "quantity">,
): BasketLine[] {
  const existing = lines.find((line) => line.id === item.id);
  if (!existing) return [...lines, { ...item, quantity: 1 }];
  return setQuantity(lines, item.id, existing.quantity + 1);
}

/** Zero or less removes the line; quantities are whole numbers up to MAX_QUANTITY. */
export function setQuantity(
  lines: readonly BasketLine[],
  id: string,
  quantity: number,
): BasketLine[] {
  const whole = Math.min(MAX_QUANTITY, Math.floor(quantity));
  if (!Number.isFinite(whole) || whole <= 0) return lines.filter((line) => line.id !== id);
  return lines.map((line) => (line.id === id ? { ...line, quantity: whole } : line));
}

export function buildOrderMessage(lines: readonly BasketLine[]): string {
  const rows = lines.map(
    (line) =>
      `${line.quantity} x ${line.name} (${formatNpr(line.priceNpr)} each) = ${formatNpr(lineSubtotal(line))}`,
  );
  return [
    "Hello The Big Smoke Newari Cuisine, I would like to order:",
    "",
    ...rows,
    "",
    `Total: ${formatNpr(basketTotal(lines))}`,
  ].join("\n");
}

/** The WhatsApp link for this basket, or null when it cannot be sent yet. */
export function whatsappOrderUrl(stored: string, lines: readonly BasketLine[]): string | null {
  const recipient = orderRecipient(stored);
  if (!recipient || lines.length === 0) return null;
  return `https://wa.me/${recipient}?text=${encodeURIComponent(buildOrderMessage(lines))}`;
}
