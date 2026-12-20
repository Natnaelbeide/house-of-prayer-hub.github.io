import { getChurchFeed, getPrayerChain, type GetChurchFeedOutput, type GetPrayerChainOutput } from "./api.gen";
import { createResource } from "./resource";

export type Announcement = GetChurchFeedOutput["announcements"][number];
export type WeeklyAnnouncement = Announcement & { weekday: number; startMinutes: number };

export const useChurchFeed = createResource<GetChurchFeedOutput>("church-feed-v1", getChurchFeed);
export const usePrayerChain = createResource<GetPrayerChainOutput>("prayer-chain-v1", getPrayerChain);

export function isWeekly(item: Announcement): item is WeeklyAnnouncement {
  return item.weekday !== null && item.startMinutes !== null;
}
