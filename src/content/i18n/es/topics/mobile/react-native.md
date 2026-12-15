---
title: "React Native"
summary: 'React Native te permite crear apps iOS y Android con JavaScript y React. Tus componentes se convierten en vistas nativas reales.'
---

## React para teléfonos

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
caption: "Cómo funciona."
items:
  - label: "Tu código React"
    note: "Componentes, estado, hooks."
    icon: code
  - label: "React Native"
    note: "Conecta con la plataforma."
    icon: gear
  - label: "Vistas nativas"
    note: "Botones y listas reales."
    icon: phone
```

```figure
type: compare
caption: "¿React web o React Native?"
columns:
  - title: "React para web"
    items:
      - "Renderiza elementos HTML"
      - "Estilos con CSS"
      - "Corre en el navegador"
  - title: "React Native"
    items:
      - "Renderiza componentes nativos como View y Text"
      - "StyleSheet, flexbox"
      - "Corre en el teléfono"
```

**Expo** es la forma más fácil de empezar: al principio no necesitas Xcode ni Android Studio, y trae módulos listos para cámara, archivos y más.

## Errores comunes

- Usar `ScrollView` para listas largas en vez de `FlatList`.
- Usar etiquetas web como `div` o `span`. Usa `View` y `Text`.
- No probar pronto en un dispositivo real y en ambas plataformas.

## Pruébalo tú mismo

Crea una app con Expo, ejecuta el código de arriba en tu teléfono y añade un botón para borrar un elemento.
