import { useScreenStyles } from "@/hooks/use-screen-styles";
import { ScrollView, StyleProp, View, ViewStyle } from "react-native";

type ScreenProps = {
  children: React.ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
  scroll?: boolean;
};

export function Screen({ children, contentStyle, scroll = true }: ScreenProps) {
  const { baseContentStyles, colors, insets } = useScreenStyles(contentStyle);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        // paddingTop: insets.top,
        // paddingBottom: insets.bottom,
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
