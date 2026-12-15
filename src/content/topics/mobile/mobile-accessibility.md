---
title: 'Accessibility'
summary: 'Accessible apps work for everyone: screen readers, large text, low vision and motor limits. It also makes your app better for all users.'
resources:
  - type: docs
    title: 'Android accessibility'
    url: https://developer.android.com/guide/topics/ui/accessibility
  - type: docs
    title: 'Apple accessibility'
    url: https://developer.apple.com/accessibility/
---

## Design for all hands, eyes and ears

```kotlin
// Accessibility: everyone can use your app (screen readers, big text, low vision, motor limits)

// Jetpack Compose
Image(painter = painterResource(R.drawable.cart), contentDescription = "Shopping cart, 3 items")
Icon(Icons.Default.Delete, contentDescription = "Delete message")       // never leave it null on actions
// Purely decorative image: Image(..., contentDescription = null)   (contentDescription = null)
IconButton(onClick = {}, modifier = Modifier.size(48.dp)) { ... }         // 48dp touch target
Modifier.semantics { heading() }                                          // mark headings

// SwiftUI
Image(systemName: "trash").accessibilityLabel("Delete message")
Text("Total").accessibilityAddTraits(.isHeader)
Text("Hello").font(.body)                                                  // scales with Dynamic Type

// Checklist
// - Labels on every control and image that matters
// - Text scales to 200% without cutting off
// - Contrast 4.5:1 for text; do not use colour alone (add icon or text)
// - Logical focus order; works with TalkBack / VoiceOver
// - Test: turn on TalkBack or VoiceOver and use your app with the screen off
```

```figure
type: layers
caption: "Main areas."
items:
  - label: "Labels"
    note: "Describe images and buttons."
    icon: file
  - label: "Size"
    note: "Big touch targets and scalable text."
    icon: phone
  - label: "Contrast"
    note: "Readable colours, not colour alone."
    icon: check
  - label: "Order"
    note: "Logical reading order."
    icon: gear
```

```figure
type: flow
caption: "Test it."
items:
  - label: "Turn on TalkBack or VoiceOver"
    note: "Screen reader."
    icon: phone
  - label: "Use your app"
    note: "Eyes closed."
    icon: user
  - label: "Increase text size"
    note: "200%."
    icon: gear
  - label: "Fix what breaks"
    note: "Repeat."
    icon: check
```

## Common mistakes

- Icon buttons without a label, so a screen reader says only "button".
- Text in fixed-size boxes that cut off when enlarged.
- Using only colour, such as red and green, to show status.

## Try it yourself

Turn on TalkBack or VoiceOver and complete the main task of your app without looking at the screen.
