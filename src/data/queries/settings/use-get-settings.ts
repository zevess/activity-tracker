import { settingsService } from "@/data/service/settings-service";
import { useQuery } from "@tanstack/react-query";

export function useGetSettings() {
  const {
    data: settings,
    isLoading: isSettingsLoading,
    isSuccess: isSettingsLoaded,
    isError: isSettingsError,
  } = useQuery({
    queryKey: ["get all settings"],
    queryFn: () => settingsService.getSettings(),
    staleTime: 1000 * 60 * 60,
  });
  return {
    settings,
    isSettingsLoading,
    isSettingsLoaded,
    isSettingsError,
  };
}
