import { Text, View } from "react-native";

import { Button } from "@/components/ui/Button";

/** Placeholder rows in the shape of a list while it loads for the first time. */
export function RowsSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <View className="gap-item" accessibilityLabel="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <View key={i} className="gap-stack py-stack">
          <View className="h-[18px] w-3/5 rounded-control bg-muted" />
          <View className="h-[14px] w-2/5 rounded-control bg-muted" />
        </View>
      ))}
    </View>
  );
}

export function LoadFailed({ what, onRetry }: { what: string; onRetry: () => void }) {
  return (
    <View className="items-start gap-item py-item">
      <Text className="text-[15px] text-muted-foreground">
        {what} could not be loaded. Check your connection and try again.
      </Text>
      <Button variant="tinted" onPress={onRetry}>
        Try again
      </Button>
    </View>
  );
}
