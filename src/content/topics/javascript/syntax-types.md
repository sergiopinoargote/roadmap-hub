---
title: 'Syntax and types'
summary: 'JavaScript values have types: numbers, text, true or false, and a few special ones. Knowing them avoids many surprising bugs.'
resources:
  - type: course
    title: 'Data types'
    url: https://javascript.info/types
  - type: docs
    title: 'JavaScript guide (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide
---

## The basic types

Every value in JavaScript has a **type**. Most of your code uses just a handful.

```figure
type: layers
caption: "The primitive types you use every day."
items:
  - label: "string"
    note: "Text, in quotes."
    icon: file
  - label: "number"
    note: "Whole and decimal numbers."
    icon: gear
  - label: "boolean"
    note: "true or false."
    icon: check
  - label: "null and undefined"
    note: "Nothing, on purpose or not yet set."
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

`typeof` tells you the type of a value. Objects and arrays are not primitive. They are covered in later lessons.

## Surprises to know about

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
caption: "Loose or strict comparison?"
columns:
  - title: "=="
    items:
      - "Converts types first"
      - "5 == \"5\" is true"
      - "Causes surprises"
  - title: "==="
    items:
      - "Compares type and value"
      - "5 === \"5\" is false"
      - "Use this one"
```

`??` only replaces `null` and `undefined`, while `||` replaces every falsy value, including `0` and an empty string.

## Common mistakes

- Using `==` instead of `===`.
- Adding a number to text and getting text, as in `5 + "5"`.
- Thinking `typeof null` is `"null"`. It is `"object"`, an old quirk.

## Try it yourself

Predict the result of `"3" * "4"`, `"3" + 4` and `Boolean("")`, then check each in the console.
