import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router, useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";

import { LoadFailed, RowsSkeleton } from "@/components/church/LoadState";
import { Row } from "@/components/church/Row";
import { Serif } from "@/components/church/Serif";
import { useNow } from "@/components/native";
import { Shelf } from "@/components/ui/Shelf";
import { church } from "@/lib/church";
import { type Announcement, isWeekly, useChurchFeed, usePrayerChain } from "@/lib/feed";
import { clockLabel, easternNow, nextGathering, WEEKDAY_NAMES, whenLabel } from "@/lib/gathering";
import { readable } from "@/lib/layout";
import { openExternal } from "@/lib/open";
import { readingPlan } from "@/lib/reading-plan";
import { useTabInsets } from "@/lib/tab-insets";
import { brand, radius } from "@/lib/theme";
import { useTracker } from "@/lib/tracker";
import { completedCount, nextDay, TOTAL_DAYS } from "@/lib/tracker-logic";

const POSTER_WIDTH = 216;

function PosterCard({ item }: { item: Announcement }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${item.title}, ${item.date}`}
      onPress={() => router.push({ pathname: "/announcement/[id]", params: { id: item.id } })}
      className="gap-stack active:opacity-80"
      style={{ width: POSTER_WIDTH }}
    >
      {item.posterUrl ? (
        <Image
          source={{ uri: item.posterUrl }}
          contentFit="cover"
          contentPosition="top"
          transition={200}
          className="border-hairline border-foreground/10 bg-muted"
          style={{ width: POSTER_WIDTH, height: 270, borderRadius: radius.card }}
        />
      ) : (
        <View
          className="justify-end bg-primary p-inset"
          style={{ width: POSTER_WIDTH, height: 270, borderRadius: radius.card }}
        >
          <Serif className="text-[22px] leading-[28px] text-primary-foreground">{item.title}</Serif>
          {item.titleTi ? <Text className="mt-inline text-[15px] font-bold text-primary-foreground">{item.titleTi}</Text> : null}
        </View>
      )}
      <View className="gap-[2px]">
        <Text className="text-[17px] font-semibold text-foreground">{item.title}</Text>
        <Text className="text-[13px] text-muted-foreground">{item.date}</Text>
      </View>
    </Pressable>
  );
}

export default function ThisWeekScreen() {
  const insets = useTabInsets(true);
  const focused = useIsFocused();
  const now = useNow("minute");
  const feed = useChurchFeed();
  const chain = usePrayerChain();
  const tracker = useTracker();

  const announcements = feed.data?.announcements ?? [];
  const weekly = announcements.filter(isWeekly);
  const events = announcements.filter((item) => !isWeekly(item));
  const next = nextGathering(weekly, easternNow(now));
  const readingDay = nextDay(tracker);
  const reading = readingDay ? readingPlan[readingDay - 1] : undefined;
  const covered = chain.data ? new Set(chain.data.slots.map((slot) => slot.hour)).size : null;

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="never"
      contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      refreshControl={
        <RefreshControl
          refreshing={false}
          onRefresh={() => {
            void feed.retry();
            void chain.retry();
          }}
          tintColor={brand.gold}
        />
      }
    >
      {focused ? <StatusBar style="light" /> : null}

      {/* The opening scene: the church's own pulpit, with the next gathering set on it. */}
      <View style={{ backgroundColor: brand.navyDeep }}>
        <Image source={require("../../assets/hero.jpg")} contentFit="cover" style={StyleSheet.absoluteFill} />
        <LinearGradient
          colors={["rgba(10,16,48,0.72)", "rgba(10,16,48,0.55)", brand.navyDeep]}
          locations={[0, 0.45, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View style={[readable, { paddingTop: insets.top + 12 }]} className="px-margin pb-group">
          <View className="flex-row items-center gap-stack">
            <View className="h-[36px] w-[36px] items-center justify-center rounded-full bg-white">
              <Image source={require("../../assets/emblem.png")} contentFit="contain" style={{ width: 30, height: 30 }} />
            </View>
            <Serif weight="semibold" className="text-[15px]" style={{ color: brand.onNavy }}>
              {church.name}
            </Serif>
          </View>

          <View className="mt-hero gap-stack">
            {next ? (
              <>
                <Text className="text-[15px] font-semibold" style={{ color: brand.gold }}>
                  {whenLabel(next, next.program.weekday)} · {clockLabel(next.program.startMinutes)}
                </Text>
                <Serif className="text-[34px] leading-[42px]" style={{ color: brand.onNavy }}>
                  {next.program.title}
                </Serif>
                {next.program.titleTi ? (
                  <Text className="text-[22px] font-bold leading-[30px]" style={{ color: brand.onNavy }}>
                    {next.program.titleTi}
                  </Text>
                ) : null}
                <Text className="text-[15px]" style={{ color: brand.onNavyMuted }}>
                  {next.program.location ?? `${church.street}, ${church.city}`}
                </Text>
              </>
            ) : (
              <>
                <Serif className="text-[34px] leading-[42px]" style={{ color: brand.onNavy }}>
                  Welcome
                </Serif>
                <Text className="text-[15px]" style={{ color: brand.onNavyMuted }}>
                  {church.street}, {church.city}
                </Text>
              </>
            )}
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => openExternal(church.directionsUrl)}
            className="mt-group min-h-[52px] items-center justify-center rounded-control active:opacity-80"
            style={{ backgroundColor: brand.gold }}
          >
            <Text className="text-[17px] font-semibold" style={{ color: brand.navyDeep }}>
              Get directions
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={readable}>
        <Serif className="mt-group px-margin text-[22px]">Announcements</Serif>
        <View className="mt-item">
          {events.length > 0 ? (
            <Shelf
              data={events}
              keyExtractor={(item) => item.id}
              itemWidth={POSTER_WIDTH}
              accessibilityLabel="Announcements"
              renderItem={(item) => <PosterCard item={item} />}
            />
          ) : (
            <View className="px-margin">
              {feed.status === "error" ? (
                <LoadFailed what="Announcements" onRetry={() => void feed.retry()} />
              ) : feed.status === "loading" ? (
                <RowsSkeleton rows={2} />
              ) : (
                <Text className="text-[15px] text-muted-foreground">New announcements will appear here.</Text>
              )}
            </View>
          )}
        </View>

        <View className="mt-group px-margin">
          <Serif className="text-[22px]">Today</Serif>
          <View className="mt-stack">
            <Row
              symbol="book"
              title={reading ? `Read Day ${reading.day} of ${TOTAL_DAYS}` : "You read the Bible in 90 days"}
              detail={
                reading
                  ? reading.readings.map((r) => `${r.book} ${r.chapters}`).join(", ")
                  : `${completedCount(tracker)} days read`
              }
              onPress={() => router.navigate("/read")}
            />
            <Row
              symbol="flame"
              title="24/7 chain prayer"
              detail={covered === null ? "Every hour of the day in prayer" : `${covered} of 24 hours covered`}
              onPress={() => router.navigate("/pray")}
              last
            />
          </View>
        </View>

        {weekly.length > 0 ? (
          <View className="mt-group px-margin">
            <Serif className="text-[22px]">Every week</Serif>
            <View className="mt-stack">
              {weekly.map((item, i) => (
                <Row
                  key={item.id}
                  title={item.title}
                  detailTi={item.titleTi}
                  detail={`${WEEKDAY_NAMES[item.weekday]} · ${clockLabel(item.startMinutes)}`}
                  onPress={() => router.push({ pathname: "/announcement/[id]", params: { id: item.id } })}
                  last={i === weekly.length - 1}
                />
              ))}
            </View>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}
