import { Text, type TextProps } from "react-native";

import { serif } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** The church's lettering: Playfair Display, as on its posters and leaflet. */
export function Serif({ className, style, weight = "bold", ...props }: TextProps & { weight?: keyof typeof serif }) {
  return <Text className={cn("text-foreground", className)} style={[{ fontFamily: serif[weight] }, style]} {...props} />;
}
