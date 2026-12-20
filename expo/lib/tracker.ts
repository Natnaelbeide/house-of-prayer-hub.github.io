import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSyncExternalStore } from "react";

import { emptyTracker, type TrackerState } from "./tracker-logic";

// Reading progress stays on this phone, as it stays in the browser on the website.
const KEY = "bible-tracker-v1";

let state: TrackerState = emptyTracker;
const listeners = new Set<() => void>();

AsyncStorage.getItem(KEY)
  .then((raw) => {
    if (!raw) return;
    const saved = JSON.parse(raw) as Partial<TrackerState>;
    state = { completed: saved.completed ?? {}, notes: saved.notes ?? {} };
    listeners.forEach((listener) => listener());
  })
  .catch(() => {});

export function updateTracker(change: (current: TrackerState) => TrackerState) {
  state = change(state);
  listeners.forEach((listener) => listener());
  AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
}

export function useTracker(): TrackerState {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
    () => state,
  );
}
