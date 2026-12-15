---
title: "Desestructuración y spread"
summary: 'La desestructuración saca valores de objetos y arrays y los pone en variables en una línea. El spread los copia o combina.'
---

## Toma solo lo que necesitas

En lugar de escribir `user.name`, `user.age` muchas veces, saca las partes una sola vez.

```figure
type: flow
caption: "La desestructuración en una imagen."
items:
  - label: "Objeto o array"
    note: "La fuente."
    icon: box
  - label: "{ name, age } = user"
    note: "Elige lo que quieres."
    icon: gear
  - label: "Variables simples"
    note: "Listas para usar."
    icon: check
```

```js
const user = { name: 'Ana', age: 31, city: 'Lima' };

const { name, age } = user;                 // pick properties
const { city: town = 'Unknown' } = user;    // rename and default

const colors = ['red', 'green', 'blue'];
const [first, second] = colors;             // pick by position
const [, , third] = colors;                 // skip items

console.log(name, age, town, first, third); // Ana 31 Lima red blue
```

## Spread: copiar y combinar

Tres puntos `...` esparcen el contenido de un objeto o array en uno nuevo. Es la forma habitual de copiar sin cambiar el original.

```js
const base = { theme: 'light', size: 14 };
const custom = { ...base, size: 18 };       // copy and override
console.log(custom);                        // { theme: 'light', size: 18 }

const a = [1, 2];
const b = [...a, 3, 4];                     // [1, 2, 3, 4]

function show({ name, age = 18 }) {         // destructure a parameter
  return name + ' is ' + age;
}
console.log(show({ name: 'Eva' }));         // Eva is 18
```

```figure
type: compare
caption: "Los mismos puntos, dos trabajos."
columns:
  - title: "Spread (...x)"
    items:
      - "Expande un valor"
      - "En un literal o una llamada"
      - "[...a, 3]"
  - title: "Rest (...x)"
    items:
      - "Recoge el resto"
      - "En un parámetro o patrón"
      - "function f(...args)"
```

## Errores comunes

- Pensar que el spread hace una copia profunda. Solo copia el primer nivel.
- Desestructurar `null` o `undefined`. Lanza un error.
- Olvidar los paréntesis al desestructurar en variables ya declaradas.

## Pruébalo tú mismo

Con `const product = { id: 7, name: "Lamp", price: 20 }`, crea una copia con precio 25 e imprime su nombre usando desestructuración.
