---
title: "Componentes"
summary: 'Un componente es una función que devuelve una parte de la pantalla. Construyes páginas combinando componentes pequeños.'

---

## Piezas de una página

Un componente de React es una función de JavaScript cuyo nombre empieza con mayúscula. Devuelve JSX que describe qué mostrar.

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

function App() {
  return (
    <main>
      <Greeting name="Ana" />
      <Greeting name="Luis" />
    </main>
  );
}
```

```figure
type: layers
caption: "Una página es un árbol de componentes."
items:
  - label: "App"
    note: "La página entera."
    icon: browser
  - label: "Header, Main, Footer"
    note: "Secciones grandes."
    icon: box
  - label: "Button, Card, Input"
    note: "Piezas pequeñas reutilizables."
    icon: code
```

Escribe un componente una vez y úsalo muchas veces. Cada uso puede mostrar datos distintos.

```figure
type: compare
caption: "¿Un componente grande o muchos pequeños?"
columns:
  - title: "Un componente grande"
    items:
      - "Difícil de leer"
      - "Difícil de reutilizar"
      - "Muchas cosas cambian juntas"
  - title: "Componentes pequeños"
    items:
      - "Un trabajo claro"
      - "Reutilizables"
      - "Fáciles de probar"
```

## Errores comunes

- Empezar el nombre de un componente con minúscula. React lo lee como una etiqueta HTML.
- Definir un componente dentro de otro. Se recrea en cada render.
- Devolver dos elementos juntos sin un contenedor ni `<>...</>`.

## Pruébalo tú mismo

Crea un componente `ProductCard` con nombre y precio, y muestra tres de ellos desde un solo `App`.
