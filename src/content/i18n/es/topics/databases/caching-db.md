---
title: "Caché de resultados de consultas"
summary: 'Una caché guarda respuestas populares en memoria rápida para que la base de datos trabaje menos. Lo difícil es mantener los datos en caché actualizados.'
---

## Recuerda las respuestas

```javascript
// Cache-aside with Redis (Node.js)
async function getProduct(id) {
  const key = `product:${id}`;

  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);          // hit: fast

  const product = await db.query('SELECT * FROM products WHERE id = $1', [id]);   // miss
  await redis.set(key, JSON.stringify(product), { EX: 300 });   // expire in 5 min
  return product;
}

async function updateProduct(id, data) {
  await db.query('UPDATE products SET name = $2 WHERE id = $1', [id, data.name]);
  await redis.del(`product:${id}`);               // invalidate so nobody reads old data
}
```

```figure
type: flow
caption: "Cache-aside."
items:
  - label: "La app consulta la caché"
    note: "Redis o memoria."
    icon: gear
  - label: "Acierto"
    note: "Se devuelve al instante."
    icon: check
  - label: "Fallo"
    note: "Se pregunta a la base de datos."
    icon: database
  - label: "Guardar en caché"
    note: "Con tiempo de expiración."
    icon: box
```

```figure
type: compare
caption: "¿Fresco o rápido?"
columns:
  - title: "Expiración corta"
    items:
      - "Datos más frescos"
      - "Más carga en la base de datos"
      - "Bueno para datos que cambian rápido"
  - title: "Expiración larga"
    items:
      - "Menos consultas a la base de datos"
      - "Riesgo de datos viejos"
      - "Bueno para datos que cambian poco"
```

Frase famosa: solo hay dos cosas difíciles en informática, y la invalidación de caché es una de ellas. Pon siempre una expiración como red de seguridad.

## Errores comunes

- Usar caché sin expiración ni invalidación.
- Cachear datos distintos por usuario bajo una sola clave compartida.
- Golpear la base de datos de golpe cuando expira una clave popular (una "estampida").

## Pruébalo tú mismo

Añade una caché a un endpoint lento, mide el tiempo de respuesta con y sin ella, e invalídala al actualizar.
