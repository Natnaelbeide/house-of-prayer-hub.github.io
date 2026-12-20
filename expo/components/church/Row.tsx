import { SymbolView } from "expo-symbols";
import type { SFSymbol } from "expo-symbols";
import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";

import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

interface RowProps {
  symbol?: SFSymbol;
  title: string;
  detail?: string | null;
  detailTi?: string | null;
  trailing?: ReactNode;
  onPress?: () => void;
  last?: boolean;
  accessibilityLabel?: string;
}

/** One line of a list on the ground: a mark, a title with what explains it, and where it leads. */
export function Row({ symbol, title, detail, detailTi, trailing, onPress, last, accessibilityLabel }: RowProps) {
  const colors = useThemeColors();
  const body = (
    <View className="min-h-[60px] flex-row items-center gap-item py-item">
      {symbol ? (
        <View className="w-[28px] items-center">
          <SymbolView {...symbolProps(symbol)} size={22} tintColor={colors.primary} />
        </View>
      ) : null}
      <View className="flex-1 gap-[2px]">
        <Text className="text-[17px] font-semibold text-foreground">{title}</Text>
        {detailTi ? <Text className="text-[15px] font-bold text-foreground">{detailTi}</Text> : null}
        {detail ? <Text className="text-[15px] text-muted-foreground">{detail}</Text> : null}
      </View>
      {trailing}
      {onPress ? <SymbolView {...symbolProps("chevron.right")} size={16} tintColor={colors.mutedForeground} /> : null}
    </View>
  );
  return (
    <View>
      {onPress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel ?? title}
          onPress={onPress}
          className="active:opacity-60"
        >
          {body}
        </Pressable>
      ) : (
        body
      )}
      {last ? null : <View className="h-hairline bg-border" style={{ marginLeft: symbol ? 40 : 0 }} />}
    </View>
  );
}
