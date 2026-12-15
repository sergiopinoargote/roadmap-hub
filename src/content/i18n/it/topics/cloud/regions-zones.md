---
title: "Regioni e zone di disponibilità"
summary: 'Una regione è un''area geografica con più zone di disponibilità separate. Distribuisci tra zone per sopravvivere al guasto di un data center e tra regioni per i blackout più grandi.'
---

## Dove vive la tua app

```text
Regions and Availability Zones (AZ)

Region        a geographic area with several data centers   (eu-west-1 Ireland, us-east-1 Virginia)
Availability  one or more separate data centers inside a region, with own power, cooling and network.
Zone (AZ)     Zones are connected by fast, low-latency links (a few ms).
Edge location a small site for CDN and DNS, many cities

        Region eu-west-1
   ┌──────────┬──────────┬──────────┐
   │  AZ a    │  AZ b    │  AZ c    │      Spread across AZs  -> survive a data center failure
   └──────────┴──────────┴──────────┘      Spread across Regions -> survive a regional outage

How to choose a region
1. Latency: close to your users (ping times)
2. Law and privacy: data residency (e.g. EU personal data stays in the EU, GDPR)
3. Services: not every feature exists in every region
4. Price: differs between regions
5. Resilience: a second region far away for disaster recovery

Cross-AZ traffic costs a little and adds ~1 ms; cross-region traffic costs more and adds tens of ms.
Rule: use 2 or 3 AZs for production. Add a second region only when the business needs it.
```

```figure
type: layers
caption: "Geografia."
items:
  - label: "Regione"
    note: "Un'area geografica."
    icon: globe
  - label: "Zona di disponibilità"
    note: "Data center separati."
    icon: server
  - label: "Edge location"
    note: "Siti di CDN e DNS."
    icon: cloud
```

```figure
type: compare
caption: "Zone o regioni?"
columns:
  - title: "Più zone"
    items:
      - "Sopravvive alla perdita di un data center"
      - "Bassa latenza tra zone"
      - "Standard in produzione"
  - title: "Più regioni"
    items:
      - "Sopravvive a un blackout regionale"
      - "Serve utenti lontani"
      - "Più costi e complessità"
```

## Errori comuni

- Eseguire tutto in una zona e chiamarla alta disponibilità.
- Scegliere una regione senza verificare la legge sulla residenza dei dati.
- Passare al multi-regione prima che l'app sia multi-zona.

## Provalo tu stesso

Trova le regioni più vicine ai tuoi utenti, fai ping e confronta latenza e prezzo.
