import { AppText } from "@/components/ui/app-text";
import { Screen } from "@/components/ui/screen";
import { useGetSettings } from "@/data/queries/settings/use-get-settings";
import { UserSettingsForm } from "@/features/settings/ui/user-settings-form";
import { useRouter } from "expo-router";
import { useEffect } from "react";

export default function WelcomeScreen() {
  const router = useRouter();
  const { settings, isSettingsError, isSettingsLoaded, isSettingsLoading } =
    useGetSettings();

  useEffect(() => {
    if (isSettingsLoaded && settings && settings?.name !== "") {
      router.replace("/");
    }
  }, [settings, isSettingsLoaded]);

  return (
    <Screen>
      <AppText
        style={{ paddingBottom: "25%", paddingTop: "25%" }}
        variant="hero"
      >
        Приветствую!
      </AppText>
      <UserSettingsForm
        userName={settings?.name}
        onSuccess={() => router.replace("/")}
        style={{ flex: 1 }}
      />
    </Screen>
  );
}
