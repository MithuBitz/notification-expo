import assert from "node:assert";
import { test } from "node:test";
import { Expo } from "expo-server-sdk";
import { sendPush } from "./push.js";

test("reports a result for every token, even when a chunk fails", async (t) => {
  let calls = 0;
  t.mock.method(Expo.prototype, "sendPushNotificationsAsync", async (chunk) => {
    if (++calls === 2) throw new Error("network down");
    return chunk.map(() => ({ status: "ok", id: "1" }));
  });

  const tokens = Array.from({ length: 150 }, (_, i) => `ExponentPushToken[${i}]`);
  const results = await sendPush(["bad", ...tokens], { title: "Hi", body: "There" });

  assert.equal(results.length, 151);
  assert.equal(results[0].message, "Not an Expo push token");
  assert.equal(results.filter((r) => r.status === "ok").length, 100);
  assert.equal(results.at(-1).message, "network down");
});
