---
title: 'SwiftUI'
summary: 'SwiftUI is Apple''s modern framework for building interfaces on iPhone, iPad, Mac and Watch. You describe the screen from the current state.'
resources:
  - type: docs
    title: 'SwiftUI tutorials'
    url: https://developer.apple.com/tutorials/swiftui
  - type: docs
    title: 'Human Interface Guidelines'
    url: https://developer.apple.com/design/human-interface-guidelines/
---

## Declare the UI

```swift
import SwiftUI

struct CounterView: View {
    @State private var count = 0                       // state: view updates when it changes

    var body: some View {
        VStack(spacing: 12) {
            Text("You tapped \(count) times").font(.title2)
            Button("Tap me") { count += 1 }
                .buttonStyle(.borderedProminent)
        }
        .padding()
    }
}

struct UserListView: View {
    let users: [User]
    var body: some View {
        NavigationStack {
            List(users) { user in                       // User must be Identifiable
                NavigationLink(user.name) { UserDetailView(user: user) }
            }
            .navigationTitle("Users")
        }
    }
}

// Sharing state: @Observable class + @State owner + pass down
@Observable final class CartModel { var items: [Product] = [] }
```

```figure
type: flow
caption: "State to screen."
items:
  - label: "@State"
    note: "Source of truth."
    icon: box
  - label: "body"
    note: "Describes the view."
    icon: code
  - label: "User taps"
    note: "An action."
    icon: user
  - label: "State changes"
    note: "SwiftUI redraws."
    icon: check
```

```figure
type: layers
caption: "Common pieces."
items:
  - label: "VStack, HStack, ZStack"
    note: "Layout."
    icon: box
  - label: "List and ForEach"
    note: "Collections."
    icon: database
  - label: "NavigationStack"
    note: "Move between screens."
    icon: browser
  - label: "Modifiers"
    note: ".padding, .font."
    icon: gear
```

## Common mistakes

- Using `@State` for data shared across many views. Use an observable model.
- Heavy work inside `body`, which runs often.
- Ignoring previews, which give instant feedback in Xcode.

## Try it yourself

Build a list screen with a detail screen, using `NavigationStack`, and check it in the Xcode preview.
