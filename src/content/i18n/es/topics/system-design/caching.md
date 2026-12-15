---
title: "Caché"
summary: 'Una caché guarda una copia de datos lentos de obtener, para que la próxima respuesta sea rápida. Lo difícil es mantenerla fresca.'
---

## Respuestas rápidas desde memoria

```javascript
Cache: keep a copy of expensive results close by

Request -> Cache hit?  yes -> return (fast, ~1 ms)
                        no  -> database (slow, ~50 ms) -> store in cache -> return

// Cache-aside pattern (Node + Redis)
async function getUser(id) {
  const key = `user:${id}`;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);                       // cache hit
  const user = await db.users.findById(id);              // cache miss
  await redis.set(key, JSON.stringify(user), 'EX', 300); // expire in 5 min (TTL)
  return user;
}
async function updateUser(id, data) {
  await db.users.update(id, data);
  await redis.del(`user:${id}`);                         // invalidate on write
}

Where caches live: browser, CDN, app memory, Redis/Memcached, database buffer.
Hit rate = hits / requests. Aim for 90%+ on hot data.
Eviction: LRU removes the least recently used when full.
"There are only two hard things: cache invalidation and naming things." 
```

```figure
type: flow
caption: "Cache-aside."
items:
  - label: "Petición"
    note: "Pide datos."
    icon: user
  - label: "Revisa la caché"
    note: "Un acierto responde ya."
    icon: box
  - label: "Si falla: base de datos"
    note: "Más lento."
    icon: database
  - label: "Guarda y devuelve"
    note: "La próxima vez es rápido."
    icon: check
```

```figure
type: layers
caption: "Dónde usar caché."
items:
  - label: "Navegador"
    note: "Lo más cerca del usuario."
    icon: browser
  - label: "CDN"
    note: "Cerca del usuario."
    icon: cloud
  - label: "App o Redis"
    note: "Compartida y rápida."
    icon: server
  - label: "Búfer de la base de datos"
    note: "Dentro de la BD."
    icon: database
```

## Errores comunes

- Sin expiración (TTL) ni invalidación, y los usuarios ven datos viejos.
- Cachear datos distintos para cada usuario bajo una misma clave compartida.
- Una estampida de caché: muchas peticiones rellenan a la vez la misma clave expirada.

## Pruébalo tú mismo

Añade una caché de Redis de 60 segundos a un endpoint lento y compara los tiempos de respuesta.
