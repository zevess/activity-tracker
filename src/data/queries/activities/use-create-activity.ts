// import { activityRepository } from "@/data/repositories/activity-repository";
import { activityService } from "@/data/service/activity-service";
import { CreateActivityInput } from "@/data/types/activities.types";
import { appToast } from "@/lib/toast/app-toast";
import { scheduleActivityNotification } from "@/utils/schedule-notifications";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";

export function useCreateActivity() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { mutate: createActivity } = useMutation({
    mutationKey: ["create activity"],
    mutationFn: (data: CreateActivityInput) => activityService.create(data),
    onSuccess: async (createdActivity) => {
      createdActivity && (await scheduleActivityNotification(createdActivity));
      queryClient.invalidateQueries({ queryKey: ["get activities"] });
      queryClient.invalidateQueries({ queryKey: ["get upcoming activities"] });
      queryClient.invalidateQueries({
        queryKey: ["get completed today activities"],
      });
      queryClient.invalidateQueries({ queryKey: ["get missed activities"] });
      queryClient.invalidateQueries({ queryKey: ["get garden"] });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.navigate("/activities");
      appToast.success("Активность создана");
    },
    onError: (error) => {
      console.error(error);
      appToast.error("Ошибка при создании");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    },
  });
  return { createActivity };
}
