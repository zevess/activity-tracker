import { Priority } from "@/data/types/activities.types";
import { useAppTheme } from "@/theme/theme-provider";
import { View } from "react-native";
import { AppText } from "../../../components/ui/app-text";
import { getFormatedPriority } from "../lib/get-formated-priority";

type PriorityChipProps = {
  value: Priority;
  size?: "sm" | "md" | "lg";
};

export function PriorityChip({ value, size = "sm" }: PriorityChipProps) {
  const { spacing, radius, colors } = useAppTheme();
  const formatedPriority = getFormatedPriority(value);

  const chipIconSize =
    size === "md" ? spacing.xl : size === "lg" ? spacing.xxl : spacing.lg;
  const chipTextSize =
    size === "md" ? "body" : size === "lg" ? "subtitle" : "caption";
  const chipColor =
    value === "high"
      ? colors.dangerBright
      : value === "medium"
        ? colors.infoSoft
        : colors.successSoft;

  return (
    <View
      style={{
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: spacing.sm,
        paddingHorizontal: spacing.md,
        gap: spacing.md,
        backgroundColor: chipColor,
        borderRadius: radius.xl,
      }}
    >
      <AppText variant={chipTextSize}>{formatedPriority?.label}</AppText>
    </View>
  );
}
