---
title: 'Load balancers'
summary: 'Cloud load balancers are managed services that spread traffic across healthy servers in several zones, end TLS and route by path or host.'
resources:
  - type: docs
    title: 'What is load balancing'
    url: https://aws.amazon.com/what-is/load-balancing/
  - type: docs
    title: 'Google Cloud overview'
    url: https://cloud.google.com/docs/overview
---

## A managed front door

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
caption: "Request through an ALB."
items:
  - label: "Internet"
    note: "HTTPS request."
    icon: globe
  - label: "Load balancer"
    note: "TLS and routing."
    icon: gear
  - label: "Target group"
    note: "Healthy servers only."
    icon: server
  - label: "App"
    note: "Handles it in a private subnet."
    icon: lock
```

```figure
type: compare
caption: "Layer 7 or layer 4?"
columns:
  - title: "Application (L7)"
    items:
      - "HTTP aware"
      - "Path and host rules"
      - "TLS and redirects"
  - title: "Network (L4)"
    items:
      - "TCP or UDP"
      - "Very fast, fixed IPs"
      - "No HTTP rules"
```

## Common mistakes

- App servers placed in public subnets with public IPs.
- Health check path that returns OK even when the database is down.
- No connection draining, so deploys cut requests.

## Try it yourself

Create a load balancer with two targets and a health check, then stop one target.
