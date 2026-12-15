---
title: "Disponibilità e ridondanza"
summary: 'La disponibilità è la quota di tempo in cui un sistema funziona. Più disponibilità richiede ridondanza, ripristino automatico e rilasci sicuri, e ogni nove in più costa molto di più.'
---

## Conta i nove

```text
Availability = uptime / total time

99%     -> 3.65 days of downtime per year
99.9%   -> 8.76 hours per year       ("three nines")
99.99%  -> 52 minutes per year
99.999% -> 5 minutes per year        (very expensive)

Components in a chain multiply:  99.9% x 99.9% x 99.9% = 99.7%
Redundant copies in parallel improve it: two 99% servers -> 1 - (0.01 x 0.01) = 99.99%

How to raise it
1. Remove single points of failure: 2+ app servers, replicated DB, 2+ load balancers
2. Spread across zones (data centers), then regions for the most critical systems
3. Health checks + automatic failover
4. Safe deploys: rolling or canary releases, quick rollback
5. Graceful degradation: if recommendations fail, still show the product page
6. Back up and TEST the restore

SLI (what you measure)  -> % of requests answered under 300 ms without errors
SLO (your goal)         -> 99.9% over 30 days
SLA (a contract)        -> refund if below 99.5%
Error budget = 100% - SLO: the downtime you can "spend" on releases.
```

```figure
type: layers
caption: "Modi per aumentarla."
items:
  - label: "Nessun punto unico di guasto"
    note: "Due o più di tutto."
    icon: server
  - label: "Più zone"
    note: "Sopravvive alla perdita di un data center."
    icon: cloud
  - label: "Health check e failover"
    note: "Ripristina in automatico."
    icon: gear
  - label: "Rilasci sicuri"
    note: "Canary e rollback."
    icon: check
```

```figure
type: flow
caption: "Una zona si guasta."
items:
  - label: "La zona A cade"
    note: "Server persi."
    icon: warning
  - label: "L'health check fallisce"
    note: "Rilevato in secondi."
    icon: gear
  - label: "Il traffico si sposta"
    note: "Sulla zona B."
    icon: cloud
  - label: "Il servizio continua"
    note: "Gli utenti quasi non se ne accorgono."
    icon: check
```

## Errori comuni

- Server ridondanti ma un database condiviso come punto unico di guasto.
- Non testare mai failover e ripristini.
- Promettere 99,99% senza il budget per rispettarlo.

## Provalo tu stesso

Calcola il downtime annuo di un servizio al 99,95% e la disponibilità di due server al 99,5% in parallelo.
