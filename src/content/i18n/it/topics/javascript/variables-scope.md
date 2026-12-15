---
title: "Variabili e scope"
summary: 'Le variabili conservano valori. Dove ne dichiari una decide dove si può usare: quella zona si chiama il suo ambito (scope).'
---

## const e let

Usa `const` di default. Usa `let` solo quando la variabile deve essere riassegnata. Evita `var`, il vecchio modo.

```js
const price = 10;
// price = 12;   // Error: cannot reassign a const

let count = 0;
count = count + 1;

const user = { name: 'Ana' };
user.name = 'Luis';   // allowed: the object inside can change
```

```figure
type: compare
caption: "Scegliere una parola chiave."
columns:
  - title: "const"
    items:
      - "Non si può riassegnare"
      - "Scelta predefinita"
      - "L'oggetto all'interno può comunque cambiare"
  - title: "let"
    items:
      - "Si può riassegnare"
      - "Per contatori e totali"
      - "Limitata al suo blocco"
```

## Ambito: dove vive una variabile

Una variabile è visibile solo dentro le graffe `{ }` in cui l'hai creata e nei blocchi al loro interno.

```figure
type: layers
caption: "Gli ambiti interni vedono quelli esterni, non il contrario."
items:
  - label: "Globale"
    note: "Visibile ovunque."
    icon: globe
  - label: "Funzione"
    note: "Visibile dentro la funzione."
    icon: gear
  - label: "Blocco"
    note: "Visibile solo dentro { }."
    icon: box
```

```js
const greeting = 'Hello';        // global: visible everywhere

function show() {
  const message = 'Hi';          // function scope
  if (true) {
    const inner = 'inside';      // block scope
    console.log(inner, message, greeting);
  }
  // console.log(inner);         // Error: inner does not exist here
}
```

## Errori comuni

- Usare una variabile fuori dal blocco in cui è stata dichiarata.
- Usare `let` per tutto. Preferisci `const`.
- Creare una variabile per sbaglio senza `const` o `let`.

## Provalo tu stesso

Scrivi un ciclo `for (let i = 0; i < 3; i++)` e prova a stampare `i` dopo il ciclo. Leggi l'errore e spiega perché succede.
