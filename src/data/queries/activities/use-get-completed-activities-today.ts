import { activityService } from "@/data/service/activity-service";
import { useQuery } from "@tanstack/react-query";

export function useGetCompletedActivitiesToday() {
  const {
    data: completedToday,
    isLoading: isCompletedTodayLoading,
    isSuccess: isCompletedTodayLoaded,
    isError: isCompletedTodayError,
  } = useQuery({
    queryKey: ["get completed today activities"],
    queryFn: () => activityService.getCompletedToday(),
  });
  return {
    completedToday,
    isCompletedTodayLoading,
    isCompletedTodayLoaded,
    isCompletedTodayError,
  };
}
