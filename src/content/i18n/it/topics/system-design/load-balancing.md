---
title: "Bilanciamento del carico"
summary: 'Un load balancer invia ogni richiesta a un server sano, così molti server agiscono come uno e il guasto di uno non ferma il servizio.'
---

## Una porta, molti server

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
caption: "Percorso della richiesta."
items:
  - label: "Client"
    note: "Un solo indirizzo."
    icon: user
  - label: "Load balancer"
    note: "Sceglie un server."
    icon: gear
  - label: "Server sano"
    note: "La gestisce."
    icon: server
  - label: "Risposta"
    note: "Torna al client."
    icon: check
```

```figure
type: layers
caption: "Scegli un algoritmo."
items:
  - label: "Round robin"
    note: "A turno."
    icon: box
  - label: "Meno connessioni"
    note: "Il meno occupato."
    icon: gear
  - label: "Hash IP"
    note: "Stesso client, stesso server."
    icon: user
  - label: "Pesato"
    note: "Il più forte riceve di più."
    icon: server
```

## Errori comuni

- Il load balancer stesso come punto unico di guasto.
- Nessun health check, così il traffico va a server morti.
- Sessioni sticky che nascondono un progetto con stato.

## Provalo tu stesso

Esegui due copie di un piccolo server e metti nginx davanti con `least_conn`.
