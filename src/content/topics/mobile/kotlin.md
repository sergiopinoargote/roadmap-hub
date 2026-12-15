---
title: 'Kotlin'
summary: 'Kotlin is the main language for Android. It is short, readable and null-safe, with coroutines for asynchronous work.'
resources:
  - type: docs
    title: 'Kotlin documentation'
    url: https://kotlinlang.org/docs/getting-started.html
  - type: docs
    title: 'Android developer courses'
    url: https://developer.android.com/courses
---

## Modern and safe

```kotlin
// Kotlin: concise, null-safe, the main language for Android
val name: String = "Ana"           // val = read-only, var = changeable
var count = 0                       // type inferred (Int)

// Null safety: the compiler stops null crashes
var nickname: String? = null        // ? means it may be null
println(nickname?.length)           // safe call: null if nickname is null
println(nickname ?: "no nickname")  // default value (Elvis operator)

// Functions and data classes
fun greet(user: User, times: Int = 1) = "Hello, ${user.name}! ".repeat(times)
data class User(val id: Int, val name: String, val email: String? = null)

val users = listOf(User(1, "Ana"), User(2, "Luis", "luis@mail.com"))
val withEmail = users.filter { it.email != null }.map { it.name }   // ["Luis"]

// Coroutines: async code that reads like normal code
suspend fun loadUser(id: Int): User = api.getUser(id)    // does not block the screen
// viewModelScope.launch { val user = loadUser(1) }
```

```figure
type: layers
caption: "What makes Kotlin nice."
items:
  - label: "Null safety"
    note: "`String?` versus `String`."
    icon: lock
  - label: "Data classes"
    note: "Models in one line."
    icon: box
  - label: "Lambdas and collections"
    note: "filter, map."
    icon: code
  - label: "Coroutines"
    note: "Simple async code."
    icon: gear
```

```figure
type: compare
caption: "val or var?"
columns:
  - title: "val"
    items:
      - "Cannot be reassigned"
      - "Safer and easier to read"
      - "Use by default"
  - title: "var"
    items:
      - "Can change"
      - "Needed for changing state"
      - "Use only when needed"
```

## Common mistakes

- Using `!!` to force a value, which can crash with a NullPointerException.
- Running long work on the main thread, which freezes the screen.
- Using `var` everywhere instead of `val`.

## Try it yourself

Open the Kotlin Playground in your browser and rewrite a loop using `filter` and `map`.
