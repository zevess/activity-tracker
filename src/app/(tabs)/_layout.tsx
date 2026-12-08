import { tabs } from "@/config/app-tabs.config";
import { useAppTheme } from "@/theme/theme-provider";
import Ionicons from "@expo/vector-icons/Ionicons";
import { NavigationBar } from "expo-navigation-bar";
import { Tabs } from "expo-router";
import { BottomTabBarProps } from "expo-router/build/layouts/TabsClient.js";
import { StatusBar } from "expo-status-bar";
import { Pressable, View } from "react-native";

export default function TabsLayout() {
  const { colors, spacing, resolvedTheme, mode } = useAppTheme();
  const isDark = resolvedTheme === "dark";
  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Tabs
        tabBar={(props) => <GlassTabBar {...props} />}
        backBehavior="initialRoute"
        screenOptions={{
          headerShown: false,
        }}
      >
        {tabs.map(({ name, title, icon }) => (
          <Tabs.Screen
            name={name}
            options={{
              title,
              tabBarIcon: ({ focused }) => (
                <Ionicons
                  name={icon}
                  size={spacing.xl}
                  color={focused ? colors.accent : colors.text}
                />
              ),
            }}
          />
        ))}
      </Tabs>
      <NavigationBar style={isDark ? "light" : "dark"} />
    </>
  );
}

function GlassTabBar({
  state,
  descriptors,
  navigateToTab,
  emitter,
}: BottomTabBarProps) {
  const { colors, resolvedTheme, spacing } = useAppTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        alignItems: "center",
        paddingHorizontal: 24,
        paddingBottom: 16,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-around",
          borderRadius: 999,
          borderWidth: 1,
          paddingHorizontal: 8,
          paddingVertical: 8,
          overflow: "hidden",
          elevation: 6,
          backgroundColor: colors.background,
          borderColor: colors.border,
        }}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = emitter.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          const onLongPress = () => {
            emitter.emit({
              type: "tabLongPress",
              target: route.key,
            });
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              onLongPress={onLongPress}
              style={[
                {
                  width: 56,
                  height: 44,
                  borderRadius: 999,
                  alignItems: "center",
                  justifyContent: "center",
                  marginHorizontal: 4,
                },
                isFocused && {
                  backgroundColor: isDark
                    ? "rgba(255, 255, 255, 0.12)"
                    : "rgba(0, 0, 0, 0.06)",
                },
              ]}
            >
              {options.tabBarIcon?.({
                focused: isFocused,
                color: isFocused ? colors.accent : colors.text,
                size: spacing.xl,
              })}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
