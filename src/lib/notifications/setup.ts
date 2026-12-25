import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// Android needs a channel BEFORE the permission prompt and token.
// The id matches "defaultChannel" in app.json, so pushes land here.
export async function initializePushNotifications() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("local-default", {
      name: "Default",
      importance: Notifications.AndroidImportance.MAX,
    });
  }
}
