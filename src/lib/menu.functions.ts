import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

import { MENU_PHOTO_BUCKET, menuItemInput, type MenuData } from "./menu";
import { assertAdmin, createPublicClient, isAdmin, toMenuItem } from "./menu.server";
import { normalizeWhatsAppNumber } from "./order";

/** Public: the menu and the order WhatsApp number. */
export const getMenu = createServerFn({ method: "GET" }).handler(async (): Promise<MenuData> => {
  const supabase = createPublicClient();
  const [items, settings] = await Promise.all([
    supabase.from("menu_items").select("*").order("category").order("sort_order").order("name"),
    supabase.from("site_settings").select("order_whatsapp_number").maybeSingle(),
  ]);
  if (items.error || settings.error) {
    console.error(items.error ?? settings.error);
    throw new Error("The menu could not be loaded.");
  }
  return {
    items: items.data.map(toMenuItem),
    orderWhatsApp: settings.data?.order_whatsapp_number ?? "",
  };
});

/** Whether the signed-in account is an administrator. */
export const getAdminStatus = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => ({
    isAdmin: await isAdmin(context.supabase, context.userId),
  }));

export const saveMenuItem = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => menuItemInput.parse(input))
  .handler(async ({ data, context }) => {
    const { supabase } = context;
    await assertAdmin(supabase, context.userId);
    const values = {
      name: data.name,
      description: data.description,
      category: data.category,
      price_npr: data.priceNpr,
      is_available: data.isAvailable,
      sort_order: data.sortOrder,
      image_path: data.imagePath,
    };
    if (data.id === null) {
      const { error } = await supabase.from("menu_items").insert(values);
      if (error) throw new Error("The dish could not be saved.");
      return { ok: true };
    }
    const before = await supabase
      .from("menu_items")
      .select("image_path")
      .eq("id", data.id)
      .maybeSingle();
    const updated = await supabase.from("menu_items").update(values).eq("id", data.id).select("id");
    if (updated.error || updated.data.length === 0) throw new Error("The dish could not be saved.");
    const oldPhoto = before.data?.image_path;
    if (oldPhoto && oldPhoto !== data.imagePath) {
      await supabase.storage.from(MENU_PHOTO_BUCKET).remove([oldPhoto]);
    }
    return { ok: true };
  });

export const setMenuItemAvailability = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z.object({ id: z.string().uuid(), isAvailable: z.boolean() }).parse(input),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error, data: rows } = await context.supabase
      .from("menu_items")
      .update({ is_available: data.isAvailable })
      .eq("id", data.id)
      .select("id");
    if (error || rows.length === 0) throw new Error("The dish could not be updated.");
    return { ok: true };
  });

export const deleteMenuItem = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const { supabase } = context;
    await assertAdmin(supabase, context.userId);
    const { error, data: rows } = await supabase
      .from("menu_items")
      .delete()
      .eq("id", data.id)
      .select("image_path");
    if (error || rows.length === 0) throw new Error("The dish could not be deleted.");
    const photo = rows[0]?.image_path;
    if (photo) await supabase.storage.from(MENU_PHOTO_BUCKET).remove([photo]);
    return { ok: true };
  });

/** Sets or clears ("") the WhatsApp number that receives food orders. */
export const saveOrderWhatsApp = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => {
    const { number } = z.object({ number: z.string().max(40) }).parse(input);
    if (number.trim() === "") return { number: "" };
    const normalized = normalizeWhatsAppNumber(number);
    if (!normalized) throw new Error("Invalid order WhatsApp number.");
    return { number: normalized };
  })
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error, data: rows } = await context.supabase
      .from("site_settings")
      .update({ order_whatsapp_number: data.number })
      .eq("id", true)
      .select("id");
    if (error || rows.length === 0) throw new Error("The order number could not be saved.");
    return { number: data.number };
  });
