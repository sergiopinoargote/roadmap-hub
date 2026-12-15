---
title: "Flutter"
summary: 'Flutter costruisce app iOS, Android, web e desktop da un''unica codebase Dart. Disegna i propri widget, così la UI appare uguale ovunque.'
---

## Tutto è un widget

```dart
// Flutter: everything is a widget; written in Dart
import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});
  @override
  Widget build(BuildContext context) =>
      MaterialApp(theme: ThemeData(useMaterial3: true), home: const CounterPage());
}

class CounterPage extends StatefulWidget {
  const CounterPage({super.key});
  @override
  State<CounterPage> createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  int _count = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Counter')),
      body: Center(child: Text('You tapped $_count times')),
      floatingActionButton: FloatingActionButton(
        onPressed: () => setState(() => _count++),    // setState -> rebuild
        child: const Icon(Icons.add),
      ),
    );
  }
}
// Hot reload: save the file and see the change in under a second.
```

```figure
type: layers
caption: "Idee principali."
items:
  - label: "Widget"
    note: "Piccoli blocchi, annidati."
    icon: box
  - label: "Stateless e stateful"
    note: "UI fissa o mutevole."
    icon: gear
  - label: "setState"
    note: "Aggiorna e ricostruisce."
    icon: code
  - label: "Hot reload"
    note: "Vedi le modifiche subito."
    icon: check
```

```figure
type: compare
caption: "Flutter o React Native?"
columns:
  - title: "Flutter"
    items:
      - "Rendering proprio, stesso aspetto ovunque"
      - "Linguaggio Dart"
      - "Ottimo per design personalizzati"
  - title: "React Native"
    items:
      - "Componenti nativi"
      - "JavaScript e React"
      - "Ottimo per team web"
```

## Errori comuni

- Creare widget enormi in un solo file. Dividili.
- Mettere tutta la logica in `setState` nelle app grandi. Usa uno strumento di stato come Riverpod o Bloc.
- Dimenticare i costruttori `const`, che risparmiano lavoro di ricostruzione.

## Provalo tu stesso

Esegui l'app contatore, poi aggiungi un secondo pulsante che diminuisce il conteggio.
