---
title: "JSON"
summary: 'JSON es el formato habitual para los datos de una API. Mantén la forma de tus respuestas clara e igual en toda la API.'
---

## La forma de tus datos

Una API es una promesa sobre formas. Los clientes dependen de nombres y tipos de campos, así que elígelos con cuidado.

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

- Usa un solo estilo de nombres, como `camelCase`.
- Envía fechas como texto ISO 8601 en UTC.
- Usa arrays y objetos reales, no texto que haya que volver a analizar.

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
caption: "¿Consistente o desordenado?"
columns:
  - title: "Consistente"
    items:
      - "La misma forma de error en todas partes"
      - "El mismo estilo de nombres"
      - "Los clientes escriben un solo manejador"
  - title: "Desordenado"
    items:
      - "Formas de error distintas"
      - "Estilos de nombres mezclados"
      - "Los clientes necesitan casos especiales"
```

## Errores comunes

- Devolver `null` en un sitio y un campo ausente en otro.
- Enviar dinero como float. Usa céntimos como enteros.
- Enviar respuestas enormes sin paginación.

## Pruébalo tú mismo

Diseña el JSON de la respuesta de una lista de productos con paginación: elementos, total y página siguiente.
