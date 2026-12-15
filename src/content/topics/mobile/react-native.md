---
title: 'React Native'
summary: 'React Native lets you build iOS and Android apps with JavaScript and React. Your components become real native views.'
resources:
  - type: docs
    title: 'React Native'
    url: https://reactnative.dev/docs/getting-started
  - type: docs
    title: 'Expo documentation'
    url: https://docs.expo.dev/
---

## React for phones

```javascript
// React Native: React components that render real native views
import { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';

export default function Todos() {
  const [text, setText] = useState('');
  const [items, setItems] = useState([]);

  const add = () => {
    if (!text.trim()) return;
    setItems([...items, { id: Date.now().toString(), title: text }]);
    setText('');
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} value={text} onChangeText={setText} placeholder="New task" />
      <Button title="Add" onPress={add} />
      <FlatList data={items} keyExtractor={(i) => i.id}
                renderItem={({ item }) => <Text style={styles.row}>{item.title}</Text>} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: { borderWidth: 1, padding: 8, marginBottom: 8 },
  row: { paddingVertical: 8 },
});

// Start: npx create-expo-app my-app && npx expo start   (scan the QR code with your phone)
```

```figure
type: flow
caption: "How it works."
items:
  - label: "Your React code"
    note: "Components, state, hooks."
    icon: code
  - label: "React Native"
    note: "Bridges to the platform."
    icon: gear
  - label: "Native views"
    note: "Real buttons and lists."
    icon: phone
```

```figure
type: compare
caption: "Web React or React Native?"
columns:
  - title: "React for web"
    items:
      - "Renders HTML elements"
      - "CSS styling"
      - "Runs in the browser"
  - title: "React Native"
    items:
      - "Renders native components such as View and Text"
      - "StyleSheet, flexbox"
      - "Runs on the phone"
```

**Expo** is the easiest way to start: no Xcode or Android Studio needed at first, plus a ready set of modules for camera, files and more.

## Common mistakes

- Using `ScrollView` for long lists instead of `FlatList`.
- Using web tags like `div` or `span`. Use `View` and `Text`.
- Not testing on a real device and both platforms early.

## Try it yourself

Create an Expo app, run the code above on your phone, and add a button to delete an item.
