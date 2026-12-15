---
title: "Swift"
summary: 'Swift è il linguaggio principale delle piattaforme Apple. È sicuro, veloce e leggibile, con optional che rendono esplicito un valore mancante.'
---

## Moderno e sicuro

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
caption: "Idee chiave."
items:
  - label: "let e var"
    note: "Costanti e variabili."
    icon: box
  - label: "Optional"
    note: "I valori mancanti sono espliciti."
    icon: lock
  - label: "Struct ed enum"
    note: "Tipi valore per i modelli."
    icon: code
  - label: "async/await"
    note: "Codice asincrono leggibile."
    icon: gear
```

```figure
type: compare
caption: "Struct o class?"
columns:
  - title: "struct"
    items:
      - "Copiata quando passata"
      - "Più sicura, semplice"
      - "Scelta predefinita"
  - title: "class"
    items:
      - "Riferimento condiviso"
      - "Necessaria per identità o ereditarietà"
      - "Usala solo quando serve davvero"
```

## Errori comuni

- Forzare l'unwrapping con `!`, che va in crash quando il valore è nil.
- Aggiornare l'interfaccia da un thread in background.
- Usare class quando basterebbe uno struct.

## Provalo tu stesso

Crea uno Swift Playground in Xcode e modella uno struct `Product` con uno sconto opzionale.
