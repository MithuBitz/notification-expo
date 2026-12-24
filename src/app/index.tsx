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
  async function expampleBasic() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Tap to open profile",
        subtitle: "From Mibotech",
        body: "This is your first notification",
        data: {
          screen: "/profile",
          userId: 11,
        },
      },
      trigger: null,
    });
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
        <Button title="Send" onPress={expampleBasic} />
      </ThemedView>
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({});
