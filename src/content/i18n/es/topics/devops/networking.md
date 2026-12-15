---
title: "Conceptos básicos de redes"
summary: 'Fundamentos de redes para DevOps: direcciones IP y CIDR, puertos, TCP y UDP, DNS, HTTP y TLS, firewalls y proxies, y cómo depurar una conexión paso a paso.'
---

## Cómo hablan las máquinas

```bash
Networking for DevOps

IP address       identifies a machine (192.168.1.10 private; 203.0.113.5 public). IPv6 has more.
CIDR             10.0.0.0/24 = 256 addresses (10.0.0.0 - 10.0.0.255); /16 = 65,536
Port             which program on the machine: 22 SSH, 80 HTTP, 443 HTTPS, 5432 Postgres, 3306 MySQL
Protocols        TCP (reliable, ordered; HTTP, SSH) | UDP (fast, no guarantee; DNS, video calls)
DNS              name -> IP
HTTP             methods GET/POST, status codes 2xx ok, 3xx redirect, 4xx client error, 5xx server error
TLS              encrypts HTTP -> HTTPS (certificate proves the server identity)
Firewall         allow/deny by source, port, protocol (security groups, iptables, ufw)
NAT              many private machines share one public IP to go out
Load balancer    spreads traffic;  Reverse proxy (nginx) sits in front of apps
Proxy / VPN      relay or tunnel traffic

# Debug a connection step by step
ping -c 2 10.0.1.20                 # reachable?
dig +short api.example.com          # does the name resolve?
nc -zv 10.0.1.20 5432               # is the port open?
curl -v https://api.example.com/health   # TLS, status, headers
ss -tlnp                            # is my app listening, on which address? (127.0.0.1 = local only!)
traceroute api.example.com          # where does it stop?

# nginx reverse proxy
server {
  listen 443 ssl;
  server_name api.example.com;
  location / { proxy_pass http://127.0.0.1:3000; }
}
"Connection refused" = nothing listens. "Timeout" = blocked by a firewall or route.
```

```figure
type: flow
caption: "Depurar una conexión."
items:
  - label: "¿Resuelve el nombre?"
    note: "dig."
    icon: globe
  - label: "¿Llega al host?"
    note: "ping."
    icon: cloud
  - label: "¿Puerto abierto?"
    note: "nc o curl."
    icon: terminal
  - label: "¿La app escucha?"
    note: "ss -tlnp."
    icon: server
```

```figure
type: layers
caption: "Piezas clave."
items:
  - label: "IP y CIDR"
    note: "Direcciones y rangos."
    icon: box
  - label: "Puertos y protocolos"
    note: "TCP, UDP, HTTP."
    icon: gear
  - label: "DNS y TLS"
    note: "Nombres y cifrado."
    icon: lock
  - label: "Firewalls y proxies"
    note: "Controlan y retransmiten."
    icon: server
```

## Errores comunes

- Una app que escucha solo en 127.0.0.1 cuando debe ser accesible desde fuera.
- Confundir "connection refused" (nada escucha) con un timeout (bloqueado).
- Abrir puertos a todo internet.

## Pruébalo tú mismo

Inicia un servidor web pequeño y usa `ss`, `curl` y `nc` para demostrar que escucha y es accesible.
