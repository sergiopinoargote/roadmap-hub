---
title: "Diseño de APIs"
summary: 'Una buena API es predecible: sustantivos para recursos, métodos HTTP para acciones, los códigos de estado correctos, errores claros, paginación y versiones.'
---

## Hazla fácil de adivinar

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
caption: "Una petición para crear."
items:
  - label: "POST /books"
    note: "El cliente envía datos."
    icon: globe
  - label: "Valida y autoriza"
    note: "Rechaza entrada mala."
    icon: lock
  - label: "Guarda"
    note: "Escritura en la base de datos."
    icon: database
  - label: "201 Created"
    note: "Devuelve el nuevo elemento."
    icon: check
```

```figure
type: layers
caption: "Lista de comprobación."
items:
  - label: "Recursos"
    note: "Sustantivos en plural."
    icon: file
  - label: "Códigos de estado"
    note: "Honestos y exactos."
    icon: check
  - label: "Paginación y filtros"
    note: "Para listas."
    icon: gear
  - label: "Versionado"
    note: "No rompas a los clientes."
    icon: box
```

## Errores comunes

- Verbos en las URL como `/getUsers`.
- Devolver siempre 200, incluso con errores.
- Cambiar las respuestas sobre la marcha y romper a los clientes existentes.

## Pruébalo tú mismo

Diseña los endpoints de una app de tareas y lista los códigos de estado que puede devolver cada uno.
