---
title: "Pratiche SRE"
summary: 'L''SRE applica l''ingegneria del software alle operations. Usa SLI e SLO per fissare un obiettivo di affidabilità e un error budget per bilanciare nuove funzioni e stabilità.'
---

## Affidabilità con i numeri

```yaml
SRE (Site Reliability Engineering): treat operations as a software problem, with numbers

SLI  Service Level Indicator   a measurement:   % of requests that succeed in under 300 ms
SLO  Service Level Objective   your target:     99.9% of requests good over 30 days
SLA  Service Level Agreement   a contract with penalties, looser than the SLO (e.g. 99.5%)

Error budget = 100% - SLO = 0.1%   ->  about 43 minutes of "bad" per 30 days (at 99.9%)
- Budget left: ship features faster, take risks
- Budget spent: freeze risky releases, work on reliability
This turns "reliability vs speed" from an argument into a shared number.

Burn-rate alert: page when you consume the budget much faster than planned (e.g. 2% of the monthly budget in 1 hour).

Toil = manual, repetitive, automatable work with no lasting value. Keep it under ~50% of SRE time; automate the rest.

Practices
- Monitoring on golden signals, alerts on SLO burn
- Incident response + blameless postmortems, with tracked action items
- Capacity planning and load testing; gradual rollouts; automatic rollback
- On-call that is sustainable: rotations, handoffs, runbooks, compensation, limits on pages per shift
- Chaos engineering / game days: break things on purpose to learn
- Production readiness reviews before a new service launches

# Example SLO definition
service: checkout
sli: good_requests / valid_requests    # good = status < 500 and latency < 300 ms
slo: 99.9
window: 30d
Pick SLOs users would notice, not 100%. 100% is the wrong target: it is too costly and blocks all change.
```

```figure
type: layers
caption: "Termini chiave."
items:
  - label: "SLI"
    note: "Ciò che misuri."
    icon: database
  - label: "SLO"
    note: "L'obiettivo che fissi."
    icon: check
  - label: "SLA"
    note: "Un contratto con penali."
    icon: file
  - label: "Error budget"
    note: "L'inaffidabilità consentita."
    icon: warning
```

```figure
type: flow
caption: "Usare il budget."
items:
  - label: "Misura l'SLI"
    note: "Richieste buone contro il totale."
    icon: database
  - label: "Confronta con l'SLO"
    note: "Budget rimasto?"
    icon: gear
  - label: "Budget rimasto"
    note: "Rilascia più in fretta."
    icon: check
  - label: "Budget esaurito"
    note: "Concentrati sull'affidabilità."
    icon: warning
```

## Errori comuni

- Puntare al 100%, troppo costoso e blocca ogni cambiamento.
- SLO su numeri interni che gli utenti non sentono.
- Lasciare crescere il toil finché il team spegne solo incendi.

## Provalo tu stesso

Definisci un SLI e un SLO per un servizio che conosci e calcola quanti minuti di error budget ha al mese.
