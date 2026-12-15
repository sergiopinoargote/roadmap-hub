---
title: "Sintaxis y tipos"
summary: 'Los valores de JavaScript tienen tipos: números, texto, verdadero o falso y algunos especiales. Conocerlos evita muchos errores sorprendentes.'
---

## Los tipos básicos

Cada valor de JavaScript tiene un **tipo**. La mayor parte de tu código usa solo unos pocos.

```figure
type: layers
caption: "Los tipos primitivos que usas cada día."
items:
  - label: "string"
    note: "Texto, entre comillas."
    icon: file
  - label: "number"
    note: "Números enteros y decimales."
    icon: gear
  - label: "boolean"
    note: "true o false."
    icon: check
  - label: "null y undefined"
    note: "Nada, a propósito o aún sin asignar."
    icon: box
```

```js
const name = 'Ana';        // string
const age = 30;            // number
const isOpen = true;       // boolean
const nothing = null;      // empty on purpose
let notSet;                // undefined

console.log(typeof name);  // 'string'
console.log(typeof age);   // 'number'
```

`typeof` te dice el tipo de un valor. Los objetos y arrays no son primitivos. Se ven en lecciones posteriores.

## Sorpresas que debes conocer

```js
console.log(5 + '5');     // '55'  (number + text = text)
console.log(5 - '2');     // 3
console.log(5 == '5');    // true  (loose, avoid)
console.log(5 === '5');   // false (strict, use this)
console.log(0 || 'default');   // 'default'
console.log(0 ?? 'default');   // 0
```

```figure
type: compare
caption: "¿Comparación flexible o estricta?"
columns:
  - title: "=="
    items:
      - "Convierte los tipos primero"
      - "5 == \"5\" es true"
      - "Causa sorpresas"
  - title: "==="
    items:
      - "Compara tipo y valor"
      - "5 === \"5\" es false"
      - "Usa esta"
```

`??` solo reemplaza `null` y `undefined`, mientras que `||` reemplaza cualquier valor falso, incluidos `0` y la cadena vacía.

## Errores comunes

- Usar `==` en lugar de `===`.
- Sumar un número a un texto y obtener texto, como en `5 + "5"`.
- Pensar que `typeof null` es `"null"`. Es `"object"`, una rareza antigua.

## Pruébalo tú mismo

Predice el resultado de `"3" * "4"`, `"3" + 4` y `Boolean("")`, y luego comprueba cada uno en la consola.
