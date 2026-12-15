---
title: "Promise"
summary: 'Una promise è un valore che arriverà più tardi. È in attesa, terminata con un risultato o fallita con un errore.'
---

## Un biglietto per un risultato

Alcuni lavori richiedono tempo: caricare dati, aspettare un timer. Una **promise** è come un biglietto che ricevi mentre aspetti. Più tardi diventa un risultato o un errore.

```figure
type: flow
caption: "La vita di una promise."
items:
  - label: "Pending"
    note: "In attesa del risultato."
    icon: gear
  - label: "Fulfilled"
    note: "Ha funzionato. Ricevi un valore."
    icon: check
  - label: "Rejected"
    note: "È fallita. Ricevi un errore."
    icon: warning
```

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

wait(500)
  .then(() => console.log('Half a second passed'))
  .catch((err) => console.error('Failed', err))
  .finally(() => console.log('Done'));
```

- `.then()` viene eseguito quando funziona.
- `.catch()` viene eseguito quando fallisce.
- `.finally()` viene eseguito in entrambi i casi.

## Più promise insieme

```js
const a = fetch('/api/user').then((r) => r.json());
const b = fetch('/api/orders').then((r) => r.json());

Promise.all([a, b]).then(([user, orders]) => {
  console.log(user, orders);   // runs when BOTH finish
});

Promise.race([a, wait(3000)]); // first one to finish wins
```

```figure
type: compare
caption: "Quale aiuto usare?"
columns:
  - title: "Promise.all"
    items:
      - "Aspetta tutte le promise"
      - "Fallisce se una fallisce"
      - "Ottima per richieste in parallelo"
  - title: "Promise.race"
    items:
      - "Vince la prima che finisce"
      - "Risultato o errore"
      - "Buona per i timeout"
```

## Errori comuni

- Dimenticare `.catch()`. Gli errori passano allora inosservati.
- Non restituire la promise dentro `.then()`, il che spezza la catena.
- Fare richieste una dopo l'altra quando potrebbero andare insieme con `Promise.all`.

## Provalo tu stesso

Scrivi una funzione `delay(ms)` che restituisca una promise. Usa `Promise.all` per aspettare tre ritardi insieme e mostra il tempo totale.
