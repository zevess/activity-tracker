import { useScreenStyles } from "@/hooks/use-screen-styles";
import { ScrollView, StyleProp, View, ViewStyle } from "react-native";

type ScreenProps = {
  children: React.ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
  scroll?: boolean;
  includeFooterHeight?: boolean;
};

export function Screen({
  children,
  contentStyle,
  scroll = true,
  includeFooterHeight = true,
}: ScreenProps) {
  const { baseContentStyles, colors, insets } = useScreenStyles(
    contentStyle,
    includeFooterHeight,
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}
    >
      {scroll ? (
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          showsVerticalScrollIndicator={false}
          style={{ flex: 1 }}
          contentContainerStyle={baseContentStyles}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, ...baseContentStyles]}>{children}</View>
      )}
    </View>
  );
}
