import { tabs } from "@/config/app-tabs.config";
import { useAppTheme } from "@/theme/theme-provider";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabsLayout() {
  const { colors, spacing, resolvedTheme, mode } = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <>
      <StatusBar
        barStyle={
          mode === "light"
            ? "dark-content"
            : mode === "dark"
              ? "light-content"
              : "default"
        }
      />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.accent,
          tabBarInactiveTintColor: colors.text,
          tabBarLabelStyle: {
            fontSize: spacing.md,
          },
          tabBarShowLabel: false,
          tabBarItemStyle: {
            justifyContent: "center",
            alignItems: "center",
          },
          tabBarStyle: {
            height: 50 + insets.bottom,
            paddingBottom: insets.bottom,
            paddingTop: 10,
          },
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
    </>
  );
}
