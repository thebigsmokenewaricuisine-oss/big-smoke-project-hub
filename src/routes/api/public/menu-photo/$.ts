import { createFileRoute } from "@tanstack/react-router";

import { MENU_PHOTO_BUCKET, PHOTO_PATH } from "@/lib/menu";
import { createPublicClient } from "@/lib/menu.server";

/** Serves a dish photo. Photos are public menu content; only this one folder is reachable. */
export const Route = createFileRoute("/api/public/menu-photo/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const path = params._splat ?? "";
        if (!PHOTO_PATH.test(path)) return new Response("Not found", { status: 404 });
        const { data, error } = await createPublicClient()
          .storage.from(MENU_PHOTO_BUCKET)
          .download(path);
        if (error || !data) return new Response("Not found", { status: 404 });
        return new Response(await data.arrayBuffer(), {
          headers: {
            "Content-Type": data.type || "application/octet-stream",
            // Every upload gets a new name, so a photo at a given address never changes.
            "Cache-Control": "public, max-age=31536000, immutable",
            "X-Content-Type-Options": "nosniff",
          },
        });
      },
    },
  },
});
