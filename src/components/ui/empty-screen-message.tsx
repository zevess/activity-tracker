import { useAppTheme } from "@/theme/theme-provider";
import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { AppText } from "./app-text";
import { IconName } from "./icon";

type EmptyScreenMessageProps = {
  icon?: IconName;
  title: string;
  body?: string;
  children?: React.ReactNode;
};

export function EmptyScreenMessage({
  title,
  icon,
  body,
  children,
}: EmptyScreenMessageProps) {
  const { spacing, colors } = useAppTheme();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: spacing.xl,
        gap: spacing.md,
      }}
    >
      <Ionicons name={icon} size={64} color={colors.textMuted} />
      <AppText variant="title" style={{ textAlign: "center" }}>
        {title}
      </AppText>
      <AppText variant="body" tone="muted" style={{ textAlign: "center" }}>
        {body}
      </AppText>
      {children}
    </View>
  );
}
