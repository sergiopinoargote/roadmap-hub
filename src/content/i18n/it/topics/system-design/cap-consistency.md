---
title: "CAP e coerenza"
summary: 'Il teorema CAP dice che quando la rete si divide, un sistema deve scegliere tra restare consistente e restare disponibile.'
---

## Corretto o sempre in risposta?

```text
CAP theorem: when the network splits (a Partition), you must choose

C  Consistency:  every read sees the latest write
A  Availability: every request gets an answer
P  Partition tolerance: the system keeps working when nodes cannot talk

Networks DO fail, so P is a given. The real choice during a partition:
CP  refuse or wait to stay correct   (bank balance, inventory, leader election)
AP  answer with maybe-stale data     (social feed, likes, shopping cart, DNS)

Example: two data centers lose their link
 - CP system: the smaller side stops accepting writes, no conflicts
 - AP system: both sides accept writes, then merge later (conflict rules needed)

Consistency levels you will meet
- Strong:        read always sees the latest write (slower, may be unavailable)
- Eventual:      replicas converge "soon" if no new writes
- Read-your-writes, monotonic reads: useful middle ground

-- Tunable (Cassandra): quorum = majority
-- W + R > N  -> strong reads (N=3, W=2, R=2)
```

```figure
type: compare
caption: "Durante una partizione."
columns:
  - title: "CP: consistente"
    items:
      - "Può rifiutare richieste"
      - "Non mostra mai dati errati"
      - "Denaro, scorte, lock"
  - title: "AP: disponibile"
    items:
      - "Risponde sempre"
      - "Può mostrare dati vecchi"
      - "Feed, like, carrelli"
```

```figure
type: layers
caption: "Livelli di consistenza."
items:
  - label: "Forte"
    note: "Sempre l'ultima scrittura."
    icon: lock
  - label: "Leggere le proprie scritture"
    note: "Vedi le tue modifiche."
    icon: user
  - label: "Eventuale"
    note: "Converge nel tempo."
    icon: cloud
```

## Errori comuni

- Pensare di poter scegliere tutte e tre: C, A e P.
- Usare consistenza forte ovunque, anche per i like.
- Usare consistenza eventuale per il denaro.

## Provalo tu stesso

Per cinque funzioni di un negozio (carrello, pagamento, recensioni, scorte, ricerca), scegli CP o AP e spiega perché.
