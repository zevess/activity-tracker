import { AppText } from "@/components/ui/app-text";
import { Dropdown, DropdownOption } from "@/components/ui/dropdown";
import { Screen } from "@/components/ui/screen";
import { ScreenTitle } from "@/components/ui/screen-title";
import { useGetUserProfile } from "@/data/queries/user/use-get-user-profile";
import { SettingsOption } from "@/features/settings/ui/settings-option";
import { UserSettingsForm } from "@/features/user/ui/user-settings-form";
import { ThemeMode, useAppTheme } from "@/theme/theme-provider";
import { useRouter } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

const THEME_OPTIONS: DropdownOption<ThemeMode>[] = [
  {
    label: "Системная",
    value: "system",
  },
  {
    label: "Светлая",
    value: "light",
  },
  {
    label: "Тёмная",
    value: "dark",
  },
];

export default function SettingsScreen() {
  const router = useRouter();
  const { profile } = useGetUserProfile();
  const { colors, radius, spacing, mode, setMode } = useAppTheme();
  const [isNameChanging, setIsNameChanging] = useState(false);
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
      </View>
    </Screen>
  );
}
