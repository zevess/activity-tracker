import { activityService } from "@/data/service/activity-service";
import { useQuery } from "@tanstack/react-query";

export function useGetGlobalStatistics() {
  const {
    data: globalStats,
    isLoading: isGlobalStatsLoading,
    isSuccess: isGlobalStatsLoaded,
    isError: isGlobalStatsError,
  } = useQuery({
    queryKey: ["get global statistics"],
    queryFn: () => activityService.getGlobalStatistics(),
    staleTime: 1000 * 60 * 60,
  });
  return {
    globalStats,
    isGlobalStatsError,
    isGlobalStatsLoaded,
    isGlobalStatsLoading,
  };
}
