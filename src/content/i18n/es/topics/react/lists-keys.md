---
title: "Listas y keys"
summary: 'Usa map para convertir un array en elementos. Da a cada elemento una key estable para que React lo siga entre renders.'

---

## Listas a partir de arrays

```jsx
const todos = [
  { id: 'a1', text: 'Learn React' },
  { id: 'b2', text: 'Build a project' },
];

function TodoList() {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
```

La `key` ayuda a React a saber qué elemento es cuál cuando la lista cambia. Debe ser **única entre hermanos** y **mantenerse igual** para el mismo elemento.

```figure
type: compare
caption: "¿Qué key usar?"
columns:
  - title: "Buena key"
    items:
      - "Un id real de tus datos"
      - "Estable en el tiempo"
      - "Única en la lista"
  - title: "Mala key"
    items:
      - "Math.random()"
      - "El índice del array si los elementos se mueven"
      - "Cualquier cosa que cambie en cada render"
```

```figure
type: flow
caption: "Por qué importan las keys."
items:
  - label: "La lista cambia"
    note: "Se añade un elemento arriba."
    icon: box
  - label: "React compara keys"
    note: "Encuentra los mismos elementos."
    icon: gear
  - label: "Conserva su estado"
    note: "Los inputs conservan su texto."
    icon: check
```

## Errores comunes

- Olvidar la key. React avisa en la consola.
- Usar el índice como key en una lista que puedes ordenar o borrar. El estado salta al elemento equivocado.
- Poner la key en un hijo dentro del elemento, no en el elemento que devuelve `map`.

## Pruébalo tú mismo

Muestra una lista de nombres con un botón de borrar al lado de cada uno. Usa ids como keys y comprueba que borrar el primero deja intactos a los demás.
