import { ScrollView, Text, View } from "react-native";

import { Row } from "@/components/church/Row";
import { Serif } from "@/components/church/Serif";
import { Button } from "@/components/ui/Button";
import { church } from "@/lib/church";
import { isWeekly, useChurchFeed } from "@/lib/feed";
import { clockLabel, WEEKDAY_NAMES } from "@/lib/gathering";
import { readable } from "@/lib/layout";
import { openExternal, openPage } from "@/lib/open";
import { useTabInsets } from "@/lib/tab-insets";

export default function VisitScreen() {
  const insets = useTabInsets();
  const feed = useChurchFeed();
  const weekly = (feed.data?.announcements ?? []).filter(isWeekly);
  const links = feed.data?.links;

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32, paddingHorizontal: 20 }]}
    >
      <Serif className="text-[34px] leading-[42px]">Visit</Serif>

      <View className="mt-inset gap-inline">
        <Text selectable className="text-[22px] font-semibold text-foreground">
          {church.street}
        </Text>
        <Text selectable className="text-[17px] text-muted-foreground">
          {church.city}
        </Text>
      </View>
      {weekly.length > 0 ? (
        <View className="mt-item gap-inline">
          {weekly.map((item) => (
            <Text key={item.id} className="text-[15px] text-muted-foreground">
              {WEEKDAY_NAMES[item.weekday]} {clockLabel(item.startMinutes)} · {item.title}
            </Text>
          ))}
        </View>
      ) : null}
      <Button className="mt-inset min-h-[52px]" onPress={() => openExternal(church.directionsUrl)}>
        Get directions
      </Button>

      <Serif className="mt-group text-[22px]">Give</Serif>
      <View className="mt-stack">
        {["Zelle", "Cash App"].map((method, i) => (
          <Row
            key={method}
            symbol="heart"
            title={method}
            trailing={
              <Text selectable className="text-[17px] font-semibold text-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                {church.givingNumber}
              </Text>
            }
            last={i === 1}
          />
        ))}
      </View>

      <Serif className="mt-group text-[22px]">Follow</Serif>
      <View className="mt-stack">
        {church.social.map((item) => (
          <Row key={item.id} symbol={item.symbol} title={item.label} detail={item.detail} onPress={() => openExternal(item.url)} />
        ))}
        <Row symbol="envelope" title="Email the church" detail={church.email} onPress={() => openExternal(`mailto:${church.email}`)} last={!links} />
        {links ? (
          <>
            <Row symbol="book" title="Children and youth Bible lessons" onPress={() => openPage(links.bibleLessons)} />
            <Row symbol="globe" title="Church website" onPress={() => openPage(links.website)} last />
          </>
        ) : null}
      </View>
    </ScrollView>
  );
}
