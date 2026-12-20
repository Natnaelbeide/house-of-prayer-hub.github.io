// The 90-day reading tracker's rules, kept free of storage so they can be tested.

export const TOTAL_DAYS = 90;

export interface TrackerState {
  completed: Record<number, boolean>;
  notes: Record<number, string>;
}

export const emptyTracker: TrackerState = { completed: {}, notes: {} };

export function completedCount(state: TrackerState): number {
  let count = 0;
  for (let day = 1; day <= TOTAL_DAYS; day++) if (state.completed[day]) count++;
  return count;
}

/** The first day not yet read, or null once all 90 are done. */
export function nextDay(state: TrackerState): number | null {
  for (let day = 1; day <= TOTAL_DAYS; day++) if (!state.completed[day]) return day;
  return null;
}

export function toggleDay(state: TrackerState, day: number): TrackerState {
  return { ...state, completed: { ...state.completed, [day]: !state.completed[day] } };
}

export function setNote(state: TrackerState, day: number, note: string): TrackerState {
  return { ...state, notes: { ...state.notes, [day]: note } };
}
