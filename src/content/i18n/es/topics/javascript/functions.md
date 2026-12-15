---
title: "Funciones"
summary: 'Una función es un bloque de código con nombre y reutilizable. Recibe datos (parámetros), hace un trabajo y puede devolver un resultado.'
---

## Una receta que puedes reutilizar

```figure
type: flow
caption: "Una función convierte entradas en una salida."
items:
  - label: "Parámetros"
    note: "Los valores que le pasas."
    icon: user
  - label: "Cuerpo"
    note: "Los pasos que ejecuta."
    icon: gear
  - label: "Valor devuelto"
    note: "El resultado que recibes."
    icon: check
```

Puedes escribir una función de tres formas comunes. En casos simples funcionan igual.

```js
function add(a, b) {
  return a + b;
}

const multiply = function (a, b) {
  return a * b;
};

const square = (n) => n * n;       // arrow function

console.log(add(2, 3), multiply(2, 3), square(4));  // 5 6 16
```

La función flecha `(n) => n * n` es corta y popular para trabajos pequeños y callbacks.

## Valores por defecto y parámetros rest

```js
function greet(name = 'friend') {
  return 'Hello, ' + name;
}

console.log(greet());        // Hello, friend
console.log(greet('Ana'));   // Hello, Ana

function sumAll(...numbers) {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}
console.log(sumAll(1, 2, 3, 4));  // 10
```

## Un trabajo por función

```figure
type: compare
caption: "Las funciones pequeñas son más fáciles de usar."
columns:
  - title: "Una función enorme"
    items:
      - "Hace muchas cosas"
      - "Difícil de probar"
      - "Difícil de nombrar"
  - title: "Funciones pequeñas"
    items:
      - "Un trabajo claro"
      - "Fácil de probar"
      - "Fácil de reutilizar"
```

## Errores comunes

- Olvidar `return`. La función devuelve entonces `undefined`.
- Escribir `greet` cuando querías `greet()`. Sin paréntesis no la llamas.
- Cambiar variables de fuera dentro de una función. Es mejor devolver un valor.

## Pruébalo tú mismo

Escribe una función `isAdult(age)` que devuelva `true` cuando la edad sea 18 o más. Luego reescríbela como función flecha.
