---
title: "Fetch e API"
summary: 'La Fetch API permette a JavaScript di chiedere dati a un server e di rimandarne, usando la funzione fetch integrata nel browser.'
---

## Parlare con i server da JavaScript

`fetch` è una funzione integrata nel browser. Le dai un URL e chiede dati a un server. Il server di solito risponde con **JSON**, un formato di testo semplice per i dati.

```figure
type: flow
caption: "Una richiesta e la sua risposta."
items:
  - label: Il tuo codice chiama fetch
    note: Con un URL.
    icon: code
  - label: La richiesta parte
    note: Via internet.
    icon: globe
  - label: Il server risponde
    note: Codice di stato e JSON.
    icon: server
  - label: Usi i dati
    note: Li mostri nella pagina.
    icon: browser
```

## Ottenere dati (GET)

```js
async function loadUser() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users/1');

  if (!response.ok) {
    throw new Error('Richiesta fallita: ' + response.status);
  }

  const user = await response.json();
  console.log(user.name);
}

loadUser();
```

Due await: uno per la risposta e uno per leggere il corpo come JSON. `response.ok` è `true` per i codici di stato da 200 a 299.

## Inviare dati (POST)

```js
async function createPost() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Ciao', body: 'Il mio primo articolo', userId: 1 }),
  });

  const created = await response.json();
  console.log(created);
}
```

`JSON.stringify` trasforma un oggetto in testo. `JSON.parse` fa il contrario.

## Mostrarlo nella pagina

```js
async function showUsers() {
  const list = document.querySelector('#users');
  list.textContent = 'Caricamento...';

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();

    list.textContent = '';
    for (const user of users) {
      const li = document.createElement('li');
      li.textContent = user.name;
      list.append(li);
    }
  } catch (error) {
    list.textContent = 'Impossibile caricare gli utenti.';
  }
}
```

```figure
type: layers
caption: "Tre stati di cui ogni schermata con richieste ha bisogno."
items:
  - label: Caricamento
    note: Di' all'utente di aspettare.
    icon: gear
  - label: Successo
    note: Mostra i dati.
    icon: check
  - label: Errore
    note: Spiega cosa è andato storto.
    icon: warning
```

## Errori comuni

- Pensare che `fetch` fallisca con un 404. Fallisce solo per problemi di rete, quindi controlla `response.ok`.
- Dimenticare `await response.json()`.
- Non mostrare un messaggio di caricamento o di errore.

## Provalo tu stesso

Richiedi l'elenco degli utenti da `https://jsonplaceholder.typicode.com/users` e mostra i loro nomi in un elenco. Aggiungi un messaggio di caricamento e uno di errore.
