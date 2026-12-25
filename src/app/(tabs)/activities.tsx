import { AppBottomSheetModal } from "@/components/ui/app-bottom-sheet-modal";
import { AppText } from "@/components/ui/app-text";
import { EmptyScreenMessage } from "@/components/ui/empty-screen-message";
import { IconButton } from "@/components/ui/icon-button";
import { Screen } from "@/components/ui/screen";
import { ScreenTitle } from "@/components/ui/screen-title";
import { StatusMessage } from "@/components/ui/status-message";
import { useGetActivities } from "@/data/queries/activities/use-get-activities";
import { useSortedActivities } from "@/data/queries/activities/use-sorted-activities";
import { useGetSettings } from "@/data/queries/settings/use-get-settings";
import { ActivitiesList } from "@/features/activities/ui/activities-list";
import { SortSelector } from "@/features/activities/ui/sort-selector";
import { useAppTheme } from "@/theme/theme-provider";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { Link } from "expo-router";
import { useCallback, useRef } from "react";
import { View } from "react-native";

export default function ActivitiesScreen() {
  const { spacing, colors } = useAppTheme();
  const {
    activities,
    isActivitiesLoading,
    isActivitiesLoaded,
    isActivitiesError,
  } = useGetActivities();
  const { settings } = useGetSettings();
  const { sortedActivities, sortStrategy, setSortStrategy, strategies } =
    useSortedActivities(activities);

  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  if (isActivitiesLoading) {
    return <StatusMessage isLoading />;
  }

  if (isActivitiesError) {
    return <StatusMessage text="Ошибка при получении активностей" />;
  }

  return (
    <Screen>
      <ScreenTitle title="Активности">
        <View style={{ flexDirection: "row", gap: spacing.lg }}>
          <IconButton
            onPress={handlePresentModalPress}
            name="swap-vertical"
            variant="primary"
          />
          <Link href={"/activity/new"} asChild>
            <IconButton name="add" variant="primary" />
          </Link>
        </View>
      </ScreenTitle>
      {!activities ||
        (activities.length === 0 && (
          <EmptyScreenMessage
            icon="list-outline"
            title="Список активностей пуст"
            body="Создайте привычку или активность, чтобы отслеживать свои дела и прогрессировать 🎯"
          />
        ))}
      <AppBottomSheetModal sheetRef={bottomSheetModalRef}>
        <SortSelector
          strategies={strategies}
          currentStrategy={sortStrategy}
          onStrategyChange={(strategy) => {
            setSortStrategy(strategy);
            bottomSheetModalRef.current?.dismiss();
          }}
        />
      </AppBottomSheetModal>
      <AppText variant="caption" tone="muted">
        {sortStrategy.name}
      </AppText>
      <ActivitiesList
        activities={sortedActivities}
        isGrouped={settings?.groupActivities}
      />
    </Screen>
  );
}
