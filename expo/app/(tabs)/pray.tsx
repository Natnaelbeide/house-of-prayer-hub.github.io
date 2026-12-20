import { RefreshControl, ScrollView, Text, useWindowDimensions, View } from "react-native";

import { LoadFailed } from "@/components/church/LoadState";
import { Serif } from "@/components/church/Serif";
import { useNow } from "@/components/native";
import { Button } from "@/components/ui/Button";
import { useChurchFeed, usePrayerChain } from "@/lib/feed";
import { easternNow } from "@/lib/gathering";
import { READABLE_WIDTH, readable } from "@/lib/layout";
import { openPage } from "@/lib/open";
import { useTabInsets } from "@/lib/tab-insets";
import { brand, useAppColorScheme, useThemeColors } from "@/lib/theme";

const COLUMNS = 4;
const GAP = 8;

const hourName = (hour: number) => `${hour % 12 === 0 ? 12 : hour % 12} ${hour < 12 ? "AM" : "PM"}`;

export default function PrayScreen() {
  const insets = useTabInsets();
  const colors = useThemeColors();
  const dark = useAppColorScheme() === "dark";
  const gold = dark ? brand.gold : brand.goldInk;
  const { width } = useWindowDimensions();
  const chain = usePrayerChain();
  const feed = useChurchFeed();
  const now = useNow("minute");
  const currentHour = Math.floor(easternNow(now).minutes / 60);

  const counts = new Map((chain.data?.slots ?? []).map((slot) => [slot.hour, slot.count]));
  const covered = counts.size;
  const partners = [...counts.values()].reduce((sum, count) => sum + count, 0);
  const cell = (Math.min(width, READABLE_WIDTH) - 40 - GAP * (COLUMNS - 1)) / COLUMNS;
  const links = feed.data?.links;

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32, paddingHorizontal: 20 }]}
      refreshControl={<RefreshControl refreshing={false} onRefresh={() => void chain.retry()} tintColor={gold} />}
    >
      <Serif className="text-[34px] leading-[42px]">24/7 Chain Prayer</Serif>
      <Text className="mt-inline text-[17px] font-bold text-foreground">ናይ 24 ሰዓት ሰንሰለት ጸሎት</Text>
      <Text className="mt-stack text-[17px] font-bold leading-[24px]" style={{ color: gold }}>
        1ይ ተሰሎንቄ 5:17 — ከየባተኽኩም ጸልዩ።
      </Text>

      <View className="mt-group">
        {chain.data ? (
          <Text className="text-[17px] font-semibold text-foreground">
            {covered} of 24 hours covered by {partners} prayer {partners === 1 ? "partner" : "partners"}
          </Text>
        ) : chain.status === "error" ? (
          <LoadFailed what="The prayer chain" onRetry={() => void chain.retry()} />
        ) : (
          <View className="h-[20px] w-3/5 rounded-control bg-muted" accessibilityLabel="Loading the prayer chain" />
        )}
        <Text className="mt-inline text-[15px] text-muted-foreground">Hours are in Eastern Time.</Text>
      </View>

      <View className="mt-inset flex-row flex-wrap" style={{ gap: GAP }}>
        {Array.from({ length: 24 }, (_, hour) => {
          const count = counts.get(hour) ?? 0;
          const isNow = hour === currentHour;
          const filled = count > 0;
          return (
            <View
              key={hour}
              accessible
              accessibilityLabel={`${hourName(hour)}, ${filled ? `${count} praying` : chain.data ? "open hour" : "loading"}${isNow ? ", this hour" : ""}`}
              className="items-center justify-center rounded-control"
              style={{
                width: cell,
                height: 64,
                backgroundColor: filled ? (dark ? brand.gold : brand.navy) : colors.muted,
                borderWidth: isNow ? 2 : 0,
                borderColor: filled && !dark ? brand.gold : gold,
              }}
            >
              <Text
                className="text-[15px] font-semibold"
                style={{ color: filled ? (dark ? brand.navyDeep : brand.onNavy) : colors.foreground }}
              >
                {hourName(hour)}
              </Text>
              <Text
                className="text-[13px]"
                style={{ color: filled ? (dark ? brand.navyDeep : brand.onNavyMuted) : colors.mutedForeground }}
              >
                {filled ? `${count} praying` : chain.data ? "Open" : " "}
              </Text>
            </View>
          );
        })}
      </View>

      <View className="mt-group gap-item">
        <Button
          className="min-h-[52px]"
          disabled={!links}
          onPress={() => links && openPage(links.chainPrayerSignup)}
        >
          Choose my prayer hour
        </Button>
        <Button variant="tinted" className="min-h-[52px]" disabled={!links} onPress={() => links && openPage(links.prayerRequest)}>
          Send a prayer request
        </Button>
        <Text className="text-[13px] text-muted-foreground">
          Both open the church website, where your details go privately to the church office.
        </Text>
      </View>
    </ScrollView>
  );
}
