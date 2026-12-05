import { z } from "zod";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: string;
  priceNpr: number;
  imagePath: string | null;
  isAvailable: boolean;
  sortOrder: number;
};

export type MenuData = {
  items: MenuItem[];
  /** Stored order WhatsApp number, "" until an admin sets it. */
  orderWhatsApp: string;
};

export const MENU_PHOTO_BUCKET = "menu-photos";
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

/** Accepted photo types and the file extension each is stored with. */
export const PHOTO_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export const PHOTO_PATH =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$/;

export function photoUrl(path: string): string {
  return `/api/public/menu-photo/${path}`;
}

export const menuItemInput = z.object({
  id: z.string().uuid().nullable(),
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(600),
  category: z.string().trim().max(60),
  priceNpr: z.number().int().min(0).max(1_000_000),
  isAvailable: z.boolean(),
  sortOrder: z.number().int().min(0).max(9999),
  imagePath: z.string().regex(PHOTO_PATH).nullable(),
});
export type MenuItemInput = z.infer<typeof menuItemInput>;

/** Groups dishes by category, keeping the order the dishes arrive in. */
export function groupByCategory(
  items: readonly MenuItem[],
): { category: string; items: MenuItem[] }[] {
  const groups: { category: string; items: MenuItem[] }[] = [];
  for (const item of items) {
    const group = groups.find((entry) => entry.category === item.category);
    if (group) group.items.push(item);
    else groups.push({ category: item.category, items: [item] });
  }
  return groups;
}
