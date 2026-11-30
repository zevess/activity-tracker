import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { Collapsible } from "@/components/ui/collapsible";
import { EmptyScreenMessage } from "@/components/ui/empty-screen-message";
import { SectionHeader } from "@/components/ui/section-header";
import { useGetCompletedActivitiesToday } from "@/data/queries/activities/use-get-completed-activities-today";
import { useGetMissedActivities } from "@/data/queries/activities/use-get-missed-activities";
import { useGetUpcomingActivities } from "@/data/queries/activities/use-get-upcoming-activities";
import { getTodayFormated } from "@/utils/date";
import { format } from "date-fns";
import { Link } from "expo-router";
import { View } from "react-native";
import { ActivityCard } from "./activity-card";
import { MissedActivities } from "./missed-activities";

export function ActivitiesSections() {
  const { todayStr } = getTodayFormated();
  const { upcomingActivities } = useGetUpcomingActivities();
  const { missedActivities } = useGetMissedActivities();
  const { completedToday } = useGetCompletedActivitiesToday();

  const todayActivities = upcomingActivities?.filter(
    (activity) => format(activity.nextDueDate, "yyyy-MM-dd") === todayStr,
  );
  const pendingActivities = upcomingActivities?.filter(
    (activity) => format(activity.nextDueDate, "yyyy-MM-dd") !== todayStr,
  );

  if (
    (!todayActivities || todayActivities.length === 0) &&
    (!pendingActivities || pendingActivities.length === 0) &&
    (!completedToday || completedToday.length === 0) &&
    (!missedActivities || missedActivities.length === 0)
  ) {
    return (
      <EmptyScreenMessage
        icon="list-outline"
        title="Список активностей пуст"
        body="Создайте первую привычку или активность, чтобы отслеживать свои дела и прогрессировать 🎯"
      >
        <Link href={"/activity/new"} asChild>
          <Button icon="add" label="Создать" />
        </Link>
      </EmptyScreenMessage>
    );
  }

  return (
    <View style={{ gap: 16 }}>
      <SectionHeader title="Сегодняшние активности" />
      {todayActivities && todayActivities.length > 0 ? (
        todayActivities.map((activity) => (
          <View style={{ gap: 12 }} key={activity.id}>
            <ActivityCard key={activity.id} activity={activity} />
          </View>
        ))
      ) : (
        <AppText
          variant="subtitle"
          tone="muted"
          style={{ textAlign: "center", paddingVertical: "33%" }}
        >
          Нет активностей на сегодня
        </AppText>
      )}
      <Collapsible
        title={`Пропущенные: ${missedActivities?.length}`}
        defaultOpen={missedActivities?.length !== 0}
      >
        {missedActivities && missedActivities.length > 0 ? (
          <MissedActivities missedActivities={missedActivities} />
        ) : (
          <AppText
            variant="subtitle"
            tone="muted"
            style={{ textAlign: "center" }}
          >
            Ничего не пропущено
          </AppText>
        )}
      </Collapsible>

      <Collapsible title="Выполнено сегодня" defaultOpen={false}>
        {completedToday && completedToday.length > 0 ? (
          completedToday.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))
        ) : (
          <AppText
            variant="subtitle"
            tone="muted"
            style={{ textAlign: "center" }}
          >
            Сегодня ничего не выполнено
          </AppText>
        )}
      </Collapsible>
      <Collapsible title="Ближайшие активности" defaultOpen={false}>
        {pendingActivities && pendingActivities.length > 0 ? (
          pendingActivities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))
        ) : (
          <AppText
            variant="subtitle"
            tone="muted"
            style={{ textAlign: "center" }}
          >
            Нет ближайших активностей
          </AppText>
        )}
      </Collapsible>
    </View>
  );
}
