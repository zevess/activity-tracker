import { Divider } from "@/components/ui/divider";
import { EmptyScreenMessage } from "@/components/ui/empty-screen-message";
import { SectionHeader } from "@/components/ui/section-header";
import { StatusMessage } from "@/components/ui/status-message";
import { Activity, getWeight } from "@/data/types/activities.types";
import { View } from "react-native";
import { ActivityCard } from "./activity-card";

type ActivitiesListProps = {
  activities: Activity[];
  isLoading: boolean;
  isError: boolean;
  isUpcoming?: boolean;
  isGrouped?: boolean;
};

export function ActivitiesList({
  activities,
  isLoading,
  isError,
  isUpcoming = false,
  isGrouped,
}: ActivitiesListProps) {
  const oneOffs = activities
    .filter((activity) => activity.type === "one_off")
    .sort((a, b) => getWeight(a.priority) - getWeight(b.priority));
  const habits = activities.filter((acitivity) => acitivity.type === "habit");

  if (isLoading) {
    return <StatusMessage isLoading />;
  }

  if (isError) {
    return <StatusMessage text="Ошибка при получении активностей" />;
  }
  if (!activities || activities.length === 0) {
    return (
      <EmptyScreenMessage
        icon="list-outline"
        title="Список активностей пуст"
        body="Создайте привычку или активность, чтобы отслеживать свои дела и прогрессировать 🎯"
      />
    );
  }

  return (
    <View style={{ gap: 16 }}>
      {isGrouped &&
        activities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      {!isGrouped && habits.length > 0 && (
        <>
          <View style={{ gap: 12 }}>
            <SectionHeader
              title={isUpcoming ? "Ближайшие привычки" : "Привычки"}
            />
            {habits.map((habit) => (
              <ActivityCard key={habit.id} activity={habit} />
            ))}
          </View>
          <Divider />
        </>
      )}
      {!isGrouped && oneOffs.length > 0 && (
        <View style={{ gap: 12 }}>
          <SectionHeader
            title={isUpcoming ? "Ближайшие активности" : "Активности"}
          />
          {oneOffs.map((oneOff) => (
            <ActivityCard key={oneOff.id} activity={oneOff} />
          ))}
        </View>
      )}
    </View>
  );
}
