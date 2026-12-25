import * as Notifications from "expo-notifications";
import { useEffect, useState } from "react";

import { initializePushNotifications } from "@/lib/notifications/setup";

// Asks for permission and returns this device's Expo push token.
// Call initializePushNotifications() first.
async function registerForPushNotifications() {
  // 1. Ask for permission (no prompt is shown if already granted).
  const { granted } = await Notifications.requestPermissionsAsync();
  if (!granted) throw new Error("Notification permission was not granted");

  // 2. Get the token. It is the "address" of this device.
  const token = await Notifications.getExpoPushTokenAsync();
  return { status: "granted" as const, token: token.data };
}

export function usePushNotification() {
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [lastNotification, setLastNotification] =
    useState<Notifications.Notification | null>(null);

  const register = async () => {
    setIsRegistered(true);
    setError(null);

    try {
      await initializePushNotifications();

      const result = await registerForPushNotifications();

      if (result.status === "granted") {
        setToken(result.token);
        console.log("Push token: ", result.token);
      }
    } catch (e) {
      setIsRegistered(false);
      setError(String(e));
    }
  };

  useEffect(() => {
    register();

    // Runs when a notification arrives while the app is open.
    const subscription =
      Notifications.addNotificationReceivedListener(setLastNotification);
    return () => subscription.remove();
  }, []);

  return {
    token,
    error,
    isRegistered,
    sendingId,
    setSendingId,
    lastNotification,
    register,
  };
}
