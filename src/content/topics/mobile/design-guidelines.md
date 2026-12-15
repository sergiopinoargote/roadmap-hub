---
title: 'Platform design guidelines'
summary: 'Apple''s Human Interface Guidelines and Google''s Material Design describe how apps should look and behave. Following them makes your app feel familiar and easy.'
resources:
  - type: docs
    title: 'Human Interface Guidelines'
    url: https://developer.apple.com/design/human-interface-guidelines/
  - type: docs
    title: 'Material Design'
    url: https://m3.material.io/
---

## Familiar beats clever

```text
Platform design: follow the habits users already know

                    iOS (Human Interface Guidelines)      Android (Material Design)
Navigation          Tab bar at the bottom, back swipe      Bottom bar or rail, system Back
Titles              Large title, centered or left          Top app bar
Primary action      Button in nav bar or in content        Floating action button (FAB)
Alerts              Centered alert, action sheets          Dialogs, snackbars
Typography          San Francisco                          Roboto / system font
Icons               SF Symbols                             Material Symbols
Touch target        at least 44 x 44 pt                    at least 48 x 48 dp
Safe areas          Notch and Home indicator               Status and gesture bars

Basics for both
- One clear main action per screen
- Respect Dark Mode and system text size
- Use system components first, custom ones only when needed
- Give feedback for every tap (pressed state, progress, success/error)
```

```figure
type: compare
caption: "HIG or Material?"
columns:
  - title: "Apple HIG"
    items:
      - "Tab bar, back swipe"
      - "San Francisco, SF Symbols"
      - "44 pt touch targets"
  - title: "Material Design"
    items:
      - "Top app bar, FAB, system Back"
      - "Roboto, Material Symbols"
      - "48 dp touch targets"
```

```figure
type: layers
caption: "Shared basics."
items:
  - label: "Clear hierarchy"
    note: "One main action per screen."
    icon: check
  - label: "Touch size"
    note: "Big enough to hit."
    icon: phone
  - label: "Dark mode and text size"
    note: "Respect system settings."
    icon: gear
  - label: "Feedback"
    note: "Show every response."
    icon: warning
```

## Common mistakes

- Copying the iOS look to Android or the reverse without adapting.
- Tiny tap targets and low contrast.
- Custom controls that ignore system conventions.

## Try it yourself

Screenshot the same app on iOS and Android and list three differences in navigation and controls.
