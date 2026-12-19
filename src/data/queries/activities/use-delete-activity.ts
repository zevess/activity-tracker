// import { activityRepository } from "@/data/repositories/activity-repository";
import { activityService } from "@/data/service/activity-service";
import { appToast } from "@/lib/toast/app-toast";
import { cancelActivityNotifications } from "@/utils/schedule-notifications";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";

export function useDeleteActivity() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const {
    mutate: deleteActivity,
    isPending: isActivityDeleting,
    isError: isActivityDeletingError,
  } = useMutation({
    mutationKey: ["delete activity"],
    mutationFn: (id: number) => activityService.delete(id),
    onSuccess: async (_, id) => {
      await cancelActivityNotifications(id);
      queryClient.invalidateQueries({ queryKey: ["get activities"] });
      queryClient.invalidateQueries({ queryKey: ["get garden"] });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.navigate("/activities");
      appToast.success("Активность удалена");
    },
    onError: (error) => {
      console.error(error);
      appToast.error("Ошибка при удалении");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    },
  });
  return { deleteActivity, isActivityDeletingError, isActivityDeleting };
}
