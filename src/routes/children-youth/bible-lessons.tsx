import { createFileRoute } from "@tanstack/react-router";
import BibleLessons from "@/pages/BibleLessons";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/children-youth/bible-lessons")({
  head: () =>
    seoHead({
      title: "Bible Lessons | House of Prayer Church DMV",
      description:
        "Bible lesson materials for children and youth at House of Prayer Church DMV in Alexandria, VA.",
      path: "/children-youth/bible-lessons",
    }),
  component: BibleLessons,
});
