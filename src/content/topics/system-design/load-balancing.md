---
title: 'Load balancing'
summary: 'A load balancer sends each request to a healthy server, so many servers act as one and a failed server does not stop the service.'
resources:
  - type: docs
    title: 'What is load balancing'
    url: https://aws.amazon.com/what-is/load-balancing/
  - type: docs
    title: 'System design primer'
    url: https://github.com/donnemartin/system-design-primer
---

## One door, many servers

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
caption: "Request path."
items:
  - label: "Client"
    note: "One address."
    icon: user
  - label: "Load balancer"
    note: "Picks a server."
    icon: gear
  - label: "Healthy server"
    note: "Handles it."
    icon: server
  - label: "Response"
    note: "Back to client."
    icon: check
```

```figure
type: layers
caption: "Pick an algorithm."
items:
  - label: "Round robin"
    note: "Take turns."
    icon: box
  - label: "Least connections"
    note: "Pick the least busy."
    icon: gear
  - label: "IP hash"
    note: "Same client, same server."
    icon: user
  - label: "Weighted"
    note: "Stronger gets more."
    icon: server
```

## Common mistakes

- The load balancer itself being a single point of failure.
- No health checks, so traffic goes to dead servers.
- Sticky sessions that hide a stateful design.

## Try it yourself

Run two copies of a small server and put nginx in front with `least_conn`.
