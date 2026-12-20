import { expect, test } from "bun:test";

import { nextGathering } from "./gathering";
import { completedCount, emptyTracker, nextDay, toggleDay } from "./tracker-logic";

const weekly = [
  { id: "sunday", weekday: 0, startMinutes: 14 * 60 },
  { id: "friday", weekday: 5, startMinutes: 18 * 60 + 30 },
  { id: "wednesday", weekday: 3, startMinutes: 20 * 60 },
];

test("the next reading is the first day not yet read", () => {
  let state = toggleDay(toggleDay(emptyTracker, 1), 3);
  expect(nextDay(state)).toBe(2);
  expect(completedCount(state)).toBe(2);
  state = toggleDay(state, 3);
  expect(completedCount(state)).toBe(1);
});

test("all 90 days read leaves no next day", () => {
  let state = emptyTracker;
  for (let day = 1; day <= 90; day++) state = toggleDay(state, day);
  expect(nextDay(state)).toBeNull();
});

test("Thursday points to Friday night prayer, tomorrow", () => {
  const next = nextGathering(weekly, { weekday: 4, minutes: 9 * 60 });
  expect(next?.program.id).toBe("friday");
  expect(next?.daysAway).toBe(1);
});

test("Sunday service is live during the two hours after 2:00 PM, then Wednesday is next", () => {
  expect(nextGathering(weekly, { weekday: 0, minutes: 15 * 60 })).toMatchObject({ program: { id: "sunday" }, live: true });
  expect(nextGathering(weekly, { weekday: 0, minutes: 17 * 60 })?.program.id).toBe("wednesday");
});
