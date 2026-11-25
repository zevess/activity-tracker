import { activityRepository } from "@/data/repositories/activity-repository";
import { useQuery } from "@tanstack/react-query";

export function useGetGarden() {
  const {
    data: garden,
    isLoading: isGardenLoading,
    isError: isGardenError,
    isSuccess: isGardenSuccess,
  } = useQuery({
    queryKey: ["get garden"],
    queryFn: () => activityRepository.getGarden(),
  });
  return {
    garden,
    isGardenError,
    isGardenSuccess,
    isGardenLoading,
  };
}
