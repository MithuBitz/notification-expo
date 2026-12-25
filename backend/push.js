import { Expo } from "expo-server-sdk";

const expo = new Expo({ accessToken: process.env.EXPO_ACCESS_TOKEN || undefined });

// Sends one notification to many devices.
// Returns one result per token: { token, status: "ok" | "error", message?, details? }
// shortcut: "ok" means Expo accepted it, not that it was delivered; check receipts when you need delivery status
export async function sendPush(tokens, { title, body, data }) {
  const valid = tokens.filter((token) => Expo.isExpoPushToken(token));
  const results = tokens
    .filter((token) => !Expo.isExpoPushToken(token))
    .map((token) => ({ token, status: "error", message: "Not an Expo push token" }));

  const messages = valid.map((to) => ({ to, title, body, data, sound: "default" }));

  // Expo limits how many messages fit in one request, so send in chunks.
  for (const chunk of expo.chunkPushNotifications(messages)) {
    try {
      const tickets = await expo.sendPushNotificationsAsync(chunk);
      tickets.forEach((ticket, i) => results.push({ token: chunk[i].to, ...ticket }));
    } catch (e) {
      // One failed chunk must not hide the results of the others.
      chunk.forEach(({ to }) => results.push({ token: to, status: "error", message: e.message }));
    }
  }

  return results;
}
