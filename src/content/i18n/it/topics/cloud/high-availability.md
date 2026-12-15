---
title: "Alta disponibilità"
summary: 'L''alta disponibilità significa progettare in modo che il guasto di un server, disco o intera zona non fermi il servizio: nessun punto unico di guasto, distribuzione su più zone, ripristino automatico.'
---

## Nessun punto unico di guasto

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
caption: "Progetto HA."
items:
  - label: "Load balancer"
    note: "Con health check."
    icon: gear
  - label: "Istanze in 2+ zone"
    note: "Gruppo di autoscaling."
    icon: server
  - label: "Database in standby"
    note: "Failover automatico."
    icon: database
  - label: "App senza stato"
    note: "Sessioni condivise."
    icon: box
```

```figure
type: flow
caption: "Muore un server."
items:
  - label: "Il server si guasta"
    note: "Health check rosso."
    icon: warning
  - label: "Il balancer smette di inviare"
    note: "Traffico verso quelli sani."
    icon: gear
  - label: "Ne parte uno nuovo"
    note: "Autoscaling."
    icon: box
  - label: "Servizio non influenzato"
    note: "Gli utenti continuano."
    icon: check
```

## Errori comuni

- Molti server app ma una sola istanza di database.
- Due server nella stessa zona, così un guasto di zona li porta via entrambi.
- Non testare mai il guasto di una zona.

## Provalo tu stesso

Esegui due copie di un'app dietro un load balancer, ferma una e verifica che il sito resti attivo.
