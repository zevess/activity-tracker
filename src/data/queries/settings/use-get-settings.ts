import { settingsRepository } from "@/data/repositories/settings-repository";
import { useQuery } from "@tanstack/react-query";

export function useGetSettings() {
  const {
    data: settings,
    isLoading: isSettingsLoading,
    isSuccess: isSettingsLoaded,
    isError: isSettingsError,
  } = useQuery({
    queryKey: ["get all settings"],
    queryFn: () => settingsRepository.getSettings(),
    staleTime: 1000 * 60 * 60,
  });
  return {
    settings,
    isSettingsLoading,
    isSettingsLoaded,
    isSettingsError,
  };
}
