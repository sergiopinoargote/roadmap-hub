---
title: "Sharding y particionado"
summary: 'El sharding divide un gran conjunto de datos entre varias bases de datos, de modo que ningún servidor lo guarda todo. Escala escrituras y almacenamiento, a un alto costo de complejidad.'
---

## Divide por una clave

```javascript
Sharding: split ONE big dataset across several databases

Users 1..4,000,000      -> shard A
Users 4,000,001..8M     -> shard B      (range)
shard = hash(user_id) % 4                (hash: spreads evenly)
shard = lookup_table[tenant_id]          (directory: flexible)

// Route a query to the right shard
const SHARDS = [dbA, dbB, dbC, dbD];
function shardFor(userId) { return SHARDS[hash(userId) % SHARDS.length]; }
const user = await shardFor(42).query('SELECT * FROM users WHERE id = $1', [42]);

Choose the shard key carefully
- High cardinality and even spread (user_id good; country bad: one country is huge)
- Most queries should hit ONE shard (include the key)
Costs
- Cross-shard joins and transactions are hard or slow
- Adding shards means moving data: use consistent hashing or many small virtual shards
- More operations work: backups, schema changes, monitoring per shard

Try first: indexes, caching, read replicas, bigger machine. Shard last.
```

```figure
type: flow
caption: "Enrutar una consulta."
items:
  - label: "Petición"
    note: "Trae un id de usuario."
    icon: user
  - label: "Función de shard"
    note: "hash(id) % N."
    icon: gear
  - label: "Shard correcto"
    note: "Guarda esos datos."
    icon: database
  - label: "Resultado"
    note: "Vuelve a la app."
    icon: check
```

```figure
type: layers
caption: "Estrategias de shard."
items:
  - label: "Rango"
    note: "Por rangos de ID o fecha."
    icon: box
  - label: "Hash"
    note: "Reparto uniforme."
    icon: gear
  - label: "Directorio"
    note: "Una tabla de consulta."
    icon: file
  - label: "Geografía"
    note: "Una región por shard."
    icon: globe
```

## Errores comunes

- Una mala clave de shard que crea un shard caliente y sobrecargado.
- Hacer sharding demasiado pronto, antes de probar índices, cachés y réplicas.
- Consultas que necesitan datos de muchos shards a la vez.

## Pruébalo tú mismo

Escribe una función que asigne 10 ids de usuario a 3 shards y cuenta qué tan parejo se reparten.
