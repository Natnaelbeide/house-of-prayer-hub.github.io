import { createFileRoute } from "@tanstack/react-router";
import BibleTracker from "@/pages/BibleTracker";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/bible-tracker")({
  head: () =>
    seoHead({
      title: "90-Day Bible Reading Tracker | House of Prayer Church DMV",
      description:
        "Read the whole Bible in 90 days with our day-by-day plan. Track your progress, add notes and finish the journey with the church.",
      path: "/bible-tracker",
    }),
  component: BibleTracker,
});
