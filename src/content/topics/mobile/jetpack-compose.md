---
title: 'Jetpack Compose'
summary: 'Jetpack Compose is the modern way to build Android screens. You describe the UI as functions of state, and it redraws when the state changes.'
resources:
  - type: docs
    title: 'Jetpack Compose'
    url: https://developer.android.com/compose
  - type: docs
    title: 'Android developer courses'
    url: https://developer.android.com/courses
---

## UI as code

```kotlin
@Composable
fun CounterScreen() {
    var count by remember { mutableStateOf(0) }      // state: UI redraws when it changes

    Column(
        modifier = Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text("You clicked $count times", style = MaterialTheme.typography.headlineSmall)
        Spacer(Modifier.height(12.dp))
        Button(onClick = { count++ }) { Text("Click me") }
    }
}

// Lists are lazy: only visible items are created
@Composable
fun UserList(users: List<User>, onClick: (User) -> Unit) {
    LazyColumn {
        items(users, key = { it.id }) { user ->
            ListItem(headlineContent = { Text(user.name) },
                     modifier = Modifier.clickable { onClick(user) })
        }
    }
}

// Rule: state flows DOWN (parameters), events flow UP (callbacks)
```

```figure
type: flow
caption: "State drives the screen."
items:
  - label: "State"
    note: "count = 0."
    icon: box
  - label: "UI function"
    note: "Describes the screen."
    icon: code
  - label: "User clicks"
    note: "An event."
    icon: user
  - label: "State changes"
    note: "Screen redraws."
    icon: check
```

```figure
type: layers
caption: "Building blocks."
items:
  - label: "Composables"
    note: "Functions that draw UI."
    icon: code
  - label: "Modifiers"
    note: "Size, padding, click."
    icon: gear
  - label: "Column, Row, Box"
    note: "Layout."
    icon: box
  - label: "LazyColumn"
    note: "Long lists."
    icon: database
```

## Common mistakes

- Keeping state in a variable without `remember`, so it resets on each redraw.
- Doing network calls directly inside a composable. Use a ViewModel.
- Forgetting `key` in lazy lists, causing wrong item reuse.

## Try it yourself

Build a to-do list screen with a text field, an add button and a `LazyColumn`.
