// import { activityRepository } from "@/data/repositories/activity-repository";
import { activityService } from "@/data/service/activity-service";
import { useQuery } from "@tanstack/react-query";

export function useGetActivities() {
  const {
    data: activities,
    isLoading: isActivitiesLoading,
    isSuccess: isActivitiesLoaded,
    isError: isActivitiesError,
  } = useQuery({
    queryKey: ["get activities"],
    queryFn: () => activityService.getAllUncompleted(),
  });
  return {
    activities,
    isActivitiesLoading,
    isActivitiesLoaded,
    isActivitiesError,
  };
}
