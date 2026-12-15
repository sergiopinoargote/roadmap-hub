---
title: "Archivi chiave-valore"
summary: 'Un key-value store funziona come un dizionario gigante: dai una chiave, ottieni un valore, molto velocemente. Redis lo tiene in memoria.'
---

## Cerca per chiave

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
caption: "A cosa serve Redis."
items:
  - label: "Cache"
    note: "Copie veloci dei dati."
    icon: box
  - label: "Sessioni"
    note: "Chi ha fatto l'accesso."
    icon: user
  - label: "Contatori e limiti"
    note: "Limitare le richieste."
    icon: gear
  - label: "Code e classifiche"
    note: "Liste e set ordinati."
    icon: database
```

```figure
type: compare
caption: "Key-value o SQL?"
columns:
  - title: "Key-value"
    items:
      - "Solo ricerca per chiave"
      - "Estremamente veloce"
      - "Niente join né query ricche"
  - title: "Database SQL"
    items:
      - "Query per qualsiasi colonna"
      - "Join e transazioni"
      - "Più lento della memoria"
```

Poiché i dati sono in memoria, possono perdersi al riavvio se non attivi la persistenza. Tratta Redis come un aiutante, non come l'unica copia di dati importanti.

## Errori comuni

- Salvare dati importanti solo in Redis senza persistenza.
- Chiavi senza uno schema chiaro come `user:7:profile`.
- Non impostare mai una scadenza, così la memoria si riempie.

## Provalo tu stesso

Installa Redis, salva una sessione con scadenza di 60 secondi e guardala sparire.
