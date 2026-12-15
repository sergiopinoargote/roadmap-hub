---
title: "Navigazione"
summary: 'La navigazione è il modo in cui gli utenti si spostano tra le schermate. La maggior parte delle app combina uno stack (approfondire), tab (sezioni principali) e modali (compiti brevi).'
---

## Una pila di schermate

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
caption: "Uno stack."
items:
  - label: "Lista"
    note: "Inizio."
    icon: phone
  - label: "Dettaglio"
    note: "Messo sopra."
    icon: phone
  - label: "Modifica"
    note: "Messo ancora sopra."
    icon: phone
  - label: "Indietro"
    note: "Toglie una schermata."
    icon: check
```

```figure
type: layers
caption: "Schemi."
items:
  - label: "Stack"
    note: "Andare più a fondo, tornare."
    icon: box
  - label: "Tab"
    note: "Sezioni principali, da 3 a 5."
    icon: phone
  - label: "Drawer"
    note: "Molte sezioni."
    icon: file
  - label: "Modale"
    note: "Un compito mirato."
    icon: warning
  - label: "Deep link"
    note: "Aprire una schermata da fuori."
    icon: globe
```

## Errori comuni

- Passare oggetti interi tra schermate. Passa un id e carica i dati.
- Un comportamento indietro personalizzato che contrasta con il gesto di sistema.
- Troppe tab o funzioni principali nascoste.

## Provalo tu stesso

Costruisci una schermata di lista che apre un dettaglio con un id e supporta un deep link verso di essa.
