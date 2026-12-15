---
title: "Métodos de arrays"
summary: 'Los métodos de arrays como map, filter y reduce permiten transformar listas de datos de forma corta y clara, sin escribir bucles a mano.'
---

## Listas con superpoderes

Un array es una lista ordenada. En lugar de escribir un bucle cada vez, usa un método que diga lo que quieres.

```figure
type: flow
caption: "map, filter y reduce, en breve."
items:
  - label: "Array de entrada"
    note: "[1, 2, 3, 4]"
    icon: box
  - label: "Método"
    note: "map, filter, reduce..."
    icon: gear
  - label: "Resultado"
    note: "Un array nuevo o un valor."
    icon: check
```

```js
const nums = [1, 2, 3, 4, 5];

const doubled = nums.map((n) => n * 2);          // [2, 4, 6, 8, 10]
const even    = nums.filter((n) => n % 2 === 0); // [2, 4]
const total   = nums.reduce((sum, n) => sum + n, 0); // 15
const firstBig = nums.find((n) => n > 3);        // 4
const hasZero  = nums.some((n) => n === 0);      // false
```

```figure
type: compare
caption: "¿Qué método para qué trabajo?"
columns:
  - title: "Obtener una lista nueva"
    items:
      - "map: cambia cada elemento"
      - "filter: conserva algunos"
      - "slice: toma una parte"
  - title: "Obtener una respuesta"
    items:
      - "reduce: combina en un valor"
      - "find: la primera coincidencia"
      - "some / every: sí o no"
```

Estos métodos no cambian el array original. Devuelven uno nuevo.

## Encadénalos

```js
const users = [
  { name: 'Ana', age: 31 },
  { name: 'Luis', age: 17 },
  { name: 'Eva', age: 24 },
];

const adultNames = users
  .filter((u) => u.age >= 18)
  .map((u) => u.name);

console.log(adultNames);  // ['Ana', 'Eva']
```

## Errores comunes

- Usar `map` solo para recorrer. Si no usas el resultado, usa `for...of` o `forEach`.
- Olvidar `return` dentro del cuerpo con `{ }` de una función flecha.
- Olvidar el valor inicial en `reduce`.

## Pruébalo tú mismo

Con los precios `[12, 5, 30, 8]`, obtén solo los precios mayores de 10, suma a cada uno el 21% de impuesto y calcula el total.
