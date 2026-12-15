---
title: 'High availability'
summary: 'High availability means designing so that the failure of a server, disk or whole zone does not stop the service: no single points of failure, spread across zones, automatic recovery.'
resources:
  - type: docs
    title: 'AWS Well-Architected'
    url: https://aws.amazon.com/architecture/well-architected/
  - type: docs
    title: 'Azure Well-Architected'
    url: https://learn.microsoft.com/en-us/azure/well-architected/
---

## No single point of failure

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
caption: "HA design."
items:
  - label: "Load balancer"
    note: "Health checks."
    icon: gear
  - label: "Instances in 2+ zones"
    note: "Auto scaling group."
    icon: server
  - label: "Database standby"
    note: "Automatic failover."
    icon: database
  - label: "Stateless app"
    note: "Sessions shared."
    icon: box
```

```figure
type: flow
caption: "A server dies."
items:
  - label: "Server fails"
    note: "Health check red."
    icon: warning
  - label: "Balancer stops sending"
    note: "Traffic to healthy ones."
    icon: gear
  - label: "New server starts"
    note: "Auto scaling."
    icon: box
  - label: "Service unaffected"
    note: "Users keep going."
    icon: check
```

## Common mistakes

- Many app servers but a single database instance.
- Two servers in the same zone, so one zone failure takes both.
- Never testing a zone failure.

## Try it yourself

Run two copies of an app behind a load balancer, stop one and check the site stays up.
