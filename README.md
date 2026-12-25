<div align="center">

<img src="./assets/images/icon.png" width="96" alt="xpo-notification app icon" />

# xpo-notification

**Local and push notifications in Expo, from the first in-app alert to a backend that sends to many devices.**

![Expo SDK 55](https://img.shields.io/badge/Expo-SDK_55-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native 0.83](https://img.shields.io/badge/React_Native-0.83-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express 5](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white)

[Features](#features) · [Branches](#branches) · [How it works](#how-it-works) · [Getting started](#getting-started) · [Backend API](#backend-api)

</div>

---

## Features

| | Feature | What it does |
|---|---|---|
| ⏰ | **Local notifications** | The app schedules a repeating reminder on the device, with no server involved |
| 🧹 | **Cancel and clear** | Stops scheduled reminders, or removes the ones already in the tray |
| 📲 | **Push notifications** | Asks for permission, gets the device's Expo push token and sends a test push |
| 🖥️ | **Push backend** | A small Express API that sends one message to many devices |

The app has two tabs: **Home** for local notifications and **Push** for remote ones.

## Branches

The project was built in three steps. Each branch contains everything from the one before it, so you can check one out to study that stage.

| Branch | Stage | What it adds |
|---|---|---|
| [`local-noti`](https://github.com/MithuBitz/notification-expo/tree/local-noti) | 1. Local | Schedule, repeat, cancel and clear notifications on the device |
| [`push-noti`](https://github.com/MithuBitz/notification-expo/tree/push-noti) | 2. Push | Push tab, Android channel, permission flow and Expo push token |
| [`push-bkend`](https://github.com/MithuBitz/notification-expo/tree/push-bkend) | 3. Backend | Express server with an API key, batched sending and a test |
| [`main`](https://github.com/MithuBitz/notification-expo/tree/main) | Complete | All three stages merged |

## How it works

**Local:** the app hands a notification and a trigger to the phone, and the phone shows it on time.

**Push:** each device has an Expo push token, which acts as its address. Your backend sends a message to that token, and Expo passes it on through Google (FCM) or Apple (APNs).

```mermaid
flowchart LR
    A[Your server] -->|POST /send| B[Push backend]
    B -->|Expo Server SDK| C[Expo Push Service]
    C --> D[FCM]
    C --> E[APNs]
    D --> F[Android device]
    E --> G[iOS device]
```

The **Send test push** button skips the backend and calls Expo directly. It is there for testing only.

## Getting started

### Requirements

- [Bun](https://bun.sh) for the app, and Node.js 22.12 or newer for the backend
- A **development build**: remote push does not work in Expo Go on Android
- **Android:** a Firebase project. **iOS:** a paid Apple Developer account

### 1. Install

```bash
git clone https://github.com/MithuBitz/notification-expo.git
cd notification-expo
bun install
```

### 2. Add your credentials

1. If this is your own copy, set your own `android.package` in `app.json`, remove `extra.eas.projectId`, then run `bunx eas-cli init`.
2. Register the Android package in Firebase and save its `google-services.json` in the project root.
3. Upload your FCM V1 service account key with `bunx eas-cli credentials`.

See Expo's [push setup guide](https://docs.expo.dev/push-notifications/push-notifications-setup/) for the full steps, including iOS.

> [!WARNING]
> Never commit the Firebase service account key or `backend/.env`.

### 3. Build and run

```bash
bunx eas-cli build --profile development --platform android
bunx expo start
```

Install the build on your device, open it, and connect to the dev server. The **Push** tab shows your token once permission is granted.

### 4. Start the backend

```bash
cd backend
npm install
cp .env.example .env   # then set API_KEY to a long random string
npm start
```

It runs on port 3000 unless you set `PORT`.

## Backend API

### `POST /send`

```bash
curl -X POST http://localhost:3000/send \
  -H "Content-Type: application/json" \
  -H "x-api-key: YOUR_API_KEY" \
  -d '{
    "tokens": ["ExponentPushToken[xxxx]"],
    "title": "Hello!",
    "body": "This is a push notification",
    "data": { "screen": "home" }
  }'
```

`data` is optional. The response has one result per token. A status of `ok` means Expo accepted the message, not that it was delivered.

Keep the API key on your server, never in the mobile app. More details are in the [backend README](./backend/README.md).

## Project structure

```text
├── src/
│   ├── app/                    # Screens: Home (index) and Push
│   ├── components/             # Tabs and themed UI
│   ├── hooks/                  # usePushNotification and theme hooks
│   ├── lib/notifications/      # Android notification channel
│   └── constants/              # Colors and fonts
├── backend/
│   ├── server.js               # Express API and API key check
│   ├── push.js                 # Batched sending through Expo
│   └── push.test.js            # Backend test
├── assets/                     # Icons, images and notification sound
├── app.json                    # Expo configuration
└── eas.json                    # EAS build profiles
```

## Commands

| Command | Purpose |
|---|---|
| `bunx expo start` | Start the dev server |
| `bunx expo lint` | Lint the app |
| `bunx tsc --noEmit` | Check types |
| `cd backend && npm test` | Run the backend test |

## Good to know

- **iOS repeat interval:** iOS needs at least 60 seconds for repeating reminders. The Home tab uses 5 seconds, so change `seconds` in `src/app/index.tsx` before testing on iOS.
- **Platforms:** `expo-notifications` supports Android and iOS, not web.
