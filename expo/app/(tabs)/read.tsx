import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { FlatList, Pressable, Text, View } from "react-native";

import { Serif } from "@/components/church/Serif";
import { ProgressRing } from "@/components/native";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { success, tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { type ReadingDay, readingPlan } from "@/lib/reading-plan";
import { symbolProps } from "@/lib/symbols";
import { useTabInsets } from "@/lib/tab-insets";
import { brand, useAppColorScheme, useThemeColors } from "@/lib/theme";
import { updateTracker, useTracker } from "@/lib/tracker";
import { completedCount, emptyTracker, nextDay, toggleDay, TOTAL_DAYS } from "@/lib/tracker-logic";

export default function ReadScreen() {
  const insets = useTabInsets();
  const colors = useThemeColors();
  const gold = useAppColorScheme() === "dark" ? brand.gold : brand.goldInk;
  const tracker = useTracker();
  const toast = useToast();
  const done = completedCount(tracker);
  const todayNumber = nextDay(tracker);
  const today = todayNumber ? readingPlan[todayNumber - 1] : undefined;

  const mark = (day: number) => {
    const wasDone = tracker.completed[day] === true;
    updateTracker((state) => toggleDay(state, day));
    if (wasDone) tick();
    else success();
  };

  const startOver = () => {
    const before = tracker;
    updateTracker(() => emptyTracker);
    toast.show({
      message: "New 90-day cycle started",
      action: { label: "Undo", onPress: () => updateTracker(() => before) },
    });
  };

  const header = (
    <View className="pb-item">
      <Serif className="text-[34px] leading-[42px]">90-Day Bible</Serif>

      <View className="mt-inset flex-row items-center gap-inset">
        <ProgressRing
          progress={done / TOTAL_DAYS}
          size={72}
          color={gold}
          label={`${done}`}
          accessibilityLabel={`${done} of ${TOTAL_DAYS} days read`}
        />
        <View className="flex-1 gap-[2px]">
          <Text className="text-[17px] font-semibold text-foreground">
            {done} of {TOTAL_DAYS} days read
          </Text>
          <Text className="text-[15px] text-muted-foreground">
            {today ? `Next: Day ${today.day}` : "The whole Bible, finished"}
          </Text>
        </View>
      </View>

      {today ? (
        <View className="mt-group gap-item rounded-card bg-card p-inset">
          <Serif className="text-[22px]">Day {today.day}</Serif>
          <View className="gap-stack">
            {today.readings.map((reading) => (
              <View key={reading.book} className="flex-row items-baseline justify-between gap-item">
                <Text className="flex-1 text-[17px] text-foreground">
                  {reading.book} {reading.chapters}
                </Text>
                <Text className="text-[15px] font-bold text-muted-foreground">
                  {reading.bookTigrinya} {reading.chapters}
                </Text>
              </View>
            ))}
          </View>
          <Button onPress={() => mark(today.day)} className="mt-inline min-h-[52px]">
            {`Mark Day ${today.day} read`}
          </Button>
        </View>
      ) : (
        <View className="mt-group items-start gap-item rounded-card bg-card p-inset">
          <SymbolView {...symbolProps("star.fill")} size={34} tintColor={gold} />
          <Serif className="text-[22px] leading-[28px]">You read the Bible in 90 days</Serif>
          <Button variant="tinted" onPress={startOver}>
            Start a new cycle
          </Button>
        </View>
      )}

      <Serif className="mt-group text-[22px]">All 90 days</Serif>
    </View>
  );

  const renderDay = ({ item }: { item: ReadingDay }) => {
    const read = tracker.completed[item.day] === true;
    return (
      <View className="flex-row items-center">
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: read }}
          accessibilityLabel={`Day ${item.day} read`}
          onPress={() => mark(item.day)}
          className="min-h-[56px] min-w-[48px] items-start justify-center active:opacity-60"
        >
          <View
            className="h-[28px] w-[28px] items-center justify-center rounded-full"
            style={read ? { backgroundColor: gold } : { borderWidth: 1.5, borderColor: colors.mutedForeground }}
          >
            {read ? <SymbolView {...symbolProps("checkmark")} size={16} tintColor={colors.background} /> : null}
          </View>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Open Day ${item.day}`}
          onPress={() => router.push({ pathname: "/day/[day]", params: { day: String(item.day) } })}
          className="min-h-[56px] flex-1 flex-row items-center gap-item py-stack active:opacity-60"
        >
          <View className="flex-1 gap-[2px]">
            <Text className="text-[17px] font-semibold text-foreground">Day {item.day}</Text>
            <Text className="text-[15px] text-muted-foreground">
              {item.readings.map((r) => `${r.book} ${r.chapters}`).join(", ")}
            </Text>
          </View>
          {tracker.notes[item.day] ? <SymbolView {...symbolProps("note.text")} size={16} tintColor={colors.mutedForeground} /> : null}
          <SymbolView {...symbolProps("chevron.right")} size={16} tintColor={colors.mutedForeground} />
        </Pressable>
      </View>
    );
  };

  return (
    <FlatList
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32, paddingHorizontal: 20 }]}
      data={readingPlan}
      keyExtractor={(item) => String(item.day)}
      renderItem={renderDay}
      ItemSeparatorComponent={() => <View className="ml-[48px] h-hairline bg-border" />}
      ListHeaderComponent={header}
      initialNumToRender={14}
    />
  );
}
