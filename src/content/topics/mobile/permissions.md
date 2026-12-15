---
title: 'Permissions'
summary: 'Permissions let the app use sensitive features such as camera, location or contacts. Ask late, ask for the minimum, and handle a "no" gracefully.'
resources:
  - type: docs
    title: 'Android permissions'
    url: https://developer.android.com/guide/topics/permissions/overview
  - type: docs
    title: 'Human Interface Guidelines'
    url: https://developer.apple.com/design/human-interface-guidelines/
---

## Earn the trust

```kotlin
// Ask for a permission only when the user needs the feature, and explain why.

// Android (Compose + Accompanist or the Activity Result API)
val launcher = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
    if (granted) openCamera() else showHowToEnableInSettings()
}
Button(onClick = { launcher.launch(Manifest.permission.CAMERA) }) { Text("Scan code") }
// Also declare it in AndroidManifest.xml: <uses-permission android:name="android.permission.CAMERA" />

// iOS: add the reason text in Info.plist (NSCameraUsageDescription), then
// AVCaptureDevice.requestAccess(for: .video) { granted in ... }

// Flow
// 1. Check the current status   2. If needed, show your own short explanation
// 3. Ask the system prompt      4. If denied: the feature degrades gracefully
// 5. If "don't ask again": explain and link to the app settings

// Prefer less access: photo picker instead of full gallery, approximate location when enough,
// foreground-only location unless background is truly required.
```

```figure
type: flow
caption: "A good permission flow."
items:
  - label: "User taps the feature"
    note: "The need is clear."
    icon: user
  - label: "Short explanation"
    note: "Why you need it."
    icon: file
  - label: "System prompt"
    note: "Allow or deny."
    icon: phone
  - label: "Handle both answers"
    note: "Never crash on denial."
    icon: check
```

```figure
type: compare
caption: "Ask when?"
columns:
  - title: "At app start"
    items:
      - "Users do not know why"
      - "Many deny"
      - "Hurts trust"
  - title: "At the moment of need"
    items:
      - "Clear reason"
      - "Higher acceptance"
      - "Respectful"
```

## Common mistakes

- Asking for many permissions on the first launch.
- Asking for more than needed, such as exact location for a weather app.
- Leaving the feature broken after a denial, with no explanation.

## Try it yourself

Add a camera feature that works after allow, shows a friendly message after deny, and links to settings after "never ask".
