import { Button } from "@/components/ui/button";
import { EmptyScreenMessage } from "@/components/ui/empty-screen-message";
import { useGetCompletedActivitiesToday } from "@/data/queries/activities/use-get-completed-activities-today";
import { useGetMissedActivities } from "@/data/queries/activities/use-get-missed-activities";
import { useGetUpcomingActivities } from "@/data/queries/activities/use-get-upcoming-activities";
import { getTodayFormated } from "@/utils/date";
import { format } from "date-fns";
import { Link } from "expo-router";
import { View } from "react-native";
import { ActivitiesCollapsible } from "./activities-collapsible";

export function ActivitiesSections() {
  const { todayStr } = getTodayFormated();
  const { upcomingActivities, isUpcomingLoaded } = useGetUpcomingActivities();
  const { missedActivities, isMissedLoaded } = useGetMissedActivities();
  const { completedToday, isCompletedTodayLoaded } =
    useGetCompletedActivitiesToday();

  const todayActivities = upcomingActivities?.filter(
    (activity) => format(activity.nextDueDate, "yyyy-MM-dd") === todayStr,
  );
  const pendingActivities = upcomingActivities?.filter(
    (activity) => format(activity.nextDueDate, "yyyy-MM-dd") !== todayStr,
  );

  const isLoaded = isUpcomingLoaded && isMissedLoaded && isCompletedTodayLoaded;
  const isEmpty =
    (!todayActivities || todayActivities.length === 0) &&
    (!pendingActivities || pendingActivities.length === 0) &&
    (!completedToday || completedToday.length === 0) &&
    (!missedActivities || missedActivities.length === 0);

  return (
    <View style={{ gap: 16, flex: 1 }}>
      {isLoaded && isEmpty && (
        <EmptyScreenMessage
          icon="list-outline"
          title="Список активностей пуст"
          body="Создайте привычку или активность, чтобы отслеживать свои дела и прогрессировать 🎯"
        >
          <Link href={"/activity/new"} asChild>
            <Button icon="add" label="Создать" />
          </Link>
        </EmptyScreenMessage>
      )}
      {!isEmpty && (
        <View style={{ gap: 16 }}>
          <ActivitiesCollapsible
            title="Сегодняшние активности"
            defaultOpen
            activities={todayActivities ?? []}
            emptyTitle="Нет активностей на сегодня"
          />
          <ActivitiesCollapsible
            title={`Пропущенные: ${missedActivities?.length}`}
            activities={missedActivities ?? []}
            emptyTitle="Нет пропущенных активностей"
            isMissed
          />
          <ActivitiesCollapsible
            title="Выполнено сегодня"
            activities={completedToday ?? []}
            emptyTitle="Нет выполненных активностей"
          />
          <ActivitiesCollapsible
            title="Ближайшие активности"
            activities={upcomingActivities ?? []}
            emptyTitle="Нет ближайших активностей"
          />
        </View>
      )}
    </View>
  );
}
