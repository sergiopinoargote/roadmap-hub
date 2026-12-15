---
title: "Flutter"
summary: 'Flutter crea apps iOS, Android, web y escritorio desde una sola base de código Dart. Dibuja sus propios widgets, así la UI se ve igual en todas partes.'
---

## Todo es un widget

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
caption: "Ideas principales."
items:
  - label: "Widgets"
    note: "Bloques pequeños, anidados."
    icon: box
  - label: "Stateless y stateful"
    note: "UI fija o cambiante."
    icon: gear
  - label: "setState"
    note: "Actualiza y reconstruye."
    icon: code
  - label: "Hot reload"
    note: "Ve los cambios al instante."
    icon: check
```

```figure
type: compare
caption: "¿Flutter o React Native?"
columns:
  - title: "Flutter"
    items:
      - "Renderizado propio, mismo aspecto en todos lados"
      - "Lenguaje Dart"
      - "Genial para diseños personalizados"
  - title: "React Native"
    items:
      - "Componentes nativos"
      - "JavaScript y React"
      - "Genial para equipos web"
```

## Errores comunes

- Crear widgets enormes en un solo archivo. Divídelos.
- Poner toda la lógica en `setState` en apps grandes. Usa una herramienta de estado como Riverpod o Bloc.
- Olvidar los constructores `const`, que ahorran trabajo de reconstrucción.

## Pruébalo tú mismo

Ejecuta la app del contador y luego añade un segundo botón que reduzca la cuenta.
