import { createFileRoute } from "@tanstack/react-router";
import Announcements from "@/pages/Announcements";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/announcements")({
  head: () =>
    seoHead({
      title: "Announcements & Events | House of Prayer Church DMV",
      description:
        "Upcoming conferences, fasting and prayer programs, and School of Ministry Bible school registration at House of Prayer Church DMV.",
      path: "/announcements",
    }),
  component: Announcements,
});
