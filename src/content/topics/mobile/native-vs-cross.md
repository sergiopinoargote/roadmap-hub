---
title: 'Native or cross-platform'
summary: 'Native apps use each platform''s own tools for the best fit. Cross-platform tools share code between both. Choose by team skills, needs and budget.'
resources:
  - type: docs
    title: 'React Native'
    url: https://reactnative.dev/docs/getting-started
  - type: docs
    title: 'Flutter'
    url: https://docs.flutter.dev/
---

## No single right answer

```text
Decision guide

NATIVE (Kotlin + Swift)
  + best performance and newest platform features on day one
  + feels exactly like the platform
  - two codebases, two teams or double the work

CROSS-PLATFORM (React Native, Flutter, Kotlin Multiplatform)
  + one codebase for most screens and logic
  + faster to build and keep in sync
  - sometimes a gap for new OS features or heavy graphics
  - a layer between you and the platform to learn and debug

Ask:
  Team already knows JavaScript/React?   -> React Native
  Want one custom UI everywhere?         -> Flutter (Dart)
  Share logic only, native UI?           -> Kotlin Multiplatform
  Heavy camera, AR, games, system apps?  -> Native
  Small team, tight budget, content app? -> Cross-platform
```

```figure
type: compare
caption: "Native or cross-platform?"
columns:
  - title: "Native"
    items:
      - "Best performance and newest features"
      - "Platform-perfect feel"
      - "Two codebases"
  - title: "Cross-platform"
    items:
      - "One codebase for most code"
      - "Faster and cheaper"
      - "Some limits with new or heavy features"
```

```figure
type: layers
caption: "Main options."
items:
  - label: "React Native"
    note: "JavaScript and React."
    icon: code
  - label: "Flutter"
    note: "Dart, own rendering engine."
    icon: gear
  - label: "Kotlin Multiplatform"
    note: "Share logic, native UI."
    icon: box
  - label: "Native"
    note: "Kotlin and Swift."
    icon: phone
```

## Common mistakes

- Choosing a tool because it is trendy, not because the team can use it.
- Expecting "write once" to mean zero platform-specific work.
- Going native for a simple content app and doubling the cost.

## Try it yourself

Write the five requirements of your app idea and decide which option fits each one.
