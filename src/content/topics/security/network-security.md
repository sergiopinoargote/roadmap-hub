---
title: 'Network security'
summary: 'Network security decides who can talk to which machine and port. Expose as little as possible, and put private things on private networks.'
resources:
  - type: docs
    title: 'Cloudflare security learning'
    url: https://www.cloudflare.com/learning/security/
  - type: docs
    title: 'Cloud Security Alliance'
    url: https://cloudsecurityalliance.org/
---

## Close every door you do not need

```bash
# Firewall basics (ufw on Ubuntu): deny by default, open only what you need
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 443/tcp          # HTTPS for everyone
sudo ufw allow from 203.0.113.10 to any port 22   # SSH only from my office IP
sudo ufw enable

# Check what is listening on your machine
ss -tulpn

# Design
#   Internet -> load balancer (public)
#            -> app servers (private subnet)
#            -> database (private subnet, no public IP)
#   Admin access: VPN or bastion host, never open SSH or database ports to the world
```

```figure
type: layers
caption: "Network layout."
items:
  - label: "Public zone"
    note: "Load balancer and CDN."
    icon: globe
  - label: "Private zone"
    note: "App servers."
    icon: server
  - label: "Data zone"
    note: "Databases, no public IP."
    icon: database
  - label: "Admin path"
    note: "VPN or bastion only."
    icon: lock
```

```figure
type: compare
caption: "Open or closed by default?"
columns:
  - title: "Allow by default"
    items:
      - "Easy at first"
      - "Forgotten open ports"
      - "Large attack surface"
  - title: "Deny by default"
    items:
      - "Open only what is needed"
      - "Fewer surprises"
      - "Small attack surface"
```

## Common mistakes

- A database reachable from the whole internet.
- Using the default ports and passwords of tools like Redis or Mongo.
- Trusting everything inside the network. Check every request anyway (zero trust).

## Try it yourself

Run `ss -tulpn` on a server and justify every listening port, or close it.
