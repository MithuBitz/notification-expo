import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { usePushNotification } from "@/hooks/use-push-notification";
import React from "react";
import { Alert, Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// shortcut: sends from the app for testing, move to a backend to notify other users
async function sendTestPush(token: string) {
  try {
    const response = await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: token,
        title: "Hello!",
        body: "This is a push notification",
        sound: "default",
        data: { from: "push screen" },
      }),
    });
    // Expo can answer 200 and still report an error inside the body.
    const { data, errors } = await response.json();
    const problem = errors?.[0]?.message ?? (data?.status === "error" && data.message);
    if (problem) Alert.alert("Push failed", problem);
  } catch (e) {
    Alert.alert("Push failed", String(e));
  }
}

export default function Push() {
  const { token, error, lastNotification } = usePushNotification();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ThemedView style={{ padding: 40, gap: 16 }}>
        <ThemedText selectable>
          {error ?? token ?? "Getting push token..."}
        </ThemedText>

        <Button
          title="Send test push"
          disabled={!token}
          onPress={() => token && sendTestPush(token)}
        />

        {lastNotification && (
          <ThemedText>
            Last received: {lastNotification.request.content.title} -{" "}
            {lastNotification.request.content.body}
          </ThemedText>
        )}
      </ThemedView>
    </SafeAreaView>
  );
}
