import { StatusMessage } from "@/components/ui/status-message";
import { useGetSettings } from "@/data/queries/settings/use-get-settings";
import { useRouter } from "expo-router";
import { useEffect } from "react";

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { settings, isSettingsLoaded, isSettingsError, isSettingsLoading } =
    useGetSettings();

  useEffect(() => {
    if (isSettingsLoading) return;
    if (
      isSettingsLoaded &&
      (!settings || !settings.name || settings.name === "")
    ) {
      router.replace("/welcome");
    }
  }, [settings, isSettingsLoaded, isSettingsLoading, router]);
  if (isSettingsLoading) {
    return <StatusMessage isLoading />;
  }

  return <>{children}</>;
}
