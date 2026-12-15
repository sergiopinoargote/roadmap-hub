---
title: "Regiones y zonas de disponibilidad"
summary: 'Una región es un área geográfica con varias zonas de disponibilidad separadas. Reparte entre zonas para resistir la caída de un centro de datos y entre regiones para las mayores caídas.'
---

## Dónde vive tu app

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
caption: "Geografía."
items:
  - label: "Región"
    note: "Un área geográfica."
    icon: globe
  - label: "Zona de disponibilidad"
    note: "Centros de datos separados."
    icon: server
  - label: "Ubicación de borde"
    note: "Sitios de CDN y DNS."
    icon: cloud
```

```figure
type: compare
caption: "¿Zonas o regiones?"
columns:
  - title: "Varias zonas"
    items:
      - "Resiste perder un centro de datos"
      - "Baja latencia entre zonas"
      - "Estándar en producción"
  - title: "Varias regiones"
    items:
      - "Resiste una caída regional"
      - "Sirve a usuarios lejanos"
      - "Más costo y complejidad"
```

## Errores comunes

- Ejecutar todo en una zona y llamarlo alta disponibilidad.
- Elegir una región sin revisar la ley de residencia de datos.
- Ir a multirregión antes de que la app sea multizona.

## Pruébalo tú mismo

Busca las regiones más cercanas a tus usuarios, haz ping y compara latencia y precio.
