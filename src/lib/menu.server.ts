import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";

import type { MenuItem } from "./menu";

/** Publishable-key client for public reads; row-level security applies as an anonymous visitor. */
export function createPublicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

/** Throws unless the signed-in caller holds the admin role. The database enforces it again. */
export async function assertAdmin(supabase: SupabaseClient<Database>, userId: string) {
  if (!(await isAdmin(supabase, userId))) throw new Error("Forbidden: administrators only");
}

export async function isAdmin(supabase: SupabaseClient<Database>, userId: string) {
  const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  return !error && data === true;
}

export function toMenuItem(row: Database["public"]["Tables"]["menu_items"]["Row"]): MenuItem {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    category: row.category,
    priceNpr: row.price_npr,
    imagePath: row.image_path,
    isAvailable: row.is_available,
    sortOrder: row.sort_order,
  };
}
