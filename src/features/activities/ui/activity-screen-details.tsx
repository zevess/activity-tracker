import { AppText } from "@/components/ui/app-text";
import { Activity } from "@/data/types/activities.types";
import { CategoryChip } from "@/features/categories/ui/category-chip";
import { useAppTheme } from "@/theme/theme-provider";
import { getConvertedDays, getFormatedDate } from "@/utils/date";
import { getThemeColor } from "@/utils/get-theme-color";
import { format } from "date-fns";
import { StyleProp, View, ViewStyle } from "react-native";
import { getFormatedPriority } from "../lib/get-formated-priority";
import { PriorityChip } from "./priority-chip";

type ActivityScreenDetailsProps = {
  activity?: Activity | null;
  style?: StyleProp<ViewStyle>;
};

export function ActivityScreenDetails({
  activity,
  style,
}: ActivityScreenDetailsProps) {
  const { spacing, resolvedTheme } = useAppTheme();
  const filteredDays = getConvertedDays(
    Array.isArray(activity?.targetDays) ? activity.targetDays : null,
  );
  const formatedDate = getFormatedDate(activity?.dueDate ?? "");
  const formatedPriority = getFormatedPriority(activity?.priority);
  const formatedCompletedAt =
    activity?.completedAt && format(activity?.completedAt, "dd.MM.yyyy");
  const formatedArchivedAt =
    activity?.archivedAt && format(activity?.archivedAt, "dd.MM.yyyy");
  return (
    <View
      style={{
        gap: spacing.xl,
      }}
    >
      <View style={{ alignItems: "center" }}>
        {activity?.category && (
          <CategoryChip
            size="lg"
            name={activity.category.name}
            icon={activity.category.icon}
            color={getThemeColor(activity.category.color, resolvedTheme)}
          />
        )}
      </View>
      <View
        style={{
          gap: spacing.xl,
        }}
      >
        <AppText variant="hero">{activity?.title}</AppText>
        {activity?.description && (
          <AppText variant="subtitle">{activity?.description}</AppText>
        )}

        {activity?.reminderTime && (
          <View>
            <AppText variant="caption" tone="muted">
              Время
            </AppText>
            <AppText variant="title">{activity?.reminderTime}</AppText>
          </View>
        )}

        {activity?.dueDate && (
          <View>
            <AppText variant="caption" tone="muted">
              Дата
            </AppText>
            <AppText variant="title">{formatedDate}</AppText>
          </View>
        )}

        {activity?.completedAt && (
          <View>
            <AppText variant="caption" tone="muted">
              Выполнено
            </AppText>
            <AppText variant="title">{formatedCompletedAt}</AppText>
          </View>
        )}

        {activity?.archivedAt && (
          <View>
            <AppText variant="caption" tone="muted">
              Архивировано
            </AppText>
            <AppText variant="title">{formatedArchivedAt}</AppText>
          </View>
        )}

        {filteredDays && (
          <View>
            <AppText variant="caption" tone="muted">
              Расписание
            </AppText>
            <View style={{ flexDirection: "row", gap: spacing.md }}>
              {filteredDays.length < 7 &&
                filteredDays.map((day) => (
                  <AppText key={day.value} variant="title">
                    {day.label}
                  </AppText>
                ))}
              {filteredDays && filteredDays.length == 7 && (
                <AppText variant="title">Ежедневно</AppText>
              )}
            </View>
          </View>
        )}
        {activity?.priority && (
          <View style={{ gap: spacing.xs, alignSelf: "flex-start" }}>
            <AppText variant="caption" tone="muted">
              Приоритет
            </AppText>
            <PriorityChip size="lg" value={activity.priority} />
          </View>
        )}
      </View>
    </View>
  );
}
