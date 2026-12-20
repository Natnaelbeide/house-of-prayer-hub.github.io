import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seoHead({
      title: "House of Prayer Church DMV | FAPIM Alexandria, VA",
      description:
        "Worship with House of Prayer Church DMV in Alexandria, VA. Sunday 2:00 PM, Friday night prayer 6:30 PM, Wednesday ministers class online.",
      path: "/",
    }),
  component: Index,
});
