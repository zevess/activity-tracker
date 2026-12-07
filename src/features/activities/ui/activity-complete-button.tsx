import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { useCompleteActivity } from "@/data/queries/activities/use-complete-activity";
import { useGetActivityStatus } from "@/data/queries/activities/use-get-activity-status";
import { Activity } from "@/data/types/activities.types";
import { useAppTheme } from "@/theme/theme-provider";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { activityCompletionStatus } from "../lib/activity-completion-status";

type ActivityCompleteButtonProps = {
  activity?: Activity | null;
  activityId: number;
};

export function ActivityCompleteButton({
  activity,
  activityId,
}: ActivityCompleteButtonProps) {
  const { spacing, colors, radius, motion } = useAppTheme();
  const insets = useSafeAreaInsets();
  const date = new Date();
  const { activityStatus } = useGetActivityStatus(activityId, date);
  const { completeActivity, isActivityCompleting } = useCompleteActivity();
  const {
    shouldShowArchivedMessage,
    shouldShowCompletedMessage,
    shouldShowCompleteButton,
    shouldShowNotScheduledMessage,
  } = activityCompletionStatus({
    activity,
    activityStatus,
    date,
  });

  function handlePress() {
    if (activity) {
      completeActivity({
        type: activity?.type,
        activityId,
        date,
      });
    }
  }
  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        bottom: 16,
        // bottom: insets.bottom,
        left: 0,
        right: 0,
        paddingHorizontal: spacing.xl,
        paddingBottom: spacing.md,
        alignItems: "center",
        backgroundColor: "transparent",
        pointerEvents: "box-none",
      }}
    >
      {shouldShowCompleteButton && (
        <Button
          disabled={isActivityCompleting}
          loading={isActivityCompleting}
          onPress={handlePress}
          label={"Завершить"}
        />
      )}
      {!shouldShowCompleteButton && (
        <View
          style={{
            width: "100%",
            padding: spacing.md,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderRadius: radius.xl,
            borderColor: colors.border,
            alignItems: "center",
            justifyContent: "center",
            opacity: motion.opacity.pressed,
          }}
        >
          <AppText
            style={{ alignSelf: "center", fontWeight: "900" }}
            tone="muted"
          >
            {shouldShowCompletedMessage && "Выполнено"}
            {shouldShowNotScheduledMessage && "День еще не наступил"}
            {shouldShowArchivedMessage && "Архивировано"}
          </AppText>
        </View>
      )}
    </View>
  );
}
