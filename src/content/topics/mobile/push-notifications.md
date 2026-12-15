---
title: 'Push notifications'
summary: 'Push notifications let your server reach a user even when the app is closed. Ask permission with care, send only useful messages, and open the right screen on tap.'
resources:
  - type: docs
    title: 'Firebase Cloud Messaging'
    url: https://firebase.google.com/docs/cloud-messaging
  - type: docs
    title: 'Human Interface Guidelines'
    url: https://developer.apple.com/design/human-interface-guidelines/
---

## A message from your server to a phone

```javascript
Push notifications

  Your server  --->  FCM (Android, and iOS via APNs)  --->  the user's phone

Flow
1. App asks permission (iOS always, Android 13+), then gets a device TOKEN
2. App sends the token to YOUR server and keeps it updated (tokens change)
3. Server sends a message to FCM/APNs with that token
4. The phone shows it, even if the app is closed

// Android: get the token
FirebaseMessaging.getInstance().token.addOnSuccessListener { token -> api.saveToken(token) }

// Server (Node, firebase-admin)
await admin.messaging().send({
  token,
  notification: { title: "Order shipped", body: "Your order #4412 is on its way" },
  data: { screen: "order", id: "4412" }          // open the right screen on tap
});

Good practice
- Send only useful, timely messages. Let users choose topics.
- Never put secrets or private details in the text (lock screens show them).
- Remove invalid tokens when the service reports them.
- Notification channels (Android) let users mute one type, not all.
```

```figure
type: flow
caption: "Path of a push."
items:
  - label: "Your server"
    note: "Decides to notify."
    icon: server
  - label: "FCM or APNs"
    note: "Platform push service."
    icon: cloud
  - label: "The phone"
    note: "Shows it."
    icon: phone
  - label: "User taps"
    note: "Opens the right screen."
    icon: check
```

```figure
type: layers
caption: "Rules for good pushes."
items:
  - label: "Value"
    note: "Useful and timely."
    icon: check
  - label: "Control"
    note: "Topics and mute."
    icon: gear
  - label: "Privacy"
    note: "No secrets in the text."
    icon: lock
  - label: "Hygiene"
    note: "Remove old tokens."
    icon: database
```

## Common mistakes

- Asking for notification permission on first launch with no context.
- Sending too many messages, so users turn them off or uninstall.
- Sensitive details visible on the lock screen.

## Try it yourself

Send a test push from the Firebase console to your device and make the tap open a specific screen.
