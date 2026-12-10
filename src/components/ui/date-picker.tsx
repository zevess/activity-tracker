import { useAppTheme } from "@/theme/theme-provider";
import { DatePicker } from "@quidone/react-native-wheel-picker";
import { format } from "date-fns";
import { View } from "react-native";
import { AppText } from "./app-text";

export type DatePickerProps = {
  label?: string;
  error?: string;
  value: string;
  onChange: (date: string) => void;
};

export function DatePickerWrapper({
  label,
  error,
  value,
  onChange,
}: DatePickerProps) {
  const { colors, spacing, radius } = useAppTheme();
  const formatedDate = format(value, "dd.MM.yyyy");

  return (
    <View style={{ gap: spacing.sm }}>
      <View style={{ flexDirection: "row", gap: spacing.sm }}>
        {label && (
          <AppText variant="caption">
            {label}: {formatedDate}
          </AppText>
        )}
        {error && (
          <AppText variant="caption" tone="danger">
            {error}
          </AppText>
        )}
      </View>

      <View
        style={{
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.surface,
          borderRadius: radius.md,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        <DatePicker
          locale="ru"
          date={value}
          onDateChanged={({ date }) => onChange(date)}
          itemTextStyle={{
            color: colors.text,
          }}
        />
      </View>
    </View>
  );
}
