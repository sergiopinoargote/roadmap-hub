---
title: "Gestión de costes"
summary: 'Las facturas de la nube crecen en silencio. Etiqueta recursos, fija presupuestos y alertas, ajusta tamaños, apaga lo inactivo y usa descuentos para cargas estables.'
---

## Vigila el contador

```text
Cloud costs: pay-as-you-go can surprise you

Big cost drivers: compute (VMs), data transfer OUT of the cloud, storage that grows forever,
managed databases, idle resources, unused disks and IP addresses

How to control it
1. TAG everything: team, project, environment  ->  see who spends what
2. Set budgets and alerts BEFORE you need them (e.g. alert at 80% of $500/month)
3. Right-size: a 4 vCPU server at 5% load should be 1 vCPU
4. Turn off non-production at night and on weekends
5. Autoscale instead of sizing for the peak
6. Commitments: Savings Plans / Reserved Instances (1 to 3 years) save 30-70% on steady load
7. Spot / preemptible instances for fault-tolerant jobs (up to ~90% cheaper)
8. Storage lifecycle: move old data to cold storage, delete what you do not need
9. Watch data transfer: keep traffic inside one region, use a CDN

# Tag and find idle resources (AWS CLI)
aws ec2 create-tags --resources i-0abc123 --tags Key=team,Value=shop Key=env,Value=dev
aws ec2 describe-volumes --filters Name=status,Values=available   # disks attached to nothing

Practice: FinOps = engineers, finance and product review the bill together every month.
```

```figure
type: flow
caption: "Ciclo de costos."
items:
  - label: "Etiqueta y mide"
    note: "Quién gasta qué."
    icon: file
  - label: "Encuentra desperdicio"
    note: "Inactivo y sobredimensionado."
    icon: warning
  - label: "Optimiza"
    note: "Ajusta, programa, compromete."
    icon: gear
  - label: "Revisa cada mes"
    note: "Repite."
    icon: check
```

```figure
type: layers
caption: "Ahorros principales."
items:
  - label: "Ajustar tamaño"
    note: "Según el uso real."
    icon: server
  - label: "Programar apagado"
    note: "Noches y fines de semana."
    icon: gear
  - label: "Compromisos"
    note: "Descuentos por carga estable."
    icon: database
  - label: "Instancias spot"
    note: "Baratas e interrumpibles."
    icon: cloud
```

## Errores comunes

- Sin alertas de presupuesto, y la primera señal es la factura.
- Olvidar entornos de prueba, discos sin conectar y snapshots viejos.
- Ignorar los costos de transferencia de datos.

## Pruébalo tú mismo

Crea una alerta de presupuesto mensual en tu cuenta cloud y etiqueta un recurso por equipo.
