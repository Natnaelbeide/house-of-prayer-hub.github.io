import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { upcomingPrograms } from "@/data/upcomingPrograms";
import { apiGet, apiHandlers } from "@/lib/api-route";

// The phone app's announcements and service times, read from the same list the website popup uses.
const Announcement = z.object({
  id: z.string(),
  title: z.string(),
  titleTi: z.string().nullable(),
  date: z.string(),
  time: z.string(),
  description: z.string(),
  descriptionTi: z.string().nullable(),
  posterUrl: z.string().nullable(),
  videoUrl: z.string().nullable(),
  location: z.string().nullable(),
  linkUrl: z.string().nullable(),
  linkLabel: z.string().nullable(),
  isNew: z.boolean(),
  // Set for programs that repeat every week: 0 is Sunday; minutes count from midnight, Eastern Time.
  weekday: z.number().int().nullable(),
  startMinutes: z.number().int().nullable(),
});

const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

function weeklySlot(date: string, time: string): { weekday: number | null; startMinutes: number | null } {
  const day = /^Every (\w+)/i.exec(date)?.[1]?.toLowerCase();
  const weekday = day ? WEEKDAYS.indexOf(day) : -1;
  const clock = /(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(time);
  if (weekday < 0 || !clock) return { weekday: null, startMinutes: null };
  const hour = (Number(clock[1]) % 12) + (clock[3]?.toUpperCase() === "PM" ? 12 : 0);
  return { weekday, startMinutes: hour * 60 + Number(clock[2]) };
}

export const Route = createFileRoute("/api/public/church-feed")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getChurchFeed",
        public: true,
        output: z.object({
          announcements: z.array(Announcement),
          links: z.object({
            website: z.string(),
            chainPrayerSignup: z.string(),
            prayerRequest: z.string(),
            bibleLessons: z.string(),
          }),
        }),
        handler: ({ request }) => {
          const site = (process.env["LOVABLE_SITE_URL"] ?? new URL(request.url).origin).replace(/\/+$/, "");
          const absolute = (path: string | undefined) =>
            path ? (/^https?:\/\//.test(path) ? path : site + path) : null;
          return {
            announcements: upcomingPrograms.map((program) => ({
              id: program.id,
              title: program.title,
              titleTi: program.titleTi ?? null,
              date: program.date,
              time: program.time,
              description: program.description,
              descriptionTi: program.descriptionTi ?? null,
              posterUrl: absolute(program.posterUrl),
              videoUrl: absolute(program.videoUrl),
              location: program.location ?? null,
              linkUrl: absolute(program.link),
              linkLabel: program.linkLabel ?? null,
              isNew: program.isNew === true,
              ...weeklySlot(program.date, program.time),
            })),
            links: {
              website: site,
              chainPrayerSignup: `${site}/chain-prayer`,
              prayerRequest: `${site}/giving`,
              bibleLessons: `${site}/children-youth/bible-lessons`,
            },
          };
        },
      }),
    ),
  },
});
