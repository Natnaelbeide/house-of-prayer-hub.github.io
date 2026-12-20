// lovable-skill: expo-backend-api@14. Generated from src/routes/api/public/ by `bun run gen:api`; do not edit.
import { api, setTokenProvider } from "./lovable-api";
import { getAccessToken } from "./api-auth";

export { ApiError } from "./lovable-api";

setTokenProvider(getAccessToken);

export interface GetChurchFeedOutput {
  announcements: {
    id: string;
    title: string;
    titleTi: string | null;
    date: string;
    time: string;
    description: string;
    descriptionTi: string | null;
    posterUrl: string | null;
    videoUrl: string | null;
    location: string | null;
    linkUrl: string | null;
    linkLabel: string | null;
    isNew: boolean;
    weekday: number | null;
    startMinutes: number | null;
  }[];
  links: {
    website: string;
    chainPrayerSignup: string;
    prayerRequest: string;
    bibleLessons: string;
  };
}
export function getChurchFeed(): Promise<GetChurchFeedOutput> {
  return api.get<GetChurchFeedOutput>(`/api/public/church-feed`);
}

export interface GetPrayerChainOutput {
  slots: {
    hour: number;
    count: number;
  }[];
}
export function getPrayerChain(): Promise<GetPrayerChainOutput> {
  return api.get<GetPrayerChainOutput>(`/api/public/prayer-chain`);
}
