---
title: 'Crash reporting and analytics'
summary: 'Crash reporting sends you the stack trace and context whenever your app fails on a real phone, so you can fix it fast.'
resources:
  - type: docs
    title: 'Firebase Crashlytics'
    url: https://firebase.google.com/docs/crashlytics
  - type: docs
    title: 'Expo documentation'
    url: https://docs.expo.dev/
---

## See the crashes you cannot reproduce

```kotlin
// Crash reporting: know about problems before the reviews tell you

// Firebase Crashlytics (Android Kotlin)
Firebase.crashlytics.setUserId(hashedUserId)            // never raw email or name
Firebase.crashlytics.setCustomKey("screen", "checkout")
Firebase.crashlytics.log("payment started")             // breadcrumbs before a crash
try { pay() } catch (e: Exception) {
    Firebase.crashlytics.recordException(e)              // non-fatal errors too
    showError()
}

// Sentry (React Native)
// Sentry.init({ dsn: SENTRY_DSN, release: 'app@1.4.0+23', environment: 'production' });
// Sentry.captureException(error);

// Checklist
// - Upload symbol/mapping files (dSYM, ProGuard/R8) so stack traces are readable
// - Tag each report with app version and build number
// - Alert on a new crash or a rising crash-free-users rate (aim for 99%+)
// - Do not send personal data in logs or keys
```

```figure
type: flow
caption: "From crash to fix."
items:
  - label: "User crashes"
    note: "On their device."
    icon: phone
  - label: "SDK uploads report"
    note: "Stack trace and context."
    icon: cloud
  - label: "You get an alert"
    note: "New or rising issue."
    icon: warning
  - label: "Fix and release"
    note: "Check it disappears."
    icon: check
```

```figure
type: layers
caption: "Make reports useful."
items:
  - label: "Symbol files"
    note: "Readable stack traces."
    icon: file
  - label: "Version tags"
    note: "Which build crashed."
    icon: box
  - label: "Breadcrumbs"
    note: "What happened before."
    icon: code
  - label: "Privacy"
    note: "No personal data."
    icon: lock
```

## Common mistakes

- Forgetting to upload mapping or dSYM files, so traces are unreadable.
- Logging user names, emails or tokens.
- Ignoring non-fatal errors that hurt users quietly.

## Try it yourself

Add Crashlytics or Sentry to a test app, force a test crash, and find it in the dashboard.
