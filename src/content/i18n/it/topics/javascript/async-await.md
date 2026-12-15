---
title: "Async e await"
summary: 'async e await permettono di scrivere codice che aspetta i risultati con uno stile semplice, dall''alto in basso, sopra le promise.'
---

## Promise che si leggono come codice normale

Segna una funzione come `async` e usa `await` davanti a una promise. La funzione si ferma su quella riga finché il risultato non è pronto, ma il resto della pagina continua a funzionare.

```js
async function loadUser(id) {
  const response = await fetch('/api/users/' + id);
  const user = await response.json();
  return user;
}

loadUser(7).then((user) => console.log(user.name));
```

```figure
type: flow
caption: "Cosa succede a ogni await."
items:
  - label: "await fetch()"
    note: "La funzione si ferma."
    icon: gear
  - label: "La pagina continua"
    note: "Niente si blocca."
    icon: browser
  - label: "Arriva il risultato"
    note: "La funzione prosegue."
    icon: check
```

## Errori e lavoro in parallelo

Usa `try...catch` per gli errori. Usa `Promise.all` quando due richieste non dipendono una dall'altra.

```js
async function loadAll() {
  try {
    const [user, orders] = await Promise.all([
      fetch('/api/user').then((r) => r.json()),
      fetch('/api/orders').then((r) => r.json()),
    ]);
    return { user, orders };
  } catch (error) {
    console.error('Could not load', error);
    return null;
  }
}
```

```figure
type: compare
caption: "Sequenziale o in parallelo?"
columns:
  - title: "await uno alla volta"
    items:
      - "La seconda aspetta la prima"
      - "Più lento"
      - "Necessario se una dipende dall'altra"
  - title: "Promise.all"
    items:
      - "Partono insieme"
      - "Più veloce"
      - "Per lavori indipendenti"
```

## Errori comuni

- Usare `await` fuori da una funzione `async`.
- Fare await dentro un ciclo quando i lavori potrebbero andare in parallelo.
- Dimenticare `try...catch`, così una richiesta fallita rompe il flusso.

## Provalo tu stesso

Scrivi una funzione `async` che carichi due URL in parallelo e stampi quanti elementi ha restituito ciascuno. Aggiungi un `try...catch`.
