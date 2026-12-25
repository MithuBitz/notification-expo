# Push backend

Sends Expo push notifications. Needs Node 22.12 or newer.

1. `npm install`
2. Copy `.env.example` to `.env` and set `API_KEY`
3. `npm start`

## POST /send

Header: `x-api-key: <API_KEY>`

```json
{
  "tokens": ["ExponentPushToken[xxxx]"],
  "title": "Hello!",
  "body": "This is a push notification",
  "data": { "screen": "home" }
}
```

`data` is optional. The response has one result per token. Delete a token from
your database when its `details.error` is `DeviceNotRegistered`.

Already have a Node backend? Copy only `push.js`, install `expo-server-sdk`, and call `sendPush()`.

Never put `API_KEY` in the mobile app: anyone can extract it. Call `/send` from your server.
