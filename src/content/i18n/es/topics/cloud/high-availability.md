---
title: "Alta disponibilidad"
summary: 'Alta disponibilidad significa diseñar para que el fallo de un servidor, disco o zona completa no detenga el servicio: sin puntos únicos de fallo, repartido en zonas y con recuperación automática.'
---

## Sin puntos únicos de fallo

```text
High availability (HA): keep the service up when parts fail

Single point of failure (SPOF) = one component whose failure stops everything. Remove them.

                 Load balancer (2+, managed)
                   /                \
      Zone A: app server      Zone B: app server
                   \                /
             Database: primary (A) + standby (B), automatic failover

Checklist
[ ] 2+ app instances in 2+ availability zones, in an auto scaling group
[ ] Load balancer with health checks
[ ] Database with a standby replica in another zone (Multi-AZ)
[ ] Shared storage is replicated (object storage is already multi-zone)
[ ] Stateless app: sessions in a shared store
[ ] Dependencies have timeouts, retries and fallbacks
[ ] Deploy with rolling updates, one zone at a time
[ ] Test: switch a zone off and watch (chaos testing)

# Terraform sketch: spread an auto scaling group over three zones
resource "aws_autoscaling_group" "app" {
  min_size = 2
  max_size = 6
  vpc_zone_identifier = [aws_subnet.a.id, aws_subnet.b.id, aws_subnet.c.id]
  health_check_type   = "ELB"
}
HA is about surviving failure now. Disaster recovery is about recovering after a big one.
```

```figure
type: layers
caption: "Diseño de alta disponibilidad."
items:
  - label: "Balanceador"
    note: "Con health checks."
    icon: gear
  - label: "Instancias en 2+ zonas"
    note: "Grupo de autoescalado."
    icon: server
  - label: "Base de datos en espera"
    note: "Failover automático."
    icon: database
  - label: "App sin estado"
    note: "Sesiones compartidas."
    icon: box
```

```figure
type: flow
caption: "Muere un servidor."
items:
  - label: "Falla el servidor"
    note: "Health check en rojo."
    icon: warning
  - label: "El balanceador deja de enviar"
    note: "Tráfico a los sanos."
    icon: gear
  - label: "Arranca uno nuevo"
    note: "Autoescalado."
    icon: box
  - label: "El servicio no se afecta"
    note: "Los usuarios siguen."
    icon: check
```

## Errores comunes

- Muchos servidores de app pero una sola instancia de base de datos.
- Dos servidores en la misma zona, y una caída de zona se lleva a ambos.
- No probar nunca la caída de una zona.

## Pruébalo tú mismo

Ejecuta dos copias de una app tras un balanceador, detén una y comprueba que el sitio sigue arriba.
