---
title: "SwiftUI"
summary: 'SwiftUI è il framework moderno di Apple per costruire interfacce su iPhone, iPad, Mac e Watch. Descrivi la schermata a partire dallo stato attuale.'
---

## Dichiara la UI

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
caption: "Dallo stato alla schermata."
items:
  - label: "@State"
    note: "Fonte di verità."
    icon: box
  - label: "body"
    note: "Descrive la vista."
    icon: code
  - label: "L'utente tocca"
    note: "Un'azione."
    icon: user
  - label: "Lo stato cambia"
    note: "SwiftUI ridisegna."
    icon: check
```

```figure
type: layers
caption: "Pezzi comuni."
items:
  - label: "VStack, HStack, ZStack"
    note: "Layout."
    icon: box
  - label: "List e ForEach"
    note: "Collezioni."
    icon: database
  - label: "NavigationStack"
    note: "Spostarsi tra schermate."
    icon: browser
  - label: "Modificatori"
    note: ".padding, .font."
    icon: gear
```

## Errori comuni

- Usare `@State` per dati condivisi tra molte viste. Usa un modello osservabile.
- Lavoro pesante dentro `body`, che gira spesso.
- Ignorare le anteprime, che danno feedback immediato in Xcode.

## Provalo tu stesso

Costruisci una schermata di lista con una schermata di dettaglio, usando `NavigationStack`, e controllala nell'anteprima di Xcode.
