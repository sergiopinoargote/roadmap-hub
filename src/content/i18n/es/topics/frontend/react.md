---
title: "Un framework de UI"
summary: 'React construye interfaces con piezas pequeñas y reutilizables llamadas componentes. Cuando cambian los datos, React actualiza la pantalla por ti.'
---

## Construye pantallas con piezas

Una página web está hecha de partes que se repiten: botones, tarjetas, menús. En React cada parte es un **componente**, una función que devuelve lo que se debe mostrar. Construyes componentes pequeños y los juntas como bloques.

```figure
type: layers
caption: "Componentes dentro de componentes."
items:
  - label: App
    note: Toda la página.
    icon: browser
  - label: ProductList
    note: Una lista de tarjetas.
    icon: box
  - label: ProductCard
    note: Una tarjeta, reutilizada muchas veces.
    icon: file
  - label: Button
    note: La pieza más pequeña.
    icon: check
```

## Tu primer componente

```jsx
function Greeting({ name }) {
  return <h1>¡Hola, {name}!</h1>;
}

function App() {
  return (
    <div>
      <Greeting name="Ana" />
      <Greeting name="Luis" />
    </div>
  );
}
```

`name` es una **prop**: un valor que se pasa, como un argumento de una función. El mismo componente muestra resultados distintos.

## Estado: datos que cambian

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clics: {count}
    </button>
  );
}
```

`useState(0)` te da el valor actual y una función para cambiarlo. Cuando llamas a `setCount`, React vuelve a dibujar el componente con el nuevo valor.

```figure
type: flow
caption: "Cómo reacciona React al cambio."
items:
  - label: El usuario hace clic
    note: Se lanza un evento.
    icon: user
  - label: Cambias el estado
    note: setCount(count + 1)
    icon: code
  - label: React vuelve a renderizar
    note: Ejecuta tu componente otra vez.
    icon: gear
  - label: La pantalla se actualiza
    note: Solo lo que cambió.
    icon: browser
```

## Mostrar una lista

```jsx
const fruits = ['manzana', 'pera', 'ciruela'];

function FruitList() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}
```

## Props hacia abajo, eventos hacia arriba

```figure
type: compare
caption: "Quién es dueño de qué."
columns:
  - title: Props
    items:
      - Pasan del padre al hijo
      - Solo lectura
      - Configuran un componente
  - title: Estado
    items:
      - Vive dentro de un componente
      - Cambia con una función
      - Provoca un nuevo renderizado
```

## Errores comunes

- Cambiar el estado directamente, como `count = count + 1`. Usa siempre la función que lo cambia.
- Olvidar la `key` al mostrar listas.
- Empezar el nombre de un componente con minúscula. Los componentes empiezan con mayúscula.

## Pruébalo tú mismo

Crea un componente `LikeButton` que muestre un corazón y un número. Cada clic suma un me gusta. Úsalo tres veces en una página para ver que cada copia tiene su propia cuenta.
