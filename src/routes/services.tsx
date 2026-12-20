import { createFileRoute } from "@tanstack/react-router";
import Services from "@/pages/Services";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () =>
    seoHead({
      title: "Service Times | House of Prayer Church DMV",
      description:
        "Join us Friday 6:30 PM for prayer, Sunday 2:00 PM for worship, and Wednesday 8:00 PM online ministers class in Alexandria, VA.",
      path: "/services",
    }),
  component: Services,
});
