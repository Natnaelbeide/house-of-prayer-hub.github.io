import { createFileRoute } from "@tanstack/react-router";

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

// Streams spoken audio for an announcement (moved from the announcement-audio edge function).
export const Route = createFileRoute("/api/announcement-audio")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const apiKey = process.env["LOVABLE_API_KEY"];
          if (!apiKey) return json({ error: "AI is not configured." }, 500);

          const body = (await request.json().catch(() => null)) as { text?: unknown } | null;
          const text = body?.text;
          if (typeof text !== "string" || text.trim().length === 0) {
            return json({ error: "Missing text." }, 400);
          }

          const response = await fetch("https://ai.gateway.lovable.dev/v1/audio/speech", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "openai/gpt-4o-mini-tts",
              input: text.slice(0, 1500),
              voice: "alloy",
              instructions:
                "Speak as a warm, welcoming church announcer. Clear, unhurried, and joyful.",
              stream_format: "sse",
              response_format: "pcm",
            }),
          });

          if (!response.ok) {
            const detail = await response.text().catch(() => "");
            console.error("TTS failed", response.status, detail);
            const message =
              response.status === 429
                ? "Too many requests right now. Please try again in a moment."
                : response.status === 402
                  ? "AI credits are exhausted. Please add credits to continue."
                  : "Could not generate the audio clip.";
            return json({ error: message }, response.status);
          }

          return new Response(response.body, {
            headers: { "Content-Type": "text/event-stream" },
          });
        } catch (error) {
          console.error("announcement-audio error", error);
          return json({ error: "Unexpected error." }, 500);
        }
      },
    },
  },
});
