import type { AndroidSymbol, SFSymbol } from "expo-symbols";

// The app's places, in one list both tab layouts map over.
export const tabs: { name: string; title: string; sf: { default: SFSymbol; selected: SFSymbol }; md: AndroidSymbol; fullBleed?: boolean }[] = [
  { name: "index", title: "This Week", sf: { default: "calendar", selected: "calendar" }, md: "calendar_today", fullBleed: true },
  { name: "read", title: "Read", sf: { default: "book", selected: "book.fill" }, md: "menu_book" },
  { name: "pray", title: "Pray", sf: { default: "flame", selected: "flame.fill" }, md: "local_fire_department" },
  { name: "visit", title: "Visit", sf: { default: "mappin.and.ellipse", selected: "mappin.and.ellipse" }, md: "location_on" },
];
