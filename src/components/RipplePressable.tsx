import {
  Pressable as NativePressable,
  Platform,
  StyleSheet,
} from "react-native";
import type { ComponentProps } from "react";
import { useColorScheme } from "@/hooks/use-color-scheme";

type Props = ComponentProps<typeof NativePressable>;

export function RipplePressable({ style, ...props }: Props) {
  const colorScheme = useColorScheme();

  return (
    <NativePressable
      {...props}
      android_ripple={{
        color:
          colorScheme === "dark"
            ? "rgba(255, 255, 255, 0.28)"
            : "rgba(0, 0, 0, 0.14)",
        borderless: false,
      }}
      style={(state) => [
        styles.base,
        typeof style === "function" ? style(state) : style,
        Platform.OS !== "android" && state.pressed && styles.pressed,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: "hidden",
  },
  pressed: {
    opacity: 0.72,
  },
});
