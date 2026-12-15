---
title: "Almacenes clave-valor"
summary: 'Un almacén clave-valor funciona como un diccionario gigante: das una clave, obtienes un valor, muy rápido. Redis lo mantiene en memoria.'
---

## Busca por clave

```bash
# Redis: key -> value, in memory
SET session:abc123 '{"userId":7}' EX 3600     # expires in 1 hour
GET session:abc123

INCR page:home:views                            # atomic counter
HSET user:7 name Ana city Madrid                # a small hash (fields)
HGETALL user:7

LPUSH queue:emails job1                         # lists as queues
SADD online:users 7 9 12                        # sets
ZADD leaderboard 1500 ana 1320 luis             # sorted set for rankings
ZREVRANGE leaderboard 0 2 WITHSCORES            # top 3
```

```figure
type: layers
caption: "Para qué se usa Redis."
items:
  - label: "Caché"
    note: "Copias rápidas de datos."
    icon: box
  - label: "Sesiones"
    note: "Quién ha iniciado sesión."
    icon: user
  - label: "Contadores y límites"
    note: "Limitar peticiones."
    icon: gear
  - label: "Colas y rankings"
    note: "Listas y conjuntos ordenados."
    icon: database
```

```figure
type: compare
caption: "¿Clave-valor o SQL?"
columns:
  - title: "Clave-valor"
    items:
      - "Solo búsqueda por clave"
      - "Extremadamente rápido"
      - "Sin joins ni consultas ricas"
  - title: "Base de datos SQL"
    items:
      - "Consulta por cualquier columna"
      - "Joins y transacciones"
      - "Más lenta que la memoria"
```

Como los datos están en memoria, pueden perderse al reiniciar si no activas la persistencia. Trata a Redis como un ayudante, no como tu única copia de datos importantes.

## Errores comunes

- Guardar datos importantes solo en Redis sin persistencia.
- Claves sin un patrón claro como `user:7:profile`.
- Nunca poner expiración, y que la memoria se llene.

## Pruébalo tú mismo

Instala Redis, guarda una sesión con 60 segundos de expiración y mírala desaparecer.
