---
title: "Pruebas"
summary: 'Un test es código que comprueba tu código. Buenos tests detectan errores pronto y te permiten cambiar cosas sin miedo.'
---

## Código que comprueba código

Un test llama a tu función con una entrada y compara el resultado con lo que esperas. Si difieren, el test falla y te lo dice.

```js
// sum.js
export function sum(a, b) {
  return a + b;
}

// sum.test.js
import { describe, it, expect } from 'vitest';
import { sum } from './sum.js';

describe('sum', () => {
  it('adds two numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('works with negatives', () => {
    expect(sum(-1, 1)).toBe(0);
  });
});
```

```figure
type: flow
caption: "El ciclo de un test."
items:
  - label: "Escribe un test"
    note: "Di qué debería pasar."
    icon: code
  - label: "Ejecútalo"
    note: "Falla primero."
    icon: terminal
  - label: "Escribe el código"
    note: "Haz que pase."
    icon: gear
  - label: "Refactoriza"
    note: "Mejora, sigue en verde."
    icon: check
```

```figure
type: layers
caption: "Cuánto probar de cada tipo."
items:
  - label: "Pocos end-to-end"
    note: "La app entera, como un usuario."
    icon: browser
  - label: "Algunos de integración"
    note: "Partes funcionando juntas."
    icon: box
  - label: "Muchos unitarios"
    note: "Una función a la vez."
    icon: code
```

## Qué hace bueno a un test

- Prueba un comportamiento y su nombre dice cuál.
- Usa entradas reales y comprueba el resultado, no cómo se hace por dentro.
- Es rápido, así que lo ejecutas a menudo.

## Errores comunes

- Probar solo el camino feliz. Añade entradas vacías, negativas e incorrectas.
- Tests que dependen unos de otros o de la fecha actual.
- Copiar el código en el test, de modo que nunca pueda fallar.

## Pruébalo tú mismo

Escribe una función `isPalindrome(text)` con tres tests: un palíndromo, una palabra normal y una cadena vacía.
