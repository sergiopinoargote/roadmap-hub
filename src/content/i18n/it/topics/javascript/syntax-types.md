---
title: "Sintassi e tipi"
summary: 'I valori di JavaScript hanno dei tipi: numeri, testo, vero o falso e alcuni speciali. Conoscerli evita molti bug sorprendenti.'
---

## I tipi di base

Ogni valore di JavaScript ha un **tipo**. La maggior parte del tuo codice ne usa solo pochi.

```figure
type: layers
caption: "I tipi primitivi che usi ogni giorno."
items:
  - label: "string"
    note: "Testo, tra virgolette."
    icon: file
  - label: "number"
    note: "Numeri interi e decimali."
    icon: gear
  - label: "boolean"
    note: "true o false."
    icon: check
  - label: "null e undefined"
    note: "Niente, di proposito o non ancora impostato."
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

`typeof` ti dice il tipo di un valore. Oggetti e array non sono primitivi. Li vedremo nelle lezioni successive.

## Sorprese da conoscere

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
caption: "Confronto flessibile o rigoroso?"
columns:
  - title: "=="
    items:
      - "Converte prima i tipi"
      - "5 == \"5\" è true"
      - "Causa sorprese"
  - title: "==="
    items:
      - "Confronta tipo e valore"
      - "5 === \"5\" è false"
      - "Usa questo"
```

`??` sostituisce solo `null` e `undefined`, mentre `||` sostituisce ogni valore falso, inclusi `0` e la stringa vuota.

## Errori comuni

- Usare `==` invece di `===`.
- Sommare un numero a un testo e ottenere testo, come in `5 + "5"`.
- Pensare che `typeof null` sia `"null"`. È `"object"`, una vecchia stranezza.

## Provalo tu stesso

Prevedi il risultato di `"3" * "4"`, `"3" + 4` e `Boolean("")`, poi controlla ognuno nella console.
