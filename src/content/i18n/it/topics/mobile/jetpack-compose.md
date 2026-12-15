---
title: "Jetpack Compose"
summary: 'Jetpack Compose è il modo moderno di costruire schermate Android. Descrivi la UI come funzioni dello stato e si ridisegna quando lo stato cambia.'
---

## La UI come codice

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
caption: "Lo stato guida la schermata."
items:
  - label: "Stato"
    note: "count = 0."
    icon: box
  - label: "Funzione UI"
    note: "Descrive la schermata."
    icon: code
  - label: "L'utente clicca"
    note: "Un evento."
    icon: user
  - label: "Lo stato cambia"
    note: "La schermata si ridisegna."
    icon: check
```

```figure
type: layers
caption: "Elementi costruttivi."
items:
  - label: "Composable"
    note: "Funzioni che disegnano la UI."
    icon: code
  - label: "Modifier"
    note: "Dimensione, padding, clic."
    icon: gear
  - label: "Column, Row, Box"
    note: "Layout."
    icon: box
  - label: "LazyColumn"
    note: "Liste lunghe."
    icon: database
```

## Errori comuni

- Tenere lo stato in una variabile senza `remember`, così si azzera a ogni ridisegno.
- Fare chiamate di rete direttamente in un composable. Usa un ViewModel.
- Dimenticare `key` nelle liste lazy, causando un riuso errato degli elementi.

## Provalo tu stesso

Costruisci una schermata di lista di cose da fare con un campo di testo, un pulsante di aggiunta e una `LazyColumn`.
