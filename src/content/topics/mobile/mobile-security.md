---
title: 'Mobile security'
summary: 'A phone app runs on a device the attacker may control. Keep secrets on the server, store tokens safely, use HTTPS, and validate everything server-side.'
resources:
  - type: docs
    title: 'OWASP MAS'
    url: https://mas.owasp.org/
  - type: docs
    title: 'Android developer courses'
    url: https://developer.android.com/courses
---

## Assume the app can be opened

```kotlin
// Mobile security basics (OWASP MASVS ideas)

// 1. Secrets: nothing secret inside the app. An APK or IPA can be unpacked.
//    API keys in the app are public. Keep real secrets on your server.

// 2. Store tokens in the Keystore / Keychain
val prefs = EncryptedSharedPreferences.create(ctx, "secure", masterKey,
    PrefKeyEncryptionScheme.AES256_SIV, PrefValueEncryptionScheme.AES256_GCM)

// 3. Network: HTTPS only. Android: network security config, no cleartext
//    <base-config cleartextTrafficPermitted="false">
//    iOS: App Transport Security stays ON. Optional: certificate pinning for high-risk apps.

// 4. Authentication: short-lived access token + refresh token; biometric to unlock
// 5. Validate everything on the SERVER. The app can be modified by an attacker.
// 6. Release builds: turn off debug logs, enable code shrinking (R8) and obfuscation
// 7. Screens with sensitive data: block screenshots (FLAG_SECURE), hide in app switcher
// 8. Deep links and intents: validate every incoming parameter
// 9. Use Play Integrity / App Attest to check the app is genuine
```

```figure
type: layers
caption: "Protect each area."
items:
  - label: "Secrets"
    note: "Not in the app. On the server."
    icon: lock
  - label: "Storage"
    note: "Keystore and Keychain."
    icon: database
  - label: "Network"
    note: "HTTPS only, optional pinning."
    icon: globe
  - label: "Server"
    note: "Never trust the client."
    icon: server
```

```figure
type: compare
caption: "What the app can and cannot hide."
columns:
  - title: "Cannot hide"
    items:
      - "API keys inside the bundle"
      - "Logic in the code"
      - "Requests it sends"
  - title: "Can protect"
    items:
      - "User tokens in secure storage"
      - "Data in transit with TLS"
      - "Sensitive screens"
```

## Common mistakes

- Hardcoding secret API keys in the app.
- Saving tokens in plain preferences or logs.
- Trusting the app to enforce prices or permissions.

## Try it yourself

Unzip your own APK or IPA and search for strings that look like keys. Then move them to your server.
