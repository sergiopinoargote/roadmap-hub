---
title: "Nozioni di base sulle reti"
summary: 'Basi di rete per DevOps: indirizzi IP e CIDR, porte, TCP e UDP, DNS, HTTP e TLS, firewall e proxy, e come fare il debug di una connessione passo dopo passo.'
---

## Come parlano le macchine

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
caption: "Debug di una connessione."
items:
  - label: "Il nome si risolve?"
    note: "dig."
    icon: globe
  - label: "L'host è raggiungibile?"
    note: "ping."
    icon: cloud
  - label: "Porta aperta?"
    note: "nc o curl."
    icon: terminal
  - label: "L'app è in ascolto?"
    note: "ss -tlnp."
    icon: server
```

```figure
type: layers
caption: "Elementi chiave."
items:
  - label: "IP e CIDR"
    note: "Indirizzi e intervalli."
    icon: box
  - label: "Porte e protocolli"
    note: "TCP, UDP, HTTP."
    icon: gear
  - label: "DNS e TLS"
    note: "Nomi e cifratura."
    icon: lock
  - label: "Firewall e proxy"
    note: "Controllano e inoltrano."
    icon: server
```

## Errori comuni

- Un'app in ascolto solo su 127.0.0.1 quando deve essere raggiungibile dall'esterno.
- Confondere "connection refused" (nessuno ascolta) con un timeout (bloccato).
- Aprire porte a tutto internet.

## Provalo tu stesso

Avvia un piccolo web server e usa `ss`, `curl` e `nc` per dimostrare che è in ascolto e raggiungibile.
