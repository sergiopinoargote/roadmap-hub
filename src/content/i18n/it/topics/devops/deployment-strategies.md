---
title: "Strategie di deployment"
summary: 'Le strategie di deployment decidono come una nuova versione raggiunge gli utenti: rolling, blue-green, canary e feature flag. Scegli in base al rischio e al costo che accetti.'
---

## Rilascia senza rompere gli utenti

```text
Deployment strategies: release without breaking users

Recreate       stop old, start new            simplest, has DOWNTIME
Rolling        replace instances a few at a time   no downtime; old and new run together briefly
Blue-green     two full environments: blue (live), green (new). Switch traffic at once; rollback = switch back
               + instant rollback, easy testing     - double the resources
Canary         send 1% -> 5% -> 25% -> 100% of traffic to the new version, watching errors and latency
               + limits the blast radius            - needs good metrics and routing
A/B testing    split users to compare BEHAVIOR (a product test, not only a safety measure)
Feature flags  ship the code OFF, turn the feature on later for chosen users; separate deploy from release

# Canary with Kubernetes + a service mesh / ingress (weights)
  stable: shop:1.4  weight 95
  canary: shop:1.5  weight 5

# Feature flag in code
if (flags.isEnabled('new-checkout', { userId })) { return newCheckout(); }
return oldCheckout();

Database changes: use EXPAND / CONTRACT so old and new code both work
1. Add the new column (nullable)  2. Deploy code that writes both  3. Backfill  4. Switch reads
5. Remove the old column in a later release.  Never rename or drop in the same release as the code change.

Always have: health checks, automatic rollback on error spikes, a tested manual rollback,
and the same artifact in every environment. Deploy small changes often: smaller changes are safer.
```

```figure
type: layers
caption: "Strategie."
items:
  - label: "Recreate"
    note: "Semplice, con downtime."
    icon: warning
  - label: "Rolling"
    note: "Sostituisce pochi alla volta."
    icon: gear
  - label: "Blue-green"
    note: "Passa tra due ambienti."
    icon: cloud
  - label: "Canary"
    note: "Aumenta il traffico piano piano."
    icon: check
  - label: "Feature flag"
    note: "Distribuisci spento, rilascia dopo."
    icon: box
```

```figure
type: flow
caption: "Un rilascio canary."
items:
  - label: "Distribuisci la nuova versione"
    note: "Accanto alla vecchia."
    icon: server
  - label: "Invia il 5% del traffico"
    note: "Osserva errori e latenza."
    icon: gear
  - label: "Sana?"
    note: "Aumenta gradualmente."
    icon: check
  - label: "Problema?"
    note: "Torna indietro subito."
    icon: warning
```

## Errori comuni

- Una modifica al database che la vecchia versione non sa leggere, bloccando il rollback.
- Nessuna metrica, così un canary non distingue buono da cattivo.
- Non avere un piano di rollback testato.

## Provalo tu stesso

Descrivi come rilasceresti una nuova pagina di checkout al 5% degli utenti con un feature flag e una via di ritorno.
