import { Divider } from "@/components/ui/divider";
import { EditButton } from "@/components/ui/edit-icon";
import { ScreenTitle } from "@/components/ui/screen-title";
import { SectionHeader } from "@/components/ui/section-header";
import { StatusMessage } from "@/components/ui/status-message";
import { useGetActivityById } from "@/data/queries/activities/use-get-activity-by-id";
import { useGetActivityStatistics } from "@/data/queries/activities/use-get-activity-statistics";
import { getFormatedType } from "@/features/activities/lib/get-formated-type";
import { ActivityCompleteButton } from "@/features/activities/ui/activity-complete-button";
import { ActivityScreenDetails } from "@/features/activities/ui/activity-screen-details";
import { ActivityStatistics } from "@/features/activities/ui/activity-statistics";
import { GardenTree } from "@/features/garden/ui/garden-tree";
import { useScreenStyles } from "@/hooks/use-screen-styles";
import { useAppTheme } from "@/theme/theme-provider";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";

export default function ActivityScreen() {
  const { spacing } = useAppTheme();
  const { containerStyles, scrollContentStyles } = useScreenStyles();
  const { id } = useLocalSearchParams();
  const activityId = Number(id);
  const { activity, isActivityLoading, isActivityError } =
    useGetActivityById(activityId);
  const { statistics } = useGetActivityStatistics(activityId);
  const activityType = getFormatedType(activity?.type);

  if (isActivityLoading) {
    return <StatusMessage isLoading />;
  }

  if (isActivityError) {
    return <StatusMessage text="Ошибка при получении активности" />;
  }

  return (
    <View style={containerStyles}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={scrollContentStyles}
        showsVerticalScrollIndicator={false}
      >
        <ScreenTitle
          variant="title"
          withBack
          title={activityType?.label ? activityType.label : ""}
        >
          {!activity?.completedAt ? (
            <EditButton id={activityId} />
          ) : (
            <View style={{ width: 46 }} />
          )}
        </ScreenTitle>
        <ActivityScreenDetails activity={activity} />
        <Divider />
        {activity?.type === "habit" && (
          <View style={{ gap: spacing.xl }}>
            <View style={{ gap: spacing.md }}>
              <SectionHeader title="Статистика" />
              <ActivityStatistics activityId={activityId} />
            </View>
            <View style={{ gap: spacing.md }}>
              <SectionHeader title="Ваше дерево" />
              <GardenTree
                totalCompletions={Number(statistics?.totalCompletions)}
              />
            </View>
          </View>
        )}
      </ScrollView>
      <ActivityCompleteButton activity={activity} activityId={activityId} />
    </View>
  );
}
