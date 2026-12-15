---
title: 'Swift'
summary: 'Swift is the main language for Apple platforms. It is safe, fast and readable, with optionals that make missing values explicit.'
resources:
  - type: docs
    title: 'The Swift book'
    url: https://docs.swift.org/swift-book/
  - type: docs
    title: 'Apple developer tutorials'
    url: https://developer.apple.com/tutorials/swiftui
---

## Modern and safe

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
caption: "Key ideas."
items:
  - label: "let and var"
    note: "Constants and variables."
    icon: box
  - label: "Optionals"
    note: "Missing values are explicit."
    icon: lock
  - label: "Structs and enums"
    note: "Value types for models."
    icon: code
  - label: "async/await"
    note: "Readable async code."
    icon: gear
```

```figure
type: compare
caption: "Struct or class?"
columns:
  - title: "struct"
    items:
      - "Copied when passed around"
      - "Safer, simple"
      - "Default choice"
  - title: "class"
    items:
      - "Shared reference"
      - "Needed for identity or inheritance"
      - "Use when really needed"
```

## Common mistakes

- Force unwrapping with `!`, which crashes when the value is nil.
- Updating the interface from a background thread.
- Using classes when a struct would do.

## Try it yourself

Create a Swift Playground in Xcode and model a `Product` struct with an optional discount.
