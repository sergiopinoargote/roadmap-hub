---
title: "Progettazione delle API"
summary: 'Una buona API è prevedibile: nomi per le risorse, metodi HTTP per le azioni, i codici di stato giusti, errori chiari, paginazione e versioni.'
---

## Rendila facile da indovinare

```javascript
REST API design: resources are nouns, HTTP methods are verbs

GET    /api/v1/books            list (with ?page=2&limit=20&sort=title)
GET    /api/v1/books/42         read one
POST   /api/v1/books            create       -> 201 Created + Location header
PUT    /api/v1/books/42         replace      PATCH changes only some fields
DELETE /api/v1/books/42         remove       -> 204 No Content

Status codes: 200 OK, 201 Created, 204 No Content, 400 Bad input, 401 Not signed in,
              403 Not allowed, 404 Not found, 409 Conflict, 429 Too many requests, 500 Server error

// A consistent error body
{ "error": { "code": "VALIDATION_ERROR", "message": "title is required", "field": "title" } }

// Express
app.post('/api/v1/books', requireAuth, async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'title is required' } });
  const book = await db.books.create({ title });
  res.status(201).location(`/api/v1/books/${book.id}`).json(book);
});

Good habits: version the API (/v1), paginate lists, validate every input, use HTTPS,
rate limit, keep names consistent, document with OpenAPI.
```

```figure
type: flow
caption: "Una richiesta di creazione."
items:
  - label: "POST /books"
    note: "Il client invia dati."
    icon: globe
  - label: "Valida e autorizza"
    note: "Rifiuta input errato."
    icon: lock
  - label: "Salva"
    note: "Scrittura nel database."
    icon: database
  - label: "201 Created"
    note: "Restituisce il nuovo elemento."
    icon: check
```

```figure
type: layers
caption: "Lista di controllo."
items:
  - label: "Risorse"
    note: "Nomi al plurale."
    icon: file
  - label: "Codici di stato"
    note: "Onesti ed esatti."
    icon: check
  - label: "Paginazione e filtri"
    note: "Per le liste."
    icon: gear
  - label: "Versioni"
    note: "Non rompere i client."
    icon: box
```

## Errori comuni

- Verbi negli URL come `/getUsers`.
- Restituire sempre 200, anche con errori.
- Cambiare le risposte sul posto e rompere i client esistenti.

## Provalo tu stesso

Progetta gli endpoint di un'app di to-do ed elenca i codici di stato che ognuno può restituire.
