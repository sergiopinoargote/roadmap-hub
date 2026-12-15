---
title: "Iteradores y generadores"
summary: 'Un iterable es todo lo que puedes recorrer con for...of. Los generadores producen valores de uno en uno, solo cuando se piden.'
---

## Cosas que puedes recorrer

Los arrays, strings, Maps y Sets son **iterables**. `for...of` y el spread `...` funcionan con todos ellos.

```js
const list = ['a', 'b', 'c'];

for (const item of list) console.log(item);          // a b c
for (const [i, item] of list.entries()) console.log(i, item);

const text = 'hi';
console.log([...text]);                              // ['h', 'i']
```

## Generadores: valores bajo demanda

Una función con `*` y `yield` se pausa en cada `yield`. Crea el siguiente valor solo cuando lo pides, así que puede incluso describir una lista infinita.

```js
function* countTo(max) {
  for (let i = 1; i <= max; i++) {
    yield i;               // pause here and give a value
  }
}

for (const n of countTo(3)) console.log(n);   // 1 2 3

const gen = countTo(2);
console.log(gen.next());   // { value: 1, done: false }
console.log(gen.next());   // { value: 2, done: false }
console.log(gen.next());   // { value: undefined, done: true }
```

```figure
type: flow
caption: "Cómo funciona un generador."
items:
  - label: "next()"
    note: "Pides un valor."
    icon: user
  - label: "Corre hasta yield"
    note: "El código corre hasta el siguiente yield."
    icon: gear
  - label: "Se pausa"
    note: "Da el valor y espera."
    icon: box
```

```figure
type: compare
caption: "¿for...of o for...in?"
columns:
  - title: "for...of"
    items:
      - "Valores de un iterable"
      - "Arrays, strings, Maps, Sets"
      - "Úsalo para listas"
  - title: "for...in"
    items:
      - "Nombres de propiedades de un objeto"
      - "Incluye las heredadas"
      - "Rara vez necesario"
```

## Errores comunes

- Usar `for...in` en un array. Obtienes los índices como texto.
- Usar `for...of` en un objeto simple. No es iterable. Usa `Object.entries(obj)`.
- Recorrer un generador infinito sin un `break`.

## Pruébalo tú mismo

Escribe un generador `evens()` que dé 2, 4, 6... sin fin. Toma los cinco primeros valores con `next()` o con un bucle con `break`.
