import { useLocalSearchParams } from "expo-router";
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Serif } from "@/components/church/Serif";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { success, tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { readingPlan } from "@/lib/reading-plan";
import { updateTracker, useTracker } from "@/lib/tracker";
import { setNote, toggleDay } from "@/lib/tracker-logic";

export default function DayScreen() {
  const params = useLocalSearchParams<{ day: string }>();
  const insets = useSafeAreaInsets();
  const tracker = useTracker();
  const plan = readingPlan[Number(params.day) - 1];

  if (!plan) {
    return (
      <View className="flex-1 bg-background p-margin">
        <Text className="text-[17px] text-muted-foreground">That day is not part of the 90-day plan.</Text>
      </View>
    );
  }

  const read = tracker.completed[plan.day] === true;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView
        className="flex-1 bg-background"
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[readable, { padding: 20, paddingBottom: insets.bottom + 32 }]}
      >
        <Serif className="text-[34px] leading-[42px]">Day {plan.day}</Serif>
        <View className="mt-inset">
          {plan.readings.map((reading, i) => (
            <View key={reading.book}>
              <View className="min-h-[60px] justify-center gap-[2px] py-stack">
                <Text className="text-[17px] font-semibold text-foreground">
                  {reading.book} {reading.chapters}
                </Text>
                <Text className="text-[15px] font-bold text-muted-foreground">
                  {reading.bookTigrinya} {reading.chapters}
                </Text>
              </View>
              {i < plan.readings.length - 1 ? <View className="h-hairline bg-border" /> : null}
            </View>
          ))}
        </View>

        <Button
          variant={read ? "tinted" : "default"}
          className="mt-inset min-h-[52px]"
          onPress={() => {
            updateTracker((state) => toggleDay(state, plan.day));
            if (read) tick();
            else success();
          }}
        >
          {read ? "Read. Mark as not read" : `Mark Day ${plan.day} read`}
        </Button>

        <Serif className="mt-group text-[22px]">My note</Serif>
        <Input
          className="mt-item min-h-[120px]"
          multiline
          textAlignVertical="top"
          placeholder="What stood out to you today?"
          value={tracker.notes[plan.day] ?? ""}
          onChangeText={(text) => updateTracker((state) => setNote(state, plan.day, text))}
          accessibilityLabel={`Note for Day ${plan.day}`}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
