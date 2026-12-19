import { activityLogsService } from "@/data/service/activity-logs-service";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";

export function useGetActivityStatus(
  activityId: number,
  date: Date = new Date(),
) {
  const dateStr = format(date, "yyyy-MM-dd");
  const {
    data: activityStatus,
    isLoading: isStatusLoading,
    isSuccess: isStatusLoaded,
    isError: isStatusError,
  } = useQuery({
    queryKey: ["get activity status", activityId, dateStr],
    queryFn: () => activityLogsService.getStatus(activityId, date),
  });
  return {
    activityStatus,
    isStatusLoading,
    isStatusLoaded,
    isStatusError,
  };
}
