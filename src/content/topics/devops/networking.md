---
title: 'Networking basics'
summary: 'Networking basics for DevOps: IP addresses and CIDR, ports, TCP and UDP, DNS, HTTP and TLS, firewalls and proxies, and how to debug a connection step by step.'
resources:
  - type: docs
    title: 'Cloudflare learning centre'
    url: https://www.cloudflare.com/learning/
  - type: docs
    title: 'What is DNS'
    url: https://www.cloudflare.com/learning/dns/what-is-dns/
---

## How machines talk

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
caption: "Debugging a connection."
items:
  - label: "Name resolves?"
    note: "dig."
    icon: globe
  - label: "Host reachable?"
    note: "ping."
    icon: cloud
  - label: "Port open?"
    note: "nc or curl."
    icon: terminal
  - label: "App listening?"
    note: "ss -tlnp."
    icon: server
```

```figure
type: layers
caption: "Key pieces."
items:
  - label: "IP and CIDR"
    note: "Addresses and ranges."
    icon: box
  - label: "Ports and protocols"
    note: "TCP, UDP, HTTP."
    icon: gear
  - label: "DNS and TLS"
    note: "Names and encryption."
    icon: lock
  - label: "Firewalls and proxies"
    note: "Control and relay."
    icon: server
```

## Common mistakes

- An app listening only on 127.0.0.1 when it must be reachable from outside.
- Confusing "connection refused" (nothing listening) with a timeout (blocked).
- Opening ports to the whole internet.

## Try it yourself

Start a small web server and use `ss`, `curl` and `nc` to prove it is listening and reachable.
