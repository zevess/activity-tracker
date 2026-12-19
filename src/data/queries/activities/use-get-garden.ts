import { activityService } from "@/data/service/activity-service";
import { useQuery } from "@tanstack/react-query";

export function useGetGarden() {
  const {
    data: garden,
    isLoading: isGardenLoading,
    isError: isGardenError,
    isSuccess: isGardenSuccess,
  } = useQuery({
    queryKey: ["get garden"],
    queryFn: () => activityService.getGarden(),
  });
  return {
    garden,
    isGardenError,
    isGardenSuccess,
    isGardenLoading,
  };
}
