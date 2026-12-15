---
title: "Cadenas y expresiones regulares"
summary: 'Los strings guardan texto y traen muchos métodos útiles. Las expresiones regulares describen patrones de texto para buscar o reemplazar.'
---

## Trabajar con texto

Los strings son inmutables: cada método devuelve un string **nuevo** y deja el original intacto. Usa comillas invertidas para plantillas con `${ }`.

```js
const text = '  Hello, World!  ';

console.log(text.trim());                 // 'Hello, World!'
console.log(text.toUpperCase());          // '  HELLO, WORLD!  '
console.log(text.includes('World'));      // true
console.log('a-b-c'.split('-'));          // ['a', 'b', 'c']
console.log('ha'.repeat(3));              // 'hahaha'
console.log('abc'.replaceAll('b', 'X'));  // 'aXc'

const name = 'Ana';
console.log(`Hello, ${name}! 2 + 2 = ${2 + 2}`);  // template string
```

## Expresiones regulares (regex)

Una regex describe un patrón. Se escribe entre barras. Usa `.test()` para una pregunta de sí o no, y `.match()` o `.replace()` para encontrar o cambiar partes.

```js
const email = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
console.log(email.test('ana@example.com'));   // true
console.log(email.test('not-an-email'));      // false

const date = '2026-12-15'.match(/(\d{4})-(\d{2})-(\d{2})/);
console.log(date[1], date[2], date[3]);       // 2026 12 15

console.log('a1b22c333'.replace(/\d+/g, '#')); // 'a#b#c#'
```

```figure
type: layers
caption: "Piezas comunes de regex."
items:
  - label: "\\d"
    note: "Un dígito."
    icon: code
  - label: "+"
    note: "Uno o más de lo anterior."
    icon: gear
  - label: "^ y $"
    note: "Inicio y final del texto."
    icon: box
  - label: "( )"
    note: "Un grupo que puedes leer después."
    icon: check
```

```figure
type: compare
caption: "¿Método de string o regex?"
columns:
  - title: "Método simple"
    items:
      - "includes, startsWith, replaceAll"
      - "Texto fijo"
      - "Simple y legible"
  - title: "Regex"
    items:
      - "Patrones como dígitos o emails"
      - "Flexible"
      - "Más difícil de leer"
```

## Errores comunes

- Pensar que `trim()` o `replace()` cambian el string original.
- Olvidar la bandera `g`, y que `replace` cambie solo la primera coincidencia.
- Validar emails reales con una regex enorme. Mantenla simple y verifica enviando un mensaje.

## Pruébalo tú mismo

Escribe una función que convierta `"hello world"` en `"Hello World"` y otra que compruebe que una contraseña tiene al menos 8 caracteres y un dígito.
