import { EmptyScreenMessage } from "@/components/ui/empty-screen-message";
import { Screen } from "@/components/ui/screen";
import { ScreenTitle } from "@/components/ui/screen-title";
import { StatusMessage } from "@/components/ui/status-message";
import { useGetArchivedActivities } from "@/data/queries/activities/use-get-archived-activities";
import { ActivitiesList } from "@/features/activities/ui/activities-list";

export default function ArchiveScreen() {
  const {
    archivedActivities,
    isArchivedError,
    isArchivedLoaded,
    isArchivedLoading,
  } = useGetArchivedActivities();

  if (isArchivedLoading) {
    return <StatusMessage isLoading />;
  }

  if (isArchivedError) {
    return <StatusMessage text="Ошибка при получении активностей" />;
  }
  if (!archivedActivities || archivedActivities.length === 0) {
    return (
      <EmptyScreenMessage
        icon="list-outline"
        title="Список активностей пуст"
        body="Создайте привычку или активность, чтобы отслеживать свои дела и прогрессировать 🎯"
      />
    );
  }

  return (
    <Screen>
      <ScreenTitle withBack title="Архив" />
      {isArchivedLoaded && <ActivitiesList activities={archivedActivities} />}
    </Screen>
  );
}
