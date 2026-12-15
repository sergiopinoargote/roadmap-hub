---
title: "Destructuring e spread"
summary: 'La destrutturazione estrae valori da oggetti e array e li mette in variabili in una riga. Lo spread li copia o li combina.'
---

## Prendi solo ciò che ti serve

Invece di scrivere `user.name`, `user.age` molte volte, estrai le parti una volta sola.

```figure
type: flow
caption: "La destrutturazione in un'immagine."
items:
  - label: "Oggetto o array"
    note: "La sorgente."
    icon: box
  - label: "{ name, age } = user"
    note: "Scegli ciò che vuoi."
    icon: gear
  - label: "Variabili semplici"
    note: "Pronte da usare."
    icon: check
```

```js
const user = { name: 'Ana', age: 31, city: 'Lima' };

const { name, age } = user;                 // pick properties
const { city: town = 'Unknown' } = user;    // rename and default

const colors = ['red', 'green', 'blue'];
const [first, second] = colors;             // pick by position
const [, , third] = colors;                 // skip items

console.log(name, age, town, first, third); // Ana 31 Lima red blue
```

## Spread: copiare e combinare

Tre punti `...` spargono il contenuto di un oggetto o array in uno nuovo. È il modo standard per copiare senza cambiare l'originale.

```js
const base = { theme: 'light', size: 14 };
const custom = { ...base, size: 18 };       // copy and override
console.log(custom);                        // { theme: 'light', size: 18 }

const a = [1, 2];
const b = [...a, 3, 4];                     // [1, 2, 3, 4]

function show({ name, age = 18 }) {         // destructure a parameter
  return name + ' is ' + age;
}
console.log(show({ name: 'Eva' }));         // Eva is 18
```

```figure
type: compare
caption: "Gli stessi punti, due compiti."
columns:
  - title: "Spread (...x)"
    items:
      - "Espande un valore"
      - "In un letterale o una chiamata"
      - "[...a, 3]"
  - title: "Rest (...x)"
    items:
      - "Raccoglie il resto"
      - "In un parametro o pattern"
      - "function f(...args)"
```

## Errori comuni

- Pensare che lo spread faccia una copia profonda. Copia solo il primo livello.
- Destrutturare `null` o `undefined`. Lancia un errore.
- Dimenticare le parentesi quando destrutturi in variabili già dichiarate.

## Provalo tu stesso

Dato `const product = { id: 7, name: "Lamp", price: 20 }`, crea una copia con prezzo 25 e stampa il suo nome usando la destrutturazione.
