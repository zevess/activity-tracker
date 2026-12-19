import { activityService } from "@/data/service/activity-service";
import { useQuery } from "@tanstack/react-query";

export function useGetActivityById(id: number) {
  const {
    data: activity,
    isLoading: isActivityLoading,
    isSuccess: isActivityLoaded,
    isError: isActivityError,
  } = useQuery({
    queryKey: ["get activity by id", id],
    queryFn: () => activityService.getById(id),
    refetchOnMount: true,
  });
  return {
    activity,
    isActivityLoading,
    isActivityLoaded,
    isActivityError,
  };
}
