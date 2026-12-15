---
title: "Caché"
summary: 'Una caché guarda una copia de resultados lentos o costosos para que la siguiente petición sea rápida. Lo difícil es saber cuándo la copia está desactualizada.'
---

## Recuerda la respuesta

Si muchos usuarios piden los mismos datos, ¿por qué preguntar a la base de datos cada vez? Guarda el resultado en memoria rápida y sirve la copia.

```js
const cache = new Map();           // in real apps use Redis

async function getProduct(id) {
  const key = 'product:' + id;

  if (cache.has(key)) return cache.get(key);          // 1. hit

  const product = await db.products.findById(id);     // 2. miss: ask the database
  cache.set(key, product);                            // 3. remember it
  setTimeout(() => cache.delete(key), 60_000);        // expire after 60 s
  return product;
}

async function updateProduct(id, data) {
  await db.products.update(id, data);
  cache.delete('product:' + id);                      // invalidate on change
}
```

```figure
type: flow
caption: "Acierto y fallo de caché."
items:
  - label: "Petición"
    note: "Pide el producto 7."
    icon: browser
  - label: "Caché"
    note: "¿Está? Acierto: devuelve."
    icon: box
  - label: "Base de datos"
    note: "Fallo: búscalo."
    icon: database
  - label: "Guardar"
    note: "Para la próxima vez."
    icon: check
```

```figure
type: layers
caption: "Dónde viven las cachés."
items:
  - label: "Navegador"
    note: "Cabeceras Cache-Control."
    icon: browser
  - label: "CDN"
    note: "Cerca del usuario."
    icon: cloud
  - label: "Memoria de la app o Redis"
    note: "Compartida entre servidores."
    icon: server
  - label: "Base de datos"
    note: "Sus propios búferes."
    icon: database
```

"Solo hay dos cosas difíciles: invalidar cachés y poner nombres." Elige un tiempo de expiración (TTL) y borra la clave cuando cambien los datos.

## Errores comunes

- Cachear datos que cambian a menudo o que son privados de cada usuario.
- Sin caducidad, y los datos viejos viven para siempre.
- Estampida: muchas peticiones rellenan a la vez la misma clave caducada.

## Pruébalo tú mismo

Añade una caché de 30 segundos a una función lenta. Mide el tiempo de la primera y segunda llamada y luego bórrala al actualizar.
