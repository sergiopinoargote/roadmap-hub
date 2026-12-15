---
title: 'Flutter'
summary: 'Flutter builds iOS, Android, web and desktop apps from one Dart codebase. It draws its own widgets, so the UI looks the same everywhere.'
resources:
  - type: docs
    title: 'Flutter documentation'
    url: https://docs.flutter.dev/
  - type: docs
    title: 'Material Design'
    url: https://m3.material.io/
---

## Everything is a widget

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
caption: "Main ideas."
items:
  - label: "Widgets"
    note: "Small building blocks, nested."
    icon: box
  - label: "Stateless and stateful"
    note: "Fixed or changing UI."
    icon: gear
  - label: "setState"
    note: "Update and rebuild."
    icon: code
  - label: "Hot reload"
    note: "See changes instantly."
    icon: check
```

```figure
type: compare
caption: "Flutter or React Native?"
columns:
  - title: "Flutter"
    items:
      - "Own rendering, same look everywhere"
      - "Dart language"
      - "Great for custom designs"
  - title: "React Native"
    items:
      - "Native components"
      - "JavaScript and React"
      - "Great for web teams"
```

## Common mistakes

- Building huge widgets in one file. Split them.
- Putting all logic in `setState` in big apps. Use a state tool such as Riverpod or Bloc.
- Forgetting `const` constructors, which save rebuild work.

## Try it yourself

Run the counter app, then add a second button that decreases the count.
