---
title: "JSON"
summary: 'JSON è il formato abituale per i dati di un''API. Tieni la forma delle risposte chiara e uguale in tutta l''API.'
---

## La forma dei tuoi dati

Un'API è una promessa sulle forme. I client si basano su nomi e tipi dei campi, quindi sceglili con cura.

```json
{
  "id": 7,
  "name": "Ana",
  "email": "ana@example.com",
  "roles": ["admin", "editor"],
  "address": { "city": "Milan", "zip": "20100" },
  "createdAt": "2026-12-15T10:30:00Z"
}
```

- Usa un solo stile per i nomi, come `camelCase`.
- Invia le date come testo ISO 8601 in UTC.
- Usa array e oggetti veri, non testo da analizzare di nuovo.

```json
// Error responses should have one shape everywhere
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is not valid",
    "field": "email"
  }
}
```

```figure
type: compare
caption: "Coerente o disordinato?"
columns:
  - title: "Coerente"
    items:
      - "Stessa forma di errore ovunque"
      - "Stesso stile di nomi"
      - "I client scrivono un solo gestore"
  - title: "Disordinato"
    items:
      - "Forme di errore diverse"
      - "Stili di nomi mescolati"
      - "I client hanno bisogno di casi speciali"
```

## Errori comuni

- Restituire `null` in un posto e un campo mancante in un altro.
- Inviare denaro come float. Usa i centesimi come interi.
- Inviare risposte enormi senza paginazione.

## Provalo tu stesso

Progetta il JSON per la risposta di un elenco di prodotti con paginazione: elementi, totale e pagina successiva.
