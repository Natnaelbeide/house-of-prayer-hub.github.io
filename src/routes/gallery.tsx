import { createFileRoute } from "@tanstack/react-router";
import Gallery from "@/pages/Gallery";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: () =>
    seoHead({
      title: "Gallery | House of Prayer Church DMV",
      description:
        "Photos from worship services, conferences and church life at House of Prayer Church DMV in Alexandria, VA.",
      path: "/gallery",
    }),
  component: Gallery,
});
