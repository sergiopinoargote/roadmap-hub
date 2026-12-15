---
title: 'Publishing to the stores'
summary: 'Releasing an app means signing it, testing with beta users, passing store review and rolling out in stages while watching for problems.'
resources:
  - type: docs
    title: 'Publish on Google Play'
    url: https://developer.android.com/studio/publish
  - type: docs
    title: 'App Store review guidelines'
    url: https://developer.apple.com/app-store/review/guidelines/
---

## Ship in steps

```text
Releasing a mobile app

BEFORE
[ ] Version name (1.4.0) and build number (23) increased
[ ] Release build tested on real devices, both old and new OS
[ ] Crash reporting and analytics on; no debug logs; no test keys
[ ] Privacy details complete (what data you collect, why), privacy policy URL
[ ] Screenshots, description, age rating, support contact ready

ANDROID (Google Play)
  Build an App Bundle (.aab), sign it (Play App Signing keeps the key safe)
  Testing tracks: internal -> closed -> open -> production
  Staged rollout: release to 5% -> 20% -> 100% while watching crashes

iOS (App Store)
  Archive in Xcode -> upload to App Store Connect -> TestFlight beta testers
  Submit for review (usually 1 to 2 days; rejections happen: read the reason, fix, resubmit)
  Phased release: roll out over 7 days

AFTER
- Watch crash-free rate, ratings and reviews; answer reviews
- Have a hotfix plan: you cannot force a fix instantly (review time), so
  use remote config / feature flags to switch off a broken feature
- Keep the signing keys and store accounts safe, with 2-factor authentication
```

```figure
type: flow
caption: "Release path."
items:
  - label: "Build and sign"
    note: "Release version."
    icon: gear
  - label: "Beta test"
    note: "TestFlight or Play tracks."
    icon: user
  - label: "Store review"
    note: "Fix and resubmit if rejected."
    icon: check
  - label: "Staged rollout"
    note: "5%, 20%, 100%."
    icon: cloud
  - label: "Monitor"
    note: "Crashes and reviews."
    icon: warning
```

```figure
type: compare
caption: "Web or mobile fixes?"
columns:
  - title: "Web"
    items:
      - "Deploy and users get it now"
      - "Instant rollback"
      - "No store review"
  - title: "Mobile"
    items:
      - "Review time and slow updates"
      - "Old versions stay in use"
      - "Use feature flags for safety"
```

## Common mistakes

- Releasing to everyone at once.
- Forgetting the privacy details and policy, which causes rejection.
- Losing the signing key or the store account access.

## Try it yourself

Upload a build to TestFlight or an internal Play track and install it on a real device from the store.
