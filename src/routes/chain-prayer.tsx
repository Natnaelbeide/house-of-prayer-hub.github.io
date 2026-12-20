import { createFileRoute } from "@tanstack/react-router";
import ChainPrayer from "@/pages/ChainPrayer";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/chain-prayer")({
  head: () =>
    seoHead({
      title: "24/7 Chain Prayer | House of Prayer Church DMV",
      description:
        "Join the 24/7 chain of prayer at House of Prayer Church DMV. Choose an hour to cover in prayer and receive email reminders before your prayer hour.",
      path: "/chain-prayer",
    }),
  component: ChainPrayer,
});
