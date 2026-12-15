---
title: "Metodi degli array"
summary: 'I metodi degli array come map, filter e reduce permettono di trasformare elenchi di dati in modo breve e chiaro, senza scrivere cicli a mano.'
---

## Elenchi con superpoteri

Un array è un elenco ordinato. Invece di scrivere un ciclo ogni volta, usa un metodo che dica cosa vuoi.

```figure
type: flow
caption: "map, filter e reduce, in breve."
items:
  - label: "Array in ingresso"
    note: "[1, 2, 3, 4]"
    icon: box
  - label: "Metodo"
    note: "map, filter, reduce..."
    icon: gear
  - label: "Risultato"
    note: "Un nuovo array o un valore."
    icon: check
```

```js
const nums = [1, 2, 3, 4, 5];

const doubled = nums.map((n) => n * 2);          // [2, 4, 6, 8, 10]
const even    = nums.filter((n) => n % 2 === 0); // [2, 4]
const total   = nums.reduce((sum, n) => sum + n, 0); // 15
const firstBig = nums.find((n) => n > 3);        // 4
const hasZero  = nums.some((n) => n === 0);      // false
```

```figure
type: compare
caption: "Quale metodo per quale lavoro?"
columns:
  - title: "Ottenere un nuovo elenco"
    items:
      - "map: cambia ogni elemento"
      - "filter: tiene alcuni elementi"
      - "slice: prende una parte"
  - title: "Ottenere una risposta"
    items:
      - "reduce: combina in un valore"
      - "find: la prima corrispondenza"
      - "some / every: sì o no"
```

Questi metodi non modificano l'array originale. Ne restituiscono uno nuovo.

## Concatenali

```js
const users = [
  { name: 'Ana', age: 31 },
  { name: 'Luis', age: 17 },
  { name: 'Eva', age: 24 },
];

const adultNames = users
  .filter((u) => u.age >= 18)
  .map((u) => u.name);

console.log(adultNames);  // ['Ana', 'Eva']
```

## Errori comuni

- Usare `map` solo per scorrere. Se non usi il risultato, usa `for...of` o `forEach`.
- Dimenticare `return` nel corpo con `{ }` di una funzione freccia.
- Dimenticare il valore iniziale in `reduce`.

## Provalo tu stesso

Dati i prezzi `[12, 5, 30, 8]`, ottieni solo i prezzi sopra 10, aggiungi a ognuno il 21% di tasse e calcola il totale.
