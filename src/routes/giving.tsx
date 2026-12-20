import { createFileRoute } from "@tanstack/react-router";
import Giving from "@/pages/Giving";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/giving")({
  head: () =>
    seoHead({
      title: "Giving | House of Prayer Church DMV",
      description:
        "Support the ministry of House of Prayer Church DMV through Zelle or CashApp. Every gift helps our prayer and outreach work.",
      path: "/giving",
    }),
  component: Giving,
});
