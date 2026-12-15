---
title: "Pruebas"
summary: 'Las pruebas son programas pequeños que comprueban que tu código funciona. Detectan errores pronto y te dejan cambiar código sin miedo.'
---

## Deja que el computador revise tu trabajo

Sin pruebas, revisas tu sitio haciendo clic por todas partes después de cada cambio. Es lento y se te olvidan cosas. Una **prueba** (test) es un trozo de código que ejecuta tu código y comprueba el resultado por ti.

```figure
type: layers
caption: "Tres niveles de pruebas."
items:
  - label: De extremo a extremo
    note: Un navegador robot recorre todo el sitio.
    icon: browser
  - label: De integración
    note: Varias piezas trabajando juntas.
    icon: box
  - label: Unitarias
    note: Una función pequeña. Rápidas y muchas.
    icon: code
```

La mayoría de las pruebas deben ser **unitarias** y pequeñas. Unas pocas pruebas de extremo a extremo cubren los caminos más importantes.

## Tu primera prueba unitaria

Código a probar:

```js
// sum.js
export function sum(a, b) {
  return a + b;
}
```

La prueba, con **Vitest**:

```js
// sum.test.js
import { describe, it, expect } from 'vitest';
import { sum } from './sum.js';

describe('sum', () => {
  it('suma dos números', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('funciona con números negativos', () => {
    expect(sum(-1, -1)).toBe(-2);
  });
});
```

Ejecútala:

```bash
npm install -D vitest
npx vitest
```

Un resultado en verde significa que cada `expect` fue verdadero.

## La forma de toda prueba

```figure
type: flow
caption: "Preparar, actuar, comprobar."
items:
  - label: Preparar
    note: Prepara los datos.
    icon: box
  - label: Actuar
    note: Llama a tu código.
    icon: gear
  - label: Comprobar
    note: Revisa el resultado.
    icon: check
```

## Prueba algo real

```js
export function isValidEmail(text) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text);
}
```

```js
it('acepta un correo normal', () => {
  expect(isValidEmail('ana@example.com')).toBe(true);
});

it('rechaza texto sin @', () => {
  expect(isValidEmail('ana.example.com')).toBe(false);
});

it('rechaza una cadena vacía', () => {
  expect(isValidEmail('')).toBe(false);
});
```

Prueba el caso normal y luego los casos límite: vacío, muy largo, tipo equivocado.

## Buenas pruebas

```figure
type: compare
caption: "Qué hace útil a una prueba."
columns:
  - title: Prueba débil
    items:
      - Prueba cómo está escrito el código
      - Se rompe con cada cambio pequeño
      - El nombre dice "test1"
  - title: Prueba fuerte
    items:
      - Prueba lo que hace el código
      - Falla solo cuando se rompe el comportamiento
      - El nombre describe el comportamiento
```

## Errores comunes

- No escribir pruebas para las partes difíciles.
- Pruebas que dependen unas de otras o de la fecha actual.
- No ver nunca fallar una prueba, y así no saber si puede detectar un error. Rompe el código a propósito una vez para comprobarlo.

## Pruébalo tú mismo

Escribe una función `capitalize(word)` y tres pruebas: una palabra normal, una cadena vacía y una palabra que ya está en mayúscula inicial.
