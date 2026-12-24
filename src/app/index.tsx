import { ThemedView } from "@/components/themed-view";
import * as Notifications from "expo-notifications";
import React from "react";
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

const index = () => {
  async function expampleBasic() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Welcome",
        body: "This is your first notification",
        sound: "notification.mp3",
      },
      trigger: null,
    });
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ThemedView style={{ padding: 40 }}>
        <Button title="Send" onPress={expampleBasic} />
      </ThemedView>
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({});
