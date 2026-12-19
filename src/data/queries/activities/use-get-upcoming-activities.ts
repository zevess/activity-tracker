import { activityService } from "@/data/service/activity-service";
import { useQuery } from "@tanstack/react-query";

export function useGetUpcomingActivities(limit: number = 5) {
  const {
    data: upcomingActivities,
    isLoading: isUpcomingLoading,
    isError: isUpcomingError,
    isSuccess: isUpcomingLoaded,
  } = useQuery({
    queryKey: ["get upcoming activities", limit],
    queryFn: () => activityService.getUpcoming(limit),
  });
  return {
    upcomingActivities,
    isUpcomingError,
    isUpcomingLoading,
    isUpcomingLoaded,
  };
}
