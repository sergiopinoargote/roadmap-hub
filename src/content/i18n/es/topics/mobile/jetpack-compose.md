---
title: "Jetpack Compose"
summary: 'Jetpack Compose es la forma moderna de construir pantallas Android. Describes la UI como funciones del estado y se redibuja cuando el estado cambia.'
---

## La UI como código

```kotlin
@Composable
fun CounterScreen() {
    var count by remember { mutableStateOf(0) }      // state: UI redraws when it changes

    Column(
        modifier = Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text("You clicked $count times", style = MaterialTheme.typography.headlineSmall)
        Spacer(Modifier.height(12.dp))
        Button(onClick = { count++ }) { Text("Click me") }
    }
}

// Lists are lazy: only visible items are created
@Composable
fun UserList(users: List<User>, onClick: (User) -> Unit) {
    LazyColumn {
        items(users, key = { it.id }) { user ->
            ListItem(headlineContent = { Text(user.name) },
                     modifier = Modifier.clickable { onClick(user) })
        }
    }
}

// Rule: state flows DOWN (parameters), events flow UP (callbacks)
```

```figure
type: flow
caption: "El estado dirige la pantalla."
items:
  - label: "Estado"
    note: "count = 0."
    icon: box
  - label: "Función de UI"
    note: "Describe la pantalla."
    icon: code
  - label: "El usuario hace clic"
    note: "Un evento."
    icon: user
  - label: "El estado cambia"
    note: "La pantalla se redibuja."
    icon: check
```

```figure
type: layers
caption: "Bloques de construcción."
items:
  - label: "Composables"
    note: "Funciones que dibujan UI."
    icon: code
  - label: "Modifiers"
    note: "Tamaño, relleno, clic."
    icon: gear
  - label: "Column, Row, Box"
    note: "Diseño."
    icon: box
  - label: "LazyColumn"
    note: "Listas largas."
    icon: database
```

## Errores comunes

- Guardar estado en una variable sin `remember`, y que se reinicie en cada redibujado.
- Hacer llamadas de red dentro de un composable. Usa un ViewModel.
- Olvidar `key` en listas lazy, causando reutilización incorrecta de ítems.

## Pruébalo tú mismo

Crea una pantalla de lista de tareas con un campo de texto, un botón de añadir y un `LazyColumn`.
