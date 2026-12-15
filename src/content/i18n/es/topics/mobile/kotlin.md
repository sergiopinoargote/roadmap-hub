---
title: "Kotlin"
summary: 'Kotlin es el lenguaje principal de Android. Es corto, legible y seguro ante nulos, con corrutinas para trabajo asíncrono.'
---

## Moderno y seguro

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
caption: "Qué hace agradable a Kotlin."
items:
  - label: "Seguridad ante nulos"
    note: "`String?` frente a `String`."
    icon: lock
  - label: "Data classes"
    note: "Modelos en una línea."
    icon: box
  - label: "Lambdas y colecciones"
    note: "filter, map."
    icon: code
  - label: "Corrutinas"
    note: "Código asíncrono simple."
    icon: gear
```

```figure
type: compare
caption: "¿val o var?"
columns:
  - title: "val"
    items:
      - "No se puede reasignar"
      - "Más seguro y legible"
      - "Úsalo por defecto"
  - title: "var"
    items:
      - "Puede cambiar"
      - "Necesario para estado cambiante"
      - "Úsalo solo si hace falta"
```

## Errores comunes

- Usar `!!` para forzar un valor, lo que puede caer con NullPointerException.
- Ejecutar trabajo largo en el hilo principal, lo que congela la pantalla.
- Usar `var` en todas partes en vez de `val`.

## Pruébalo tú mismo

Abre el Kotlin Playground en tu navegador y reescribe un bucle usando `filter` y `map`.
