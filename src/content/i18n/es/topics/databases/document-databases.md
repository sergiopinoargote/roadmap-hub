---
title: "Bases de datos de documentos"
summary: 'Una base de datos de documentos guarda documentos flexibles tipo JSON. Los datos que lees juntos viven juntos, sin necesidad de joins.'
---

## Guarda los datos como se usan

```javascript
// MongoDB: one document holds the whole order, nested
db.orders.insertOne({
  customer: { id: 7, name: 'Ana' },
  items: [
    { sku: 'A1', qty: 2, price: 9.5 },
    { sku: 'B4', qty: 1, price: 20 }
  ],
  status: 'paid',
  createdAt: new Date()
});

// Find
db.orders.find({ status: 'paid', 'items.sku': 'A1' });

// Update one field
db.orders.updateOne({ _id: id }, { $set: { status: 'shipped' } });

// Index to keep it fast
db.orders.createIndex({ 'customer.id': 1 });
```

```figure
type: compare
caption: "¿Filas o documentos?"
columns:
  - title: "Filas relacionales"
    items:
      - "Columnas fijas"
      - "Datos repartidos en muchas tablas"
      - "Joins y esquema estricto"
  - title: "Documentos"
    items:
      - "Campos flexibles"
      - "Datos anidados en un solo lugar"
      - "Fácil cambiar la forma"
```

```figure
type: layers
caption: "Buenos usos."
items:
  - label: "Contenido y catálogos"
    note: "Elementos con campos distintos."
    icon: file
  - label: "Productos que cambian rápido"
    note: "El esquema cambia a menudo."
    icon: gear
  - label: "Datos que se leen juntos"
    note: "Un pedido con sus ítems."
    icon: box
```

MongoDB y Firestore son ejemplos. Los documentos aún pueden validarse con un esquema, y sigues necesitando índices.

## Errores comunes

- Incrustar datos que crecen sin límite, como todos los comentarios de un post.
- Duplicar datos y nunca mantener las copias sincronizadas.
- Elegir documentos cuando necesitas muchas transacciones entre tablas y reportes.

## Pruébalo tú mismo

Modela un catálogo de productos en documentos: un libro, un teléfono y una camisa, cada uno con campos distintos.
