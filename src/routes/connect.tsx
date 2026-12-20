import { createFileRoute } from "@tanstack/react-router";
import Connect from "@/pages/Connect";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/connect")({
  head: () =>
    seoHead({
      title: "Connect With Us | House of Prayer Church DMV",
      description:
        "Visit House of Prayer Church DMV at 3846 King St, Alexandria, VA. Get directions, email us or follow us on YouTube, Facebook and TikTok.",
      path: "/connect",
    }),
  component: Connect,
});
