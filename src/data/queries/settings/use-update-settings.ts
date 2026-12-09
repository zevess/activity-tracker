import { settingsRepository } from "@/data/repositories/settings-repository";
import { UpdateSettingsInput } from "@/data/types/settings.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateSettings() {
  const queryClient = useQueryClient();
  const {
    mutate: updateSettings,
    data: settings,
    isError: isUpdateSettingsError,
    isSuccess: isUpdateSettingsSuccess,
    isPending: isUpdateSettinsPending,
  } = useMutation({
    mutationKey: ["update settings"],
    mutationFn: (data: UpdateSettingsInput) =>
      settingsRepository.updateSettings(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["get all settings"],
      });
    },
  });
  return {
    updateSettings,
    isUpdateSettingsError,
    isUpdateSettingsSuccess,
    isUpdateSettinsPending,
  };
}
