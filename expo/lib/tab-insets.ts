import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarClearance } from "@/components/floating-tab-bar";

// The space a tab screen's scroll content keeps clear of the status bar and the tab bar on each platform.
export function useTabInsets(fullBleed = false): { top: number; bottom: number } {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  if (Platform.OS === "ios") {
    // The native bar insets the scroll view itself, except on a screen that runs under it edge to edge.
    return fullBleed ? { top: insets.top, bottom: insets.bottom + 88 } : { top: 0, bottom: 0 };
  }
  if (Platform.OS === "android") return { top: insets.top, bottom: 0 };
  return { top: insets.top, bottom: clearance };
}
