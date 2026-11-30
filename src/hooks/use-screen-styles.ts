import { useAppTheme } from "@/theme/theme-provider";
import { StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useScreenStyles(contentStyle?: StyleProp<ViewStyle>) {
  const { colors, spacing } = useAppTheme();
  const insets = useSafeAreaInsets();
  const FOOTER_HEIGHT = 80;
  const baseContentStyles = [
    {
      flexGrow: 1,
      gap: spacing.lg,
      padding: spacing.xl,
      paddingTop: Math.max(insets.top + spacing.md, spacing.xl),
      paddingBottom: Math.max(insets.bottom + spacing.xl, spacing.xl),
    },
    contentStyle,
  ];
  const containerStyles = [
    {
      flex: 1,
      paddingHorizontal: spacing.xl,
      paddingTop: Math.max(insets.top + spacing.md, spacing.xl),
    },
    contentStyle,
  ];

  const scrollContentStyles = {
    flexGrow: 1,
    gap: spacing.lg,
    paddingBottom: insets.bottom + FOOTER_HEIGHT + spacing.lg,
  };
  return {
    baseContentStyles,
    containerStyles,
    scrollContentStyles,
    colors,
    spacing,
    insets,
  };
}
