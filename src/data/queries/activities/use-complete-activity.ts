import { activityService } from "@/data/service/activity-service";
import { notificationService } from "@/data/service/notification-service";
import { ActivityType } from "@/data/types/activities.types";
import { appToast } from "@/lib/toast/app-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";

export function useCompleteActivity() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const {
    mutate: completeActivity,
    isPending: isActivityCompleting,
    isError: isCompleteError,
  } = useMutation({
    mutationKey: ["mark activity"],
    mutationFn: async ({
      type,
      activityId,
      date = new Date(),
    }: {
      type: ActivityType;
      activityId: number;
      date?: Date;
    }) => {
      if (type === "task") {
        activityService.completeTask(activityId);
      }
      activityService.completeHabit(activityId, date);
    },
    onSuccess: async (_, { activityId, date, type }) => {
      if (type === "task") {
        await notificationService.cancelActivityNotifications(activityId);
      }
      const dateStr = format(date ?? new Date(), "yyyy-MM-dd");
      queryClient.invalidateQueries({
        queryKey: ["get activity status", activityId, dateStr],
      });
      queryClient.invalidateQueries({ queryKey: ["get activities"] });
      queryClient.invalidateQueries({ queryKey: ["get upcoming activities"] });
      queryClient.invalidateQueries({
        queryKey: ["get completed today activities"],
      });
      queryClient.invalidateQueries({ queryKey: ["get missed activities"] });
      queryClient.invalidateQueries({ queryKey: ["get global statistics"] });
      queryClient.invalidateQueries({ queryKey: ["get garden"] });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      router.back();
      appToast.success("Активность выполнена");
    },
    onError: (error) => {
      console.error(error);
      appToast.error("Ошибка при выполнении");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    },
  });
  return { completeActivity, isActivityCompleting, isCompleteError };
}
