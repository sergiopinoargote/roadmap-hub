---
title: "Load balancer"
summary: 'I load balancer cloud sono servizi gestiti che distribuiscono il traffico tra server sani in più zone, terminano il TLS e instradano per percorso o host.'
---

## Una porta d'ingresso gestita

```text
Cloud load balancers: managed, highly available, spread over zones

Types (AWS names; others are similar)
- Application Load Balancer (ALB): layer 7 (HTTP/HTTPS). Route by path or host, TLS, WebSockets
- Network Load Balancer (NLB): layer 4 (TCP/UDP). Very fast, fixed IPs
- Gateway load balancer: route traffic through firewalls

Internet -> [ALB: HTTPS 443, TLS certificate] -> target group -> app instances (zone A, B, C)
                path /api/*    -> api target group
                path /*        -> web target group

# Terraform sketch
resource "aws_lb" "web" {
  load_balancer_type = "application"
  subnets            = [aws_subnet.public_a.id, aws_subnet.public_b.id]
  security_groups    = [aws_security_group.alb.id]
}
resource "aws_lb_target_group" "api" {
  port = 3000, protocol = "HTTP", vpc_id = aws_vpc.main.id
  health_check { path = "/healthz", healthy_threshold = 2, interval = 15 }
}

Features: health checks, TLS termination with managed certificates, HTTP to HTTPS redirect,
connection draining (finish in-flight requests before removing a server), autoscaling integration,
access logs, WAF integration.
Keep app servers in PRIVATE subnets; only the load balancer is public.
```

```figure
type: flow
caption: "Richiesta attraverso un ALB."
items:
  - label: "Internet"
    note: "Richiesta HTTPS."
    icon: globe
  - label: "Load balancer"
    note: "TLS e instradamento."
    icon: gear
  - label: "Target group"
    note: "Solo server sani."
    icon: server
  - label: "App"
    note: "La gestisce in una subnet privata."
    icon: lock
```

```figure
type: compare
caption: "Livello 7 o livello 4?"
columns:
  - title: "Applicativo (L7)"
    items:
      - "Capisce HTTP"
      - "Regole per percorso e host"
      - "TLS e redirect"
  - title: "Di rete (L4)"
    items:
      - "TCP o UDP"
      - "Molto veloce, IP fissi"
      - "Nessuna regola HTTP"
```

## Errori comuni

- Server app in subnet pubbliche con IP pubblici.
- Percorso di health check che risponde OK anche se il database è giù.
- Nessun connection draining, così i rilasci tagliano richieste.

## Provalo tu stesso

Crea un load balancer con due target e un health check, poi ferma uno dei target.
