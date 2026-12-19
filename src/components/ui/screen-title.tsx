import { StyleProp, View, ViewStyle } from "react-native";
import { AppText } from "./app-text";
import { BackButton } from "./back-button";

type ScreenTitleProps = {
  title: string;
  withBack?: boolean;
  variant?: "hero" | "title";
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

export function ScreenTitle({
  title,
  withBack = false,
  variant = "hero",
  style,
  children,
}: ScreenTitleProps) {
  return (
    <View
      style={[
        {
          flexDirection: "row",
          justifyContent: children ? "space-between" : "flex-start",
          alignItems: "center",
          gap: children ? 0 : 24,
        },
        style,
      ]}
    >
      {withBack && <BackButton />}
      <AppText style={{ flexShrink: 1 }} variant={variant}>
        {title}
      </AppText>
      {children}
    </View>
  );
}
