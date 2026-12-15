---
title: "Sicurezza di rete"
summary: 'La sicurezza di rete decide chi può parlare con quale macchina e porta. Esponi il minimo possibile e metti le cose private su reti private.'
---

## Chiudi ogni porta che non ti serve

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
caption: "Disegno della rete."
items:
  - label: "Zona pubblica"
    note: "Load balancer e CDN."
    icon: globe
  - label: "Zona privata"
    note: "Server applicativi."
    icon: server
  - label: "Zona dati"
    note: "Database, senza IP pubblico."
    icon: database
  - label: "Percorso di amministrazione"
    note: "Solo VPN o bastion."
    icon: lock
```

```figure
type: compare
caption: "Aperto o chiuso per impostazione predefinita?"
columns:
  - title: "Consenti per impostazione predefinita"
    items:
      - "Facile all'inizio"
      - "Porte aperte dimenticate"
      - "Superficie di attacco grande"
  - title: "Nega per impostazione predefinita"
    items:
      - "Apri solo il necessario"
      - "Meno sorprese"
      - "Superficie di attacco piccola"
```

## Errori comuni

- Un database raggiungibile da tutta internet.
- Usare porte e password predefinite di strumenti come Redis o Mongo.
- Fidarsi di tutto ciò che è dentro la rete. Controlla comunque ogni richiesta (zero trust).

## Provalo tu stesso

Esegui `ss -tulpn` su un server e giustifica ogni porta in ascolto, o chiudila.
