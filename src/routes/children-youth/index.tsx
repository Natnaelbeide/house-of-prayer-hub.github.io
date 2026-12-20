import { createFileRoute } from "@tanstack/react-router";
import ChildrenAndYouth from "@/pages/ChildrenAndYouth";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/children-youth/")({
  head: () =>
    seoHead({
      title: "Children & Youth Ministry | House of Prayer Church DMV",
      description:
        "Children, youth and young adult ministry at House of Prayer Church DMV in Alexandria, VA, with Bible lessons and prayer.",
      path: "/children-youth",
    }),
  component: ChildrenAndYouth,
});
