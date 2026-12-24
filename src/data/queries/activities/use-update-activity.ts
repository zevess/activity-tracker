import { activityService } from "@/data/service/activity-service";
import { notificationService } from "@/data/service/notification-service";
import { CreateActivityInput } from "@/data/types/activities.types";
import { appToast } from "@/lib/toast/app-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";

export function useUpdateActivity(id: number) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { mutate: updateActivity, isError: isActivityUpdatingError } =
    useMutation({
      mutationKey: ["update activity"],
      mutationFn: (data: CreateActivityInput) =>
        activityService.update(id, data),
      onSuccess: async (updatedActivity) => {
        updatedActivity &&
          (await notificationService.scheduleActivityNotification(
            updatedActivity,
          ));
        queryClient.invalidateQueries({ queryKey: ["get activities"] });
        queryClient.invalidateQueries({ queryKey: ["get activity by id", id] });
        queryClient.invalidateQueries({ queryKey: ["get garden"] });
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.navigate("/activities");
        appToast.success("Активность изменена");
      },
      onError: (error) => {
        console.error(error);
        appToast.error("Ошибка при изменении");
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      },
    });
  return { updateActivity, isActivityUpdatingError };
}
