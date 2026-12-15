---
title: "Bases de datos NoSQL"
summary: 'Las bases NoSQL dejan las tablas fijas por otras formas: documentos, pares clave-valor, columnas anchas o grafos. Cada forma encaja mejor en algunos trabajos.'
---

## Formas distintas para trabajos distintos

NoSQL significa "no solo SQL". Estas bases guardan los datos en una forma más cercana a cómo los usa tu código, y muchas escalan entre servidores con más facilidad.

```js
// Document store (MongoDB): the order contains its items
{
  "_id": "o-1001",
  "customer": { "id": 7, "name": "Ana" },
  "items": [
    { "sku": "A1", "qty": 2, "price": 1500 },
    { "sku": "B2", "qty": 1, "price": 900 }
  ],
  "status": "paid"
}

// Key-value store (Redis)
SET session:abc123 "{\"userId\":7}" EX 3600
GET session:abc123
```

```figure
type: layers
caption: "Tipos principales."
items:
  - label: "Documento"
    note: "Registros tipo JSON (MongoDB)."
    icon: file
  - label: "Clave-valor"
    note: "Búsqueda rápida por clave (Redis)."
    icon: box
  - label: "Columna ancha"
    note: "Escrituras enormes (Cassandra)."
    icon: database
  - label: "Grafo"
    note: "Enlaces entre cosas (Neo4j)."
    icon: globe
```

```figure
type: compare
caption: "¿Relacional o NoSQL?"
columns:
  - title: "Relacional"
    items:
      - "Datos con muchas relaciones"
      - "Reglas fuertes y joins"
      - "Una opción segura por defecto"
  - title: "NoSQL"
    items:
      - "Datos flexibles o muy grandes"
      - "Acceso simple por clave"
      - "Escala entre muchos servidores"
```

## Errores comunes

- Elegir NoSQL por moda y luego necesitar joins.
- Copiar los mismos datos en muchos documentos sin plan para actualizarlos.
- Tratar una caché como una base de datos. Puede perder datos.

## Pruébalo tú mismo

Toma un blog con posts, autores y comentarios. Decide qué partes incrustarías en un documento y cuáles mantendrías separadas.
