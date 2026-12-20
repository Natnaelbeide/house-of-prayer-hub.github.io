import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiError, apiGet, apiHandlers } from "@/lib/api-route";

// How many people pray during each hour. Names and contact details never leave the backend.
export const Route = createFileRoute("/api/public/prayer-chain")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getPrayerChain",
        public: true,
        output: z.object({ slots: z.array(z.object({ hour: z.number().int(), count: z.number().int() })) }),
        handler: async () => {
          const url = process.env["SUPABASE_URL"];
          const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
          if (!url || !key) throw new Error("Missing SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY");
          // The website reads the same summary from the chain-prayer-signup function.
          const response = await fetch(`${url}/functions/v1/chain-prayer-signup`, { headers: { apikey: key } });
          if (!response.ok) throw apiError(502, "The prayer chain could not be loaded");
          const body = (await response.json()) as { slots?: { hour?: unknown; count?: unknown }[] };
          const slots = (body.slots ?? [])
            .filter((slot) => typeof slot.hour === "number" && typeof slot.count === "number")
            .map((slot) => ({ hour: slot.hour as number, count: slot.count as number }))
            .sort((a, b) => a.hour - b.hour);
          return { slots };
        },
      }),
    ),
  },
});
