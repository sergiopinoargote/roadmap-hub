---
title: "Balanceo de carga"
summary: 'Un balanceador de carga envía cada petición a un servidor sano, así muchos servidores actúan como uno y la caída de uno no detiene el servicio.'
---

## Una puerta, muchos servidores

```text
Load balancer: one address in front of many servers

Client -> https://shop.example.com -> [Load balancer] -> app-1
                                                      -> app-2
                                                      -> app-3 (unhealthy: skipped)

Algorithms
- Round robin:        1, 2, 3, 1, 2, 3 ... (simple, equal servers)
- Least connections:  send to the server with the fewest active requests
- IP hash:            same client IP -> same server (sticky)
- Weighted:           a stronger server gets more traffic

# nginx example
upstream app {
    least_conn;
    server 10.0.0.11:3000 max_fails=3 fail_timeout=10s;
    server 10.0.0.12:3000 max_fails=3 fail_timeout=10s;
}
server { listen 80; location / { proxy_pass http://app; } }

Health checks: the balancer calls GET /health every few seconds and removes failing servers.
Layer 4 (TCP, fast) vs Layer 7 (HTTP, can route by path or header).
```

```figure
type: flow
caption: "Camino de la petición."
items:
  - label: "Cliente"
    note: "Una sola dirección."
    icon: user
  - label: "Balanceador"
    note: "Elige un servidor."
    icon: gear
  - label: "Servidor sano"
    note: "La atiende."
    icon: server
  - label: "Respuesta"
    note: "Vuelve al cliente."
    icon: check
```

```figure
type: layers
caption: "Elige un algoritmo."
items:
  - label: "Round robin"
    note: "Por turnos."
    icon: box
  - label: "Menos conexiones"
    note: "El menos ocupado."
    icon: gear
  - label: "Hash de IP"
    note: "Mismo cliente, mismo servidor."
    icon: user
  - label: "Ponderado"
    note: "El más fuerte recibe más."
    icon: server
```

## Errores comunes

- Que el propio balanceador sea un punto único de fallo.
- Sin health checks, el tráfico va a servidores caídos.
- Sesiones pegajosas que esconden un diseño con estado.

## Pruébalo tú mismo

Ejecuta dos copias de un servidor pequeño y pon nginx delante con `least_conn`.
