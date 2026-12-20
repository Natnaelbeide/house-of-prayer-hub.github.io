import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LoadFailed, RowsSkeleton } from "@/components/church/LoadState";
import { Serif } from "@/components/church/Serif";
import { Button } from "@/components/ui/Button";
import { useChurchFeed } from "@/lib/feed";
import { readable } from "@/lib/layout";
import { openPage } from "@/lib/open";
import { radius } from "@/lib/theme";

export default function AnnouncementScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const feed = useChurchFeed();
  const item = feed.data?.announcements.find((entry) => entry.id === id);
  // Posters are portrait until the image reports its own shape.
  const [aspect, setAspect] = useState(4 / 5);

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, { padding: 20, paddingBottom: insets.bottom + 32 }]}
    >
      {item ? (
        <View className="gap-inset">
          {item.posterUrl ? (
            <Image
              source={{ uri: item.posterUrl }}
              contentFit="contain"
              transition={200}
              accessibilityLabel={`${item.title} poster`}
              onLoad={(event) => setAspect(event.source.width / event.source.height)}
              className="border-hairline border-foreground/10 bg-muted"
              style={{ width: "100%", aspectRatio: aspect, borderRadius: radius.card }}
            />
          ) : null}
          <View className="gap-inline">
            <Serif className="text-[28px] leading-[36px]">{item.title}</Serif>
            {item.titleTi ? <Text className="text-[22px] font-bold leading-[30px] text-foreground">{item.titleTi}</Text> : null}
          </View>
          <View className="gap-inline">
            <Text className="text-[17px] font-semibold text-foreground">{item.date}</Text>
            {item.time ? <Text className="text-[17px] text-foreground">{item.time}</Text> : null}
            {item.location ? <Text className="text-[15px] text-muted-foreground">{item.location}</Text> : null}
          </View>
          <Text className="text-[17px] leading-[24px] text-foreground">{item.description}</Text>
          {item.descriptionTi ? (
            <Text className="text-[17px] font-semibold leading-[26px] text-foreground">{item.descriptionTi}</Text>
          ) : null}
          {item.linkUrl ? (
            <Button className="min-h-[52px]" onPress={() => item.linkUrl && openPage(item.linkUrl)}>
              {item.linkLabel ?? "Learn more"}
            </Button>
          ) : null}
        </View>
      ) : feed.status === "loading" ? (
        <RowsSkeleton rows={4} />
      ) : feed.status === "error" ? (
        <LoadFailed what="This announcement" onRetry={() => void feed.retry()} />
      ) : (
        <Text className="text-[17px] text-muted-foreground">This announcement is no longer listed.</Text>
      )}
    </ScrollView>
  );
}
