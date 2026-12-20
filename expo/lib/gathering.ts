// When the church next gathers, from the weekly programs. All times are Eastern Time, as the church announces them.

export interface WeeklyProgram {
  id: string;
  weekday: number;
  startMinutes: number;
}

export interface EasternNow {
  weekday: number;
  minutes: number;
}

const WEEK = 7 * 24 * 60;
// A gathering still counts as "now" for two hours after it starts.
const LIVE_FOR = 120;

export const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

export function easternNow(date: Date = new Date()): EasternNow {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "long",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const weekday = Math.max(0, WEEKDAY_NAMES.indexOf(part("weekday") as (typeof WEEKDAY_NAMES)[number]));
  return { weekday, minutes: (Number(part("hour")) % 24) * 60 + Number(part("minute")) };
}

export interface NextGathering<T extends WeeklyProgram> {
  program: T;
  // 0 today, 1 tomorrow, up to 7 for the same weekday next week.
  daysAway: number;
  live: boolean;
}

export function nextGathering<T extends WeeklyProgram>(programs: readonly T[], now: EasternNow): NextGathering<T> | null {
  let best: (NextGathering<T> & { wait: number }) | null = null;
  for (const program of programs) {
    let days = (program.weekday - now.weekday + 7) % 7;
    let wait = days * 24 * 60 + program.startMinutes - now.minutes;
    if (wait < -LIVE_FOR) {
      wait += WEEK;
      days = 7;
    }
    if (!best || wait < best.wait) best = { program, daysAway: days, live: wait <= 0, wait };
  }
  return best ? { program: best.program, daysAway: best.daysAway, live: best.live } : null;
}

export function whenLabel(next: { daysAway: number; live: boolean }, weekday: number): string {
  if (next.live) return "Happening now";
  if (next.daysAway === 0) return "Today";
  if (next.daysAway === 1) return "Tomorrow";
  return WEEKDAY_NAMES[weekday] ?? "";
}

export function clockLabel(minutes: number): string {
  const hour = Math.floor(minutes / 60);
  const minute = String(minutes % 60).padStart(2, "0");
  return `${hour % 12 === 0 ? 12 : hour % 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
}
