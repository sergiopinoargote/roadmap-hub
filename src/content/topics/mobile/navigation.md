---
title: 'Navigation'
summary: 'Navigation is how users move between screens. Most apps combine a stack (drill down), tabs (main sections) and modals (short tasks).'
resources:
  - type: docs
    title: 'React Navigation'
    url: https://reactnavigation.org/docs/getting-started
  - type: docs
    title: 'Human Interface Guidelines'
    url: https://developer.apple.com/design/human-interface-guidelines/
---

## A stack of screens

```kotlin
// Navigation = the stack of screens. Back goes to the previous one.

// Jetpack Compose (Navigation Compose)
val nav = rememberNavController()
NavHost(nav, startDestination = "list") {
    composable("list") { ListScreen(onOpen = { id -> nav.navigate("detail/$id") }) }
    composable("detail/{id}") { entry ->
        DetailScreen(id = entry.arguments?.getString("id")!!, onBack = { nav.popBackStack() })
    }
}

// SwiftUI
NavigationStack {
    List(items) { item in NavigationLink(item.name, value: item) }
        .navigationDestination(for: Item.self) { DetailView(item: $0) }
}

// React Native (React Navigation)
// <Stack.Navigator><Stack.Screen name="List" component={List} />
//                  <Stack.Screen name="Detail" component={Detail} /></Stack.Navigator>
// navigation.navigate('Detail', { id: 7 })

// Patterns: stack (drill down), tabs (top-level sections), drawer (many sections), modal (a task)
// Deep links: myapp://product/42 opens the right screen from outside the app.
```

```figure
type: flow
caption: "A stack."
items:
  - label: "List"
    note: "Start."
    icon: phone
  - label: "Detail"
    note: "Pushed on top."
    icon: phone
  - label: "Edit"
    note: "Pushed again."
    icon: phone
  - label: "Back"
    note: "Pops one screen."
    icon: check
```

```figure
type: layers
caption: "Patterns."
items:
  - label: "Stack"
    note: "Go deeper, go back."
    icon: box
  - label: "Tabs"
    note: "Top-level sections, 3 to 5."
    icon: phone
  - label: "Drawer"
    note: "Many sections."
    icon: file
  - label: "Modal"
    note: "A focused task."
    icon: warning
  - label: "Deep link"
    note: "Open a screen from outside."
    icon: globe
```

## Common mistakes

- Passing whole objects between screens. Pass an id and load the data.
- Custom back behavior that fights the system gesture.
- Too many tabs or hidden main features.

## Try it yourself

Build a list screen that opens a detail screen with an id, and support a deep link to it.
