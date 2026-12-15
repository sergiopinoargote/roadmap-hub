---
title: "Closures"
summary: 'Un closure (clausura) es una función que recuerda las variables del lugar donde fue creada, incluso después de que ese lugar haya terminado.'
---

## Una función con memoria

Cuando creas una función dentro de otra, la interna conserva el acceso a las variables de la externa. Esa memoria se llama **closure**.

```figure
type: layers
caption: "La función interna lleva consigo su entorno."
items:
  - label: "Función externa"
    note: "Crea count."
    icon: box
  - label: "Función interna"
    note: "Usa count más tarde."
    icon: gear
  - label: "Closure"
    note: "El vínculo entre ambas."
    icon: lock
```

```js
function makeCounter() {
  let count = 0;            // private to this call
  return function () {
    count += 1;
    return count;
  };
}

const a = makeCounter();
const b = makeCounter();

console.log(a(), a(), a());  // 1 2 3
console.log(b());            // 1  (its own count)
```

Cada llamada a `makeCounter` crea un `count` nuevo y separado. Nadie de fuera puede tocarlo, así que es privado.

## Los closures hacen funciones flexibles

```js
function makeMultiplier(factor) {
  return (n) => n * factor;
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15
```

```figure
type: flow
caption: "Una fábrica de funciones."
items:
  - label: "makeMultiplier(2)"
    note: "Recuerda factor = 2."
    icon: user
  - label: "Devuelve una función"
    note: "Lista para usar después."
    icon: gear
  - label: "double(5)"
    note: "Da 10."
    icon: check
```

## Errores comunes

- Esperar que un closure copie el valor. Conserva la variable, así que ve los cambios posteriores.
- Crear closures dentro de bucles grandes y mantener muchos datos vivos sin querer.
- Usar `var` en bucles con callbacks. Usa `let`.

## Pruébalo tú mismo

Escribe `makeGreeter(greeting)` que devuelva una función que reciba un nombre y devuelva `greeting + ", " + name`. Crea dos saludadores y úsalos.
