import { createFileRoute } from "@tanstack/react-router";
import BibleReadingGuide, { articleSchema } from "@/pages/BibleReadingGuide";
import churchPhoto from "@/assets/90-day-bible-guide.jpg.asset.json";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/how-to-read-the-bible-in-90-days")({
  head: () =>
    seoHead({
      title: "How to Read the Bible in 90 Days | House of Prayer DMV",
      description:
        "Follow a complete 90-day Bible reading guide with morning, afternoon and evening readings from House of Prayer Church DMV.",
      path: "/how-to-read-the-bible-in-90-days",
      image: churchPhoto.url,
      type: "article",
      schema: articleSchema,
    }),
  component: BibleReadingGuide,
});
