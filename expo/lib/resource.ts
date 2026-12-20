import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useSyncExternalStore } from "react";

export type ResourceStatus = "loading" | "ready" | "error";

interface Snapshot<T> {
  data: T | null;
  status: ResourceStatus;
}

/**
 * One piece of backend data shared by every screen: the last answer is kept on the phone, so a screen opens on
 * what it showed last time and refreshes whenever it comes into view.
 */
export function createResource<T>(key: string, fetcher: () => Promise<T>) {
  let snapshot: Snapshot<T> = { data: null, status: "loading" };
  let inFlight: Promise<void> | null = null;
  const listeners = new Set<() => void>();
  const set = (next: Snapshot<T>) => {
    snapshot = next;
    listeners.forEach((listener) => listener());
  };

  AsyncStorage.getItem(key)
    .then((raw) => {
      if (raw && !snapshot.data) set({ data: JSON.parse(raw) as T, status: snapshot.status });
    })
    .catch(() => {});

  const load = (): Promise<void> => {
    inFlight ??= fetcher()
      .then((data) => {
        set({ data, status: "ready" });
        AsyncStorage.setItem(key, JSON.stringify(data)).catch(() => {});
      })
      .catch(() => set({ data: snapshot.data, status: "error" }))
      .finally(() => {
        inFlight = null;
      });
    return inFlight;
  };

  return function useResource() {
    const current = useSyncExternalStore(
      (listener) => {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },
      () => snapshot,
      () => snapshot,
    );
    useFocusEffect(
      useCallback(() => {
        void load();
      }, []),
    );
    const retry = useCallback(() => {
      set({ data: snapshot.data, status: "loading" });
      return load();
    }, []);
    return { ...current, retry };
  };
}
