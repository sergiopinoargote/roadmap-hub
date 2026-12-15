---
title: "Balanceadores de carga"
summary: 'Los balanceadores de carga en la nube son servicios gestionados que reparten el tráfico entre servidores sanos de varias zonas, terminan TLS y enrutan por ruta o host.'
---

## Una puerta de entrada gestionada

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
caption: "Petición a través de un ALB."
items:
  - label: "Internet"
    note: "Petición HTTPS."
    icon: globe
  - label: "Balanceador"
    note: "TLS y enrutamiento."
    icon: gear
  - label: "Grupo de destino"
    note: "Solo servidores sanos."
    icon: server
  - label: "App"
    note: "La atiende en una subred privada."
    icon: lock
```

```figure
type: compare
caption: "¿Capa 7 o capa 4?"
columns:
  - title: "Aplicación (L7)"
    items:
      - "Entiende HTTP"
      - "Reglas por ruta y host"
      - "TLS y redirecciones"
  - title: "Red (L4)"
    items:
      - "TCP o UDP"
      - "Muy rápido, IP fijas"
      - "Sin reglas HTTP"
```

## Errores comunes

- Servidores de app en subredes públicas con IP públicas.
- Ruta de health check que da OK aunque la base de datos esté caída.
- Sin connection draining, y los despliegues cortan peticiones.

## Pruébalo tú mismo

Crea un balanceador con dos destinos y un health check, luego detén uno de los destinos.
