import { AppText } from "@/components/ui/app-text";
import { useAppTheme } from "@/theme/theme-provider";
import { Pressable, View } from "react-native";

export type SettingsOptionType = {
  label: string;
  onPress?: () => void;
  sublabel?: string | null;
  children?: React.ReactNode;
};

export function SettingsOption({
  label,
  onPress,
  sublabel,
  children,
}: SettingsOptionType) {
  const { colors, spacing, radius, motion } = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        {
          gap: spacing.md,
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.xl,
          borderRadius: radius.md,
          width: "100%",
          opacity: pressed && onPress ? motion.opacity.pressed : 1,
          backgroundColor: pressed && onPress ? colors.border : colors.surface,
        },
      ]}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          gap: spacing.md,
        }}
      >
        <View style={{ flex: 1 }}>
          <AppText variant="subtitle">{label}</AppText>
          {sublabel && (
            <AppText variant="caption" tone="muted">
              {sublabel}
            </AppText>
          )}
        </View>
        {children}
      </View>
    </Pressable>
  );
}
