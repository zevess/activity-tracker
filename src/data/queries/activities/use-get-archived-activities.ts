import { activityService } from "@/data/service/activity-service";
import { useQuery } from "@tanstack/react-query";

export function useGetArchivedActivities() {
  const {
    data: archivedActivities,
    isLoading: isArchivedLoading,
    isSuccess: isArchivedLoaded,
    isError: isArchivedError,
  } = useQuery({
    queryKey: ["get archived activities"],
    queryFn: () => activityService.getArchived(),
  });
  return {
    archivedActivities,
    isArchivedLoading,
    isArchivedLoaded,
    isArchivedError,
  };
}
