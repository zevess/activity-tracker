import { Activity } from "@/data/types/activities.types";
import { useAppTheme } from "@/theme/theme-provider";
import { getConvertedDays, getFormatedDate } from "@/utils/date";
import { getThemeColor } from "@/utils/get-theme-color";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { AppText } from "../../../components/ui/app-text";
import { Card } from "../../../components/ui/card";
import { CategoryChip } from "../../categories/ui/category-chip";
import { PriorityChip } from "./priority-chip";

type ActivityCardProps = {
  activity: Activity;
};

export function ActivityCard({ activity }: ActivityCardProps) {
  const router = useRouter();
  const { colors, spacing, motion, resolvedTheme } = useAppTheme();
  const filteredDays = getConvertedDays(
    Array.isArray(activity.targetDays) ? activity.targetDays : null,
  );
  const formatedDate = getFormatedDate(activity.dueDate ?? "");
  return (
    <Card
      onPress={() =>
        router.navigate({
          pathname: "/activity/[id]",
          params: { id: activity.id },
        })
      }
      style={{
        opacity: activity.isCompletedToday ? 0.6 : 1,
      }}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <AppText variant="subtitle">{activity.title}</AppText>
        {activity.isCompletedToday && (
          <Ionicons
            size={spacing.lg}
            name="checkmark-done"
            color={colors.success}
          />
        )}
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          gap: spacing.sm,
          flexWrap: "wrap",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            gap: spacing.sm,
            alignItems: "center",
          }}
        >
          <AppText variant="body">{activity.reminderTime}</AppText>
          <View
            style={{
              flexDirection: "row",
              gap: spacing.sm,
              alignItems: "center",
            }}
          >
            {filteredDays &&
              filteredDays.length < 7 &&
              filteredDays.map((day) => (
                <AppText tone="muted" key={day.value} variant="caption">
                  {day.label}
                </AppText>
              ))}
            {filteredDays && filteredDays.length == 7 && (
              <AppText tone="muted" variant="caption">
                Ежедневно
              </AppText>
            )}
            {formatedDate && (
              <AppText
                tone={activity.isOverdue ? "danger" : "default"}
                variant="caption"
              >
                {formatedDate}
              </AppText>
            )}
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            flexGrow: 1,
            gap: spacing.sm,
            justifyContent: activity.priority ? "space-between" : "flex-end",
          }}
        >
          {activity.priority && <PriorityChip value={activity.priority} />}
          {activity.category && (
            <CategoryChip
              name={activity.category?.name}
              icon={activity.category?.icon}
              color={getThemeColor(activity.category?.color, resolvedTheme)}
            />
          )}
        </View>
      </View>
    </Card>
  );
}
