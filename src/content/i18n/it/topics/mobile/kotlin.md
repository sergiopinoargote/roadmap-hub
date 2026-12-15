---
title: "Kotlin"
summary: 'Kotlin è il linguaggio principale di Android. È breve, leggibile e sicuro rispetto ai null, con coroutine per il lavoro asincrono.'
---

## Moderno e sicuro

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
caption: "Cosa rende bello Kotlin."
items:
  - label: "Null safety"
    note: "`String?` contro `String`."
    icon: lock
  - label: "Data class"
    note: "Modelli in una riga."
    icon: box
  - label: "Lambda e collezioni"
    note: "filter, map."
    icon: code
  - label: "Coroutine"
    note: "Codice asincrono semplice."
    icon: gear
```

```figure
type: compare
caption: "val o var?"
columns:
  - title: "val"
    items:
      - "Non si può riassegnare"
      - "Più sicuro e leggibile"
      - "Usalo per impostazione predefinita"
  - title: "var"
    items:
      - "Può cambiare"
      - "Necessario per stato mutevole"
      - "Usalo solo se serve"
```

## Errori comuni

- Usare `!!` per forzare un valore, che può andare in crash con NullPointerException.
- Eseguire lavoro lungo sul thread principale, il che blocca lo schermo.
- Usare `var` ovunque invece di `val`.

## Provalo tu stesso

Apri il Kotlin Playground nel browser e riscrivi un ciclo usando `filter` e `map`.
