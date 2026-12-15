---
title: "Versionado de APIs"
summary: 'El versionado permite cambiar una API sin romper las apps que ya la usan.'
---

## Cambia sin romper

Cuando los clientes ya usan tu API, no puedes renombrar o quitar cosas libremente. Añadir suele ser seguro. Cambiar o quitar es un **cambio incompatible** y necesita una nueva versión.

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
caption: "¿Incompatible o seguro?"
columns:
  - title: "Seguro"
    items:
      - "Añadir un campo nuevo"
      - "Añadir un endpoint nuevo"
      - "Añadir un parámetro opcional"
  - title: "Incompatible"
    items:
      - "Renombrar o quitar un campo"
      - "Cambiar un tipo"
      - "Cambiar el significado de un valor"
```

```figure
type: flow
caption: "Una migración tranquila."
items:
  - label: "Publica v2"
    note: "v1 sigue funcionando."
    icon: server
  - label: "Anuncia"
    note: "Da una fecha límite."
    icon: file
  - label: "Los clientes migran"
    note: "A su ritmo."
    icon: user
  - label: "Retira v1"
    note: "Después de la fecha."
    icon: check
```

## Errores comunes

- Hacer cambios incompatibles sin una versión.
- Mantener muchas versiones viejas para siempre.
- No avisar a los clientes de las fechas de retirada.

## Pruébalo tú mismo

Debes renombrar `name` a `fullName` en una respuesta. Escribe cómo lo desplegarías para que las apps viejas sigan funcionando.
