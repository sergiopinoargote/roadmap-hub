---
title: "Funzioni"
summary: 'Una funzione è un blocco di codice con un nome, riutilizzabile. Riceve dati (parametri), fa un lavoro e può restituire un risultato.'
---

## Una ricetta che puoi riutilizzare

```figure
type: flow
caption: "Una funzione trasforma input in un output."
items:
  - label: "Parametri"
    note: "I valori che le passi."
    icon: user
  - label: "Corpo"
    note: "I passi che esegue."
    icon: gear
  - label: "Valore restituito"
    note: "Il risultato che ottieni."
    icon: check
```

Puoi scrivere una funzione in tre modi comuni. Nei casi semplici funzionano allo stesso modo.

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

La funzione freccia `(n) => n * n` è breve e popolare per piccoli lavori e callback.

## Valori predefiniti e parametri rest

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

## Un compito per funzione

```figure
type: compare
caption: "Le funzioni piccole sono più facili da usare."
columns:
  - title: "Una funzione enorme"
    items:
      - "Fa molte cose"
      - "Difficile da testare"
      - "Difficile da nominare"
  - title: "Funzioni piccole"
    items:
      - "Un compito chiaro"
      - "Facile da testare"
      - "Facile da riutilizzare"
```

## Errori comuni

- Dimenticare `return`. La funzione restituisce allora `undefined`.
- Scrivere `greet` quando intendevi `greet()`. Senza parentesi non la chiami.
- Cambiare variabili esterne dentro una funzione. Meglio restituire un valore.

## Provalo tu stesso

Scrivi una funzione `isAdult(age)` che restituisca `true` quando l'età è 18 o più. Poi riscrivila come funzione freccia.
