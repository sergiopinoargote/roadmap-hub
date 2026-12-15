---
title: "Estrategias de despliegue"
summary: 'Las estrategias de despliegue deciden cómo llega una nueva versión a los usuarios: rolling, blue-green, canary y feature flags. Elige según el riesgo y el costo que aceptas.'
---

## Lanza sin romper a los usuarios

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
caption: "Estrategias."
items:
  - label: "Recrear"
    note: "Simple, con caída de servicio."
    icon: warning
  - label: "Rolling"
    note: "Reemplaza pocos a la vez."
    icon: gear
  - label: "Blue-green"
    note: "Cambia entre dos entornos."
    icon: cloud
  - label: "Canary"
    note: "Sube el tráfico poco a poco."
    icon: check
  - label: "Feature flags"
    note: "Despliega apagado, lanza después."
    icon: box
```

```figure
type: flow
caption: "Un lanzamiento canary."
items:
  - label: "Despliega la versión nueva"
    note: "Junto a la antigua."
    icon: server
  - label: "Envía el 5% del tráfico"
    note: "Vigila errores y latencia."
    icon: gear
  - label: "¿Sana?"
    note: "Aumenta gradualmente."
    icon: check
  - label: "¿Problema?"
    note: "Revierte de inmediato."
    icon: warning
```

## Errores comunes

- Un cambio de base de datos que la versión antigua no puede leer, lo que bloquea el rollback.
- Sin métricas, y un canary no distingue lo bueno de lo malo.
- No tener un plan de rollback probado.

## Pruébalo tú mismo

Describe cómo lanzarías una nueva página de pago al 5% de usuarios con un feature flag y una vía de vuelta.
