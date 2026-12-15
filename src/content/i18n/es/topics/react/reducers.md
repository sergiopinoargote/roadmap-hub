---
title: "Reducers"
summary: 'Un reducer pone todas las formas de cambiar el estado en una función. Ayuda cuando el estado tiene muchas actualizaciones relacionadas.'
---

## Un solo lugar para todos los cambios

Con `useReducer`, los componentes no cambian el estado directamente. Envían una **acción** que dice qué pasó, y una función **reducer** devuelve el nuevo estado.

```jsx
import { useReducer } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'add':
      return [...state, { id: Date.now(), text: action.text }];
    case 'remove':
      return state.filter((t) => t.id !== action.id);
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

function Todos() {
  const [todos, dispatch] = useReducer(reducer, []);
  return (
    <>
      <button onClick={() => dispatch({ type: 'add', text: 'New task' })}>Add</button>
      {todos.map((t) => (
        <p key={t.id} onClick={() => dispatch({ type: 'remove', id: t.id })}>{t.text}</p>
      ))}
    </>
  );
}
```

```figure
type: flow
caption: "El ciclo del reducer."
items:
  - label: "Evento"
    note: "El usuario hace clic."
    icon: user
  - label: "dispatch(action)"
    note: "Describe lo ocurrido."
    icon: code
  - label: "reducer(state, action)"
    note: "Devuelve el nuevo estado."
    icon: gear
  - label: "Render"
    note: "La pantalla se actualiza."
    icon: check
```

```figure
type: compare
caption: "¿useState o useReducer?"
columns:
  - title: "useState"
    items:
      - "Valores simples e independientes"
      - "Menos código"
      - "Empieza aquí"
  - title: "useReducer"
    items:
      - "Muchas actualizaciones relacionadas"
      - "Lógica en un solo lugar"
      - "Fácil de probar"
```

Un reducer debe ser **puro**: mismas entradas, misma salida, y nunca cambia el estado anterior. Devuelve un array u objeto nuevo.

## Errores comunes

- Cambiar `state` dentro del reducer, como `state.push(x)`.
- Olvidar devolver un valor en un caso.
- Usar un reducer para un solo booleano. `useState` es más simple.

## Pruébalo tú mismo

Crea un contador con las acciones "increment", "decrement" y "reset" usando `useReducer`.
