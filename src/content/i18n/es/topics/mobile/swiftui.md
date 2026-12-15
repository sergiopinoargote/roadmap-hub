---
title: "SwiftUI"
summary: 'SwiftUI es el framework moderno de Apple para construir interfaces en iPhone, iPad, Mac y Watch. Describes la pantalla a partir del estado actual.'
---

## Declara la UI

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
caption: "Del estado a la pantalla."
items:
  - label: "@State"
    note: "Fuente de verdad."
    icon: box
  - label: "body"
    note: "Describe la vista."
    icon: code
  - label: "El usuario toca"
    note: "Una acción."
    icon: user
  - label: "El estado cambia"
    note: "SwiftUI redibuja."
    icon: check
```

```figure
type: layers
caption: "Piezas comunes."
items:
  - label: "VStack, HStack, ZStack"
    note: "Diseño."
    icon: box
  - label: "List y ForEach"
    note: "Colecciones."
    icon: database
  - label: "NavigationStack"
    note: "Moverse entre pantallas."
    icon: browser
  - label: "Modificadores"
    note: ".padding, .font."
    icon: gear
```

## Errores comunes

- Usar `@State` para datos compartidos entre muchas vistas. Usa un modelo observable.
- Trabajo pesado dentro de `body`, que se ejecuta con frecuencia.
- Ignorar las previsualizaciones, que dan respuesta instantánea en Xcode.

## Pruébalo tú mismo

Crea una pantalla de lista con una pantalla de detalle, usando `NavigationStack`, y compruébala en la previsualización de Xcode.
