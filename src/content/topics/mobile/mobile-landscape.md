---
title: 'The mobile landscape'
summary: 'Most apps target two platforms, Android and iOS. Each has its own language, tools, design rules and store.'
resources:
  - type: docs
    title: 'Android developer courses'
    url: https://developer.android.com/courses
  - type: docs
    title: 'Apple developer tutorials'
    url: https://developer.apple.com/tutorials/swiftui
---

## Two worlds

```text
Android vs iOS at a glance

                 Android                         iOS
Language         Kotlin (also Java)              Swift (also Objective-C)
UI toolkit       Jetpack Compose, XML views      SwiftUI, UIKit
IDE              Android Studio (any OS)         Xcode (Mac only)
Store            Google Play                     App Store
Review           Mostly automated, fast          Human review, stricter
Design           Material Design                 Human Interface Guidelines
Devices          Thousands of models/sizes       A small set of iPhones/iPads
Updates          Many old OS versions in use     Most users on recent versions

Choose where to start by asking:
  1. Where are my users? (check market and your own audience)
  2. What do I have? (a Mac is needed for iOS builds)
  3. Do I need both from day one? -> consider cross-platform (next lessons)
```

```figure
type: compare
caption: "Android and iOS."
columns:
  - title: "Android"
    items:
      - "Kotlin and Jetpack Compose"
      - "Android Studio, any computer"
      - "Many device sizes and OS versions"
  - title: "iOS"
    items:
      - "Swift and SwiftUI"
      - "Xcode, needs a Mac"
      - "Fewer devices, stricter review"
```

```figure
type: flow
caption: "Choosing a start."
items:
  - label: "Know your users"
    note: "Which platform do they use?"
    icon: user
  - label: "Check your tools"
    note: "Is a Mac available?"
    icon: gear
  - label: "Pick native or cross"
    note: "Next lessons."
    icon: code
  - label: "Ship a small first version"
    note: "Learn from real use."
    icon: check
```

## Common mistakes

- Building both platforms before proving anyone wants the app.
- Ignoring each platform's design habits, such as back navigation.
- Forgetting store review time in the schedule.

## Try it yourself

Open the Play Store and App Store pages of an app you like and compare how each platform presents it.
