---
title: "Disponibilidad y redundancia"
summary: 'La disponibilidad es la proporción de tiempo que un sistema funciona. Más disponibilidad exige redundancia, recuperación automática y despliegues seguros, y cada nueve extra cuesta mucho más.'
---

## Cuenta los nueves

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
caption: "Formas de aumentarla."
items:
  - label: "Sin punto único de fallo"
    note: "Dos o más de todo."
    icon: server
  - label: "Varias zonas"
    note: "Sobrevive a perder un centro de datos."
    icon: cloud
  - label: "Health checks y failover"
    note: "Recupera de forma automática."
    icon: gear
  - label: "Despliegues seguros"
    note: "Canary y rollback."
    icon: check
```

```figure
type: flow
caption: "Una zona falla."
items:
  - label: "Cae la zona A"
    note: "Servidores perdidos."
    icon: warning
  - label: "Falla el health check"
    note: "Detectado en segundos."
    icon: gear
  - label: "El tráfico se mueve"
    note: "A la zona B."
    icon: cloud
  - label: "El servicio continúa"
    note: "Los usuarios casi no lo notan."
    icon: check
```

## Errores comunes

- Servidores redundantes pero una base de datos compartida como punto único de fallo.
- No probar nunca el failover ni las restauraciones.
- Prometer 99,99% sin presupuesto para cumplirlo.

## Pruébalo tú mismo

Calcula el tiempo de caída anual de un servicio al 99,95% y la disponibilidad de dos servidores al 99,5% en paralelo.
