---
title: "Sharding e partizionamento"
summary: 'Lo sharding divide un grande insieme di dati tra più database, così nessun server li contiene tutti. Scala scritture e archiviazione, a un alto costo di complessità.'
---

## Dividi per chiave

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
caption: "Instradare una query."
items:
  - label: "Richiesta"
    note: "Ha un id utente."
    icon: user
  - label: "Funzione di shard"
    note: "hash(id) % N."
    icon: gear
  - label: "Shard giusto"
    note: "Contiene quei dati."
    icon: database
  - label: "Risultato"
    note: "Torna all'app."
    icon: check
```

```figure
type: layers
caption: "Strategie di shard."
items:
  - label: "Intervallo"
    note: "Per intervalli di ID o data."
    icon: box
  - label: "Hash"
    note: "Distribuzione uniforme."
    icon: gear
  - label: "Directory"
    note: "Una tabella di ricerca."
    icon: file
  - label: "Geografia"
    note: "Una regione per shard."
    icon: globe
```

## Errori comuni

- Una cattiva chiave di shard che crea uno shard caldo e sovraccarico.
- Fare sharding troppo presto, prima di provare indici, cache e repliche.
- Query che richiedono dati da molti shard insieme.

## Provalo tu stesso

Scrivi una funzione che assegna 10 id utente a 3 shard e conta quanto si distribuiscono in modo uniforme.
