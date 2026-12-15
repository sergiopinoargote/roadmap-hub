---
title: "Fetch"
summary: 'fetch chiede dati a un server, o gliene invia. Restituisce una promise, quindi si usa con await.'
---

## Chiedi dati a un server

```figure
type: flow
caption: "Una richiesta e la sua risposta."
items:
  - label: "Il tuo codice"
    note: "Chiama fetch."
    icon: code
  - label: "Server"
    note: "Riceve la richiesta."
    icon: server
  - label: "Risposta"
    note: "Stato e corpo."
    icon: file
  - label: "response.json()"
    note: "Legge i dati."
    icon: check
```

```js
async function getUsers() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');

  if (!response.ok) {
    throw new Error('Server answered ' + response.status);
  }

  return response.json();
}

getUsers().then((users) => console.log(users.length));
```

`fetch` fallisce solo per problemi di rete. Un 404 o 500 dà comunque una risposta, quindi controlla sempre `response.ok`.

## Invia dati

```js
async function createPost(title) {
  const response = await fetch('/api/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) throw new Error('Failed: ' + response.status);
  return response.json();
}
```

```figure
type: compare
caption: "GET o POST?"
columns:
  - title: "GET"
    items:
      - "Legge dati"
      - "Nessun corpo"
      - "Metodo predefinito"
  - title: "POST"
    items:
      - "Invia nuovi dati"
      - "Ha un corpo JSON"
      - "Richiede l'header Content-Type"
```

## Errori comuni

- Non controllare `response.ok`.
- Dimenticare `await` prima di `response.json()`.
- Inviare un oggetto senza `JSON.stringify`.

## Provalo tu stesso

Fai fetch a un'API pubblica a tua scelta, stampa un campo del primo elemento e mostra un messaggio chiaro se la richiesta fallisce.
