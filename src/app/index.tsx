import { ThemedView } from "@/components/themed-view";
import * as Notifications from "expo-notifications";
import React, { useEffect } from "react";
import { Button, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const Index = () => {
  // Repeat every 60 seconds
  async function example12_repeat() {
    await Notifications.scheduleNotificationAsync({
      content: { title: "Drink water", body: "Stay hydrated!" },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 5,
        repeats: true, // 🤖🍎  (🍎 requires seconds >= 60 when repeating)
      },
    });
  }

  async function cancelNotification() {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  async function clearAll() {
    await Notifications.dismissAllNotificationsAsync();
  }

  useEffect(() => {
    Notifications.addNotificationResponseReceivedListener((response) => {
      const data = response.notification.request.content.data;
      console.log(data);
    });
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ThemedView style={{ padding: 40 }}>
        <Button title="Send" onPress={example12_repeat} />
        <Button title="Cancel Notification" onPress={cancelNotification} />
        <Button title="Clear All" onPress={clearAll} />
      </ThemedView>
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({});
