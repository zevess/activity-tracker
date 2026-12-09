import { AppToaster } from "@/components/ui/app-toaster";
import { AppProviders } from "@/providers/app-provider";
import { NotificationProvider } from "@/providers/notification-provider";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <NotificationProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <AppProviders>
          <BottomSheetModalProvider>
            <SafeAreaProvider>
              <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1 }}>
                <Stack screenOptions={{ headerShown: false }} />
                <AppToaster />
              </SafeAreaView>
            </SafeAreaProvider>
          </BottomSheetModalProvider>
        </AppProviders>
      </GestureHandlerRootView>
    </NotificationProvider>
  );
}
