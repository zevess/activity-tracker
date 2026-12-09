import { AppText } from "@/components/ui/app-text";
import { Dropdown } from "@/components/ui/dropdown";
import { Screen } from "@/components/ui/screen";
import { ScreenTitle } from "@/components/ui/screen-title";
import { useGetSettings } from "@/data/queries/settings/use-get-settings";
import { useUpdateSettings } from "@/data/queries/settings/use-update-settings";
import { useGetUserProfile } from "@/data/queries/user/use-get-user-profile";
import { SETTINGS_GROUP_OPTIONS } from "@/data/types/settings.types";
import { SettingsOption } from "@/features/settings/ui/settings-option";
import { UserSettingsForm } from "@/features/user/ui/user-settings-form";
import { THEME_OPTIONS, useAppTheme } from "@/theme/theme-provider";
import { useRouter } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

export default function SettingsScreen() {
  const router = useRouter();
  const { profile } = useGetUserProfile();
  const { settings } = useGetSettings();
  const { updateSettings } = useUpdateSettings();
  const { colors, radius, spacing, mode, setMode } = useAppTheme();
  const [isNameChanging, setIsNameChanging] = useState(false);

  function handleGroupChange(value: boolean) {
    updateSettings({
      groupActivities: value,
    });
  }

  return (
    <Screen>
      <ScreenTitle title="Настройки" />
      <View
        style={{
          backgroundColor: colors.surface,
          borderRadius: radius.md,
        }}
      >
        <SettingsOption
          onPress={() => setIsNameChanging(!isNameChanging)}
          label="Имя"
        >
          <AppText tone="muted" variant="subtitle">
            {profile?.name}
          </AppText>
        </SettingsOption>

        {isNameChanging && (
          <UserSettingsForm
            style={{ gap: spacing.sm, padding: spacing.md }}
            userName={profile?.name}
            onSuccess={() => setIsNameChanging(!isNameChanging)}
          />
        )}

        <SettingsOption
          onPress={() => router.navigate("/archive")}
          label="Архив"
        />
        <SettingsOption label="Тема">
          <Dropdown value={mode} data={THEME_OPTIONS} onSelect={setMode} />
        </SettingsOption>
        <SettingsOption label="Группировать активности">
          <Dropdown
            value={settings?.groupActivities}
            data={SETTINGS_GROUP_OPTIONS}
            onSelect={handleGroupChange}
          />
        </SettingsOption>
      </View>
    </Screen>
  );
}
