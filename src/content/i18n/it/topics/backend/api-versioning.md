---
title: "Versionamento delle API"
summary: 'Il versioning permette di cambiare un''API senza rompere le app che già la usano.'
---

## Cambia senza rompere

Quando i client usano già la tua API, non puoi rinominare o rimuovere cose liberamente. Aggiungere è di solito sicuro. Cambiare o rimuovere è una **modifica incompatibile** e richiede una nuova versione.

```http
# Version in the URL (most common, easy to see)
GET /v1/users/7
GET /v2/users/7

# Version in a header
GET /users/7
Accept: application/vnd.myapp.v2+json

# Safe change: adding a field does not break old clients
{ "id": 7, "name": "Ana", "avatarUrl": "https://..." }

# Breaking change: renaming or removing needs a new version
{ "id": 7, "fullName": "Ana" }   // name -> fullName: old clients break
```

```figure
type: compare
caption: "Incompatibile o sicuro?"
columns:
  - title: "Sicuro"
    items:
      - "Aggiungere un nuovo campo"
      - "Aggiungere un nuovo endpoint"
      - "Aggiungere un parametro opzionale"
  - title: "Incompatibile"
    items:
      - "Rinominare o rimuovere un campo"
      - "Cambiare un tipo"
      - "Cambiare il significato di un valore"
```

```figure
type: flow
caption: "Una migrazione tranquilla."
items:
  - label: "Rilascia v2"
    note: "v1 continua a funzionare."
    icon: server
  - label: "Annuncia"
    note: "Dai una scadenza."
    icon: file
  - label: "I client migrano"
    note: "Con i loro tempi."
    icon: user
  - label: "Ritira v1"
    note: "Dopo la data."
    icon: check
```

## Errori comuni

- Fare modifiche incompatibili senza una versione.
- Tenere molte vecchie versioni per sempre.
- Non avvisare i client delle date di dismissione.

## Provalo tu stesso

Devi rinominare `name` in `fullName` in una risposta. Scrivi come lo rilasceresti in modo che le vecchie app continuino a funzionare.
