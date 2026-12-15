---
title: "Swift"
summary: 'Swift es el lenguaje principal de las plataformas Apple. Es seguro, rápido y legible, con opcionales que hacen explícitos los valores ausentes.'
---

## Moderno y seguro

```swift
// Swift: the main language for iOS, macOS, watchOS
let name = "Ana"            // let = constant, var = variable
var score = 0

// Optionals: a value that may be missing (like Kotlin's ?)
var nickname: String? = nil
if let nick = nickname { print(nick) } else { print("no nickname") }
let shown = nickname ?? "guest"          // default value
guard let age = Int("42") else { return }   // early exit if missing

// Structs, enums and functions
struct User: Identifiable {
    let id: Int
    var name: String
    var email: String?
}
enum LoadState { case loading, loaded([User]), failed(Error) }

func greet(_ user: User, times: Int = 1) -> String {
    String(repeating: "Hello, \(user.name)! ", count: times)
}

let users = [User(id: 1, name: "Ana"), User(id: 2, name: "Luis", email: "luis@mail.com")]
let names = users.filter { $0.email != nil }.map { $0.name }   // ["Luis"]

// async/await for network and other slow work
func loadUser(id: Int) async throws -> User { try await api.user(id) }
```

```figure
type: layers
caption: "Ideas clave."
items:
  - label: "let y var"
    note: "Constantes y variables."
    icon: box
  - label: "Opcionales"
    note: "Los valores ausentes son explícitos."
    icon: lock
  - label: "Structs y enums"
    note: "Tipos de valor para modelos."
    icon: code
  - label: "async/await"
    note: "Código asíncrono legible."
    icon: gear
```

```figure
type: compare
caption: "¿Struct o class?"
columns:
  - title: "struct"
    items:
      - "Se copia al pasarla"
      - "Más segura, simple"
      - "Opción por defecto"
  - title: "class"
    items:
      - "Referencia compartida"
      - "Necesaria para identidad o herencia"
      - "Úsala cuando haga falta de verdad"
```

## Errores comunes

- Forzar el desempaquetado con `!`, que cae cuando el valor es nil.
- Actualizar la interfaz desde un hilo en segundo plano.
- Usar clases cuando bastaría un struct.

## Pruébalo tú mismo

Crea un Swift Playground en Xcode y modela un struct `Product` con un descuento opcional.
