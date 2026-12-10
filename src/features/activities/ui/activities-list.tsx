import { Divider } from "@/components/ui/divider";
import { SectionHeader } from "@/components/ui/section-header";
import { Activity, getWeight } from "@/data/types/activities.types";
import { View } from "react-native";
import { ActivityCard } from "./activity-card";

type ActivitiesListProps = {
  activities: Activity[];
  isGrouped?: boolean;
};

export function ActivitiesList({ activities, isGrouped }: ActivitiesListProps) {
  const oneOffs = activities
    .filter((activity) => activity.type === "one_off")
    .sort((a, b) => getWeight(a.priority) - getWeight(b.priority));
  const habits = activities.filter((acitivity) => acitivity.type === "habit");

  return (
    <View style={{ gap: 16 }}>
      {isGrouped &&
        activities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      {!isGrouped && habits.length > 0 && (
        <>
          <View style={{ gap: 12 }}>
            <SectionHeader title={"Привычки"} />
            {habits.map((habit) => (
              <ActivityCard key={habit.id} activity={habit} />
            ))}
          </View>
          <Divider />
        </>
      )}
      {!isGrouped && oneOffs.length > 0 && (
        <View style={{ gap: 12 }}>
          <SectionHeader title={"Активности"} />
          {oneOffs.map((oneOff) => (
            <ActivityCard key={oneOff.id} activity={oneOff} />
          ))}
        </View>
      )}
    </View>
  );
}
