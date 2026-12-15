---
title: "Navegación"
summary: 'La navegación es cómo los usuarios se mueven entre pantallas. La mayoría de las apps combinan una pila (profundizar), pestañas (secciones principales) y modales (tareas cortas).'
---

## Una pila de pantallas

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
caption: "Una pila."
items:
  - label: "Lista"
    note: "Inicio."
    icon: phone
  - label: "Detalle"
    note: "Se apila encima."
    icon: phone
  - label: "Editar"
    note: "Se apila otra vez."
    icon: phone
  - label: "Atrás"
    note: "Quita una pantalla."
    icon: check
```

```figure
type: layers
caption: "Patrones."
items:
  - label: "Pila"
    note: "Ir más hondo, volver."
    icon: box
  - label: "Pestañas"
    note: "Secciones principales, de 3 a 5."
    icon: phone
  - label: "Menú lateral"
    note: "Muchas secciones."
    icon: file
  - label: "Modal"
    note: "Una tarea concentrada."
    icon: warning
  - label: "Deep link"
    note: "Abrir una pantalla desde fuera."
    icon: globe
```

## Errores comunes

- Pasar objetos completos entre pantallas. Pasa un id y carga los datos.
- Un comportamiento de atrás propio que choca con el gesto del sistema.
- Demasiadas pestañas o funciones principales ocultas.

## Pruébalo tú mismo

Crea una pantalla de lista que abra una de detalle con un id, y soporta un deep link hacia ella.
