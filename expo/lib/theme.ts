import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#ffffff",
    foreground: "#10173a",
    card: "#f3f4f9",
    cardForeground: "#10173a",
    primary: "#1b2a6b",
    primaryForeground: "#ffffff",
    secondary: "#eceef5",
    secondaryForeground: "#10173a",
    muted: "#eceef5",
    mutedForeground: "#555c78",
    destructive: "#c4162a",
    destructiveForeground: "#ffffff",
    border: "#e2e4ec",
    input: "#eceef5",
  },
  dark: {
    background: "#0a1030",
    foreground: "#f4f1e8",
    card: "#141c45",
    cardForeground: "#f4f1e8",
    primary: "#e2b655",
    primaryForeground: "#10173a",
    secondary: "#1b2452",
    secondaryForeground: "#f4f1e8",
    muted: "#1b2452",
    mutedForeground: "#a9afcb",
    destructive: "#ff6b6b",
    destructiveForeground: "#10173a",
    border: "#262f5e",
    input: "#1b2452",
  },
} as const;

// The idea: the church's printed poster in the hand. Navy and gold from its logo, Playfair Display lettering,
// Ge'ez set bold beside the English. Gold marks what is covered or done; navy carries the opening scene.
export const brand = {
  navy: "#1b2a6b",
  navyDeep: "#0a1030",
  gold: "#e2b655",
  // Gold dark enough to read as text or a mark on white.
  goldInk: "#8f6410",
  onNavy: "#ffffff",
  onNavyMuted: "#c9cee6",
} as const;

export const serif = { bold: "PlayfairDisplay_700Bold", semibold: "PlayfairDisplay_600SemiBold" } as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
