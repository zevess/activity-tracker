import * as Notifications from "expo-notifications";
import { useRootNavigationState, useRouter } from "expo-router";
import { useEffect, useRef } from "react";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export function NotificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const rootNavigationState = useRootNavigationState();
  const lastNotificationResponse = Notifications.useLastNotificationResponse();
  const handledResponseId = useRef<string | null>(null);

  useEffect(() => {
    Notifications.requestPermissionsAsync();
  }, []);

  useEffect(() => {
    if (!rootNavigationState?.key || !lastNotificationResponse) {
      return;
    }

    const responseId = lastNotificationResponse.notification.request.identifier;
    const actionIdentifier = lastNotificationResponse.actionIdentifier;

    if (
      actionIdentifier === Notifications.DEFAULT_ACTION_IDENTIFIER &&
      handledResponseId.current !== responseId
    ) {
      const activityId =
        lastNotificationResponse.notification.request.content.data?.activityId;

      if (activityId) {
        handledResponseId.current = responseId;

        setTimeout(() => {
          router.push(`/activity/${activityId}`);
        }, 100);
      }
    }
  }, [lastNotificationResponse, rootNavigationState?.key, router]);
  return <>{children}</>;
}
