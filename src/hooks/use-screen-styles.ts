import { useAppTheme } from "@/theme/theme-provider";
import { StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useScreenStyles(
  contentStyle?: StyleProp<ViewStyle>,
  includeFooterHeight?: boolean,
) {
  const { colors, spacing } = useAppTheme();
  const insets = useSafeAreaInsets();
  const FOOTER_HEIGHT = 80;
  const baseContentStyles = [
    {
      flexGrow: 1,
      gap: spacing.lg,
      padding: spacing.xl,
      paddingBottom: includeFooterHeight
        ? insets.bottom + FOOTER_HEIGHT
        : insets.bottom,
    },
    contentStyle,
  ];
  const containerStyles = [
    {
      flex: 1,
      paddingHorizontal: spacing.xl,
      paddingTop: insets.top,
    },
    contentStyle,
  ];

  const scrollContentStyles = {
    flexGrow: 1,
    gap: spacing.lg,
    paddingBottom: insets.bottom + FOOTER_HEIGHT,
  };
  return {
    baseContentStyles,
    containerStyles,
    scrollContentStyles,
    colors,
    spacing,
    insets,
    FOOTER_HEIGHT,
  };
}
