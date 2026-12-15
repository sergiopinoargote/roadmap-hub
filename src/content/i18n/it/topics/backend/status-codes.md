---
title: "Codici di stato"
summary: 'Un codice di stato è un numero di 3 cifre che dice al client com''è andata una richiesta. La prima cifra indica la famiglia.'
---

## Un numero che dice cos'è successo

Restituisci sempre il codice giusto. Client e strumenti si basano su di esso, non solo sul messaggio.

```figure
type: layers
caption: "Le cinque famiglie."
items:
  - label: "2xx"
    note: "Successo."
    icon: check
  - label: "3xx"
    note: "Reindirizzamento."
    icon: globe
  - label: "4xx"
    note: "Il client ha sbagliato."
    icon: warning
  - label: "5xx"
    note: "Il server ha sbagliato."
    icon: server
```

```text
200 OK            it worked
201 Created       a new thing exists
204 No Content    worked, nothing to send back
301 Moved         the URL changed for good
304 Not Modified  use your cached copy
400 Bad Request   your input is wrong
401 Unauthorized  you are not logged in
403 Forbidden     logged in, but not allowed
404 Not Found     it does not exist
409 Conflict      clashes with current state
429 Too Many      slow down
500 Server Error  our bug
503 Unavailable   try again later
```

```figure
type: compare
caption: "401 o 403?"
columns:
  - title: "401"
    items:
      - "Non autenticato"
      - "Login mancante o errato"
      - "Chiedi all'utente di accedere"
  - title: "403"
    items:
      - "Autenticato ma non autorizzato"
      - "Permesso sbagliato"
      - "Accedere di nuovo non aiuta"
```

## Errori comuni

- Restituire 200 con un messaggio di errore dentro.
- Usare 500 per input errati dell'utente. È un 4xx.
- Confondere 401 e 403.

## Provalo tu stesso

Per un endpoint "elimina un post", elenca il codice per ogni caso: successo, post mancante, non sei l'autore, non hai fatto l'accesso.
