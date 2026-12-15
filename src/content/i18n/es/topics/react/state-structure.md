---
title: "Estructurar el estado"
summary: 'Un buen estado es pequeño y tiene una única fuente de verdad. Guarda lo mínimo y calcula todo lo demás durante el render.'
---

## Mantén el estado mínimo

Cuantos más sitios guarden el mismo dato, más fácil es que se contradigan. Guarda cada dato una sola vez.

```jsx
// Avoid: duplicated data that can get out of sync
const [items, setItems] = useState([...]);
const [selectedItem, setSelectedItem] = useState(items[0]);   // a copy!

// Better: store only the id, find the object when rendering
const [items, setItems] = useState([...]);
const [selectedId, setSelectedId] = useState(items[0].id);
const selectedItem = items.find((i) => i.id === selectedId);

// Avoid: values you can calculate
const [firstName, setFirstName] = useState('');
const [lastName, setLastName] = useState('');
const [fullName, setFullName] = useState('');   // redundant

// Better
const fullName = firstName + ' ' + lastName;
```

```figure
type: layers
caption: "Reglas para estructurar el estado."
items:
  - label: "Sin duplicados"
    note: "Guarda un id, no una copia."
    icon: box
  - label: "Sin valores calculados"
    note: "Calcúlalos durante el render."
    icon: code
  - label: "Agrupa valores relacionados"
    note: "Un objeto para valores que cambian juntos."
    icon: database
  - label: "Evita el anidamiento profundo"
    note: "Los datos planos son más fáciles de actualizar."
    icon: gear
```

```figure
type: compare
caption: "¿Qué estado es mejor?"
columns:
  - title: "Estado desordenado"
    items:
      - "isLoading, isError e isSuccess juntos"
      - "Combinaciones imposibles"
      - "Muchos sitios que actualizar"
  - title: "Estado limpio"
    items:
      - "status: \"loading\" | \"error\" | \"success\""
      - "Solo valores válidos"
      - "Un solo sitio que actualizar"
```

## Errores comunes

- Copiar props al estado, y que la copia se quede desactualizada.
- Guardar un objeto entero cuando basta un id.
- Varios booleanos que pueden contradecirse.

## Pruébalo tú mismo

Refactoriza un componente con los booleanos `isLoading`, `isError` e `isDone` para que use un solo texto `status`.
