---
title: "JavaScript asincrono"
summary: 'Alcune operazioni richiedono tempo, come caricare dati. JavaScript asincrono permette alla pagina di continuare a funzionare mentre aspetta, con promise e async/await.'
---

## Aspettare senza bloccarsi

Caricare dati da un server richiede tempo. Se JavaScript si fermasse ad aspettare, tutta la pagina si bloccherebbe. Il codice **asincrono** avvia un'operazione, va avanti e torna quando l'operazione è finita.

```figure
type: flow
caption: "La pagina continua a funzionare mentre l'operazione procede."
items:
  - label: Avvia l'operazione
    note: Per esempio chiedere dati a un server.
    icon: code
  - label: Va avanti
    note: La pagina resta reattiva.
    icon: browser
  - label: L'operazione finisce
    note: Il risultato è pronto.
    icon: server
  - label: Il tuo codice continua
    note: Mostra i dati.
    icon: check
```

## Le promise

Una **promise** è un biglietto che dice "ti darò un valore più tardi". Può finire bene o male.

```js
const promise = fetch('https://api.example.com/users');

promise
  .then((response) => response.json())
  .then((users) => console.log(users))
  .catch((error) => console.log('Qualcosa è andato storto', error));
```

- `.then` parte quando va bene.
- `.catch` parte se fallisce.

## async e await: il modo facile

`await` mette in pausa **dentro** una funzione async finché la promise non è pronta. La pagina non si blocca.

```js
async function loadUsers() {
  try {
    const response = await fetch('https://api.example.com/users');
    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.log('Qualcosa è andato storto', error);
  }
}

loadUsers();
```

Si legge dall'alto in basso come il codice normale, ed è più facile da capire di una catena di `.then`.

```figure
type: compare
caption: "Lo stesso lavoro, due stili."
columns:
  - title: then / catch
    items:
      - Catene di funzioni
      - Più difficile da leggere se lungo
  - title: async / await
    items:
      - Si legge dall'alto in basso
      - try / catch per gli errori
```

## Fare cose contemporaneamente

```js
const [users, posts] = await Promise.all([
  fetch('/api/users').then((r) => r.json()),
  fetch('/api/posts').then((r) => r.json()),
]);
```

`Promise.all` avvia le due richieste insieme e aspetta entrambe. È più veloce che farle una dopo l'altra.

## Errori comuni

- Dimenticare `await`. Ottieni allora una promise invece del valore.
- Usare `await` fuori da una funzione `async`.
- Non gestire gli errori. Le reti falliscono, quindi usa sempre `try / catch`.

## Provalo tu stesso

Scrivi una funzione async che aspetti un secondo con `new Promise((resolve) => setTimeout(resolve, 1000))` e poi stampi "Fatto". Chiamala e stampa "Attendo..." subito dopo la chiamata. Quale appare per primo?
