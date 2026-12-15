---
title: "React Native"
summary: 'React Native permette di costruire app iOS e Android con JavaScript e React. I tuoi componenti diventano viste native reali.'
---

## React per telefoni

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
caption: "Come funziona."
items:
  - label: "Il tuo codice React"
    note: "Componenti, stato, hook."
    icon: code
  - label: "React Native"
    note: "Fa da ponte con la piattaforma."
    icon: gear
  - label: "Viste native"
    note: "Pulsanti e liste reali."
    icon: phone
```

```figure
type: compare
caption: "React web o React Native?"
columns:
  - title: "React per il web"
    items:
      - "Renderizza elementi HTML"
      - "Stili con CSS"
      - "Gira nel browser"
  - title: "React Native"
    items:
      - "Renderizza componenti nativi come View e Text"
      - "StyleSheet, flexbox"
      - "Gira sul telefono"
```

**Expo** è il modo più facile per iniziare: all'inizio non servono Xcode né Android Studio, e ha moduli pronti per fotocamera, file e altro.

## Errori comuni

- Usare `ScrollView` per liste lunghe invece di `FlatList`.
- Usare tag web come `div` o `span`. Usa `View` e `Text`.
- Non testare presto su un dispositivo reale e su entrambe le piattaforme.

## Provalo tu stesso

Crea un'app Expo, esegui il codice qui sopra sul telefono e aggiungi un pulsante per eliminare un elemento.
