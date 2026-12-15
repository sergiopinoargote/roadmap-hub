---
title: "Seguridad de red"
summary: 'La seguridad de red decide quién puede hablar con qué máquina y puerto. Expón lo mínimo posible y pon lo privado en redes privadas.'
---

## Cierra cada puerta que no necesites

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
caption: "Diseño de red."
items:
  - label: "Zona pública"
    note: "Balanceador y CDN."
    icon: globe
  - label: "Zona privada"
    note: "Servidores de aplicación."
    icon: server
  - label: "Zona de datos"
    note: "Bases de datos, sin IP pública."
    icon: database
  - label: "Vía de administración"
    note: "Solo VPN o bastión."
    icon: lock
```

```figure
type: compare
caption: "¿Abierto o cerrado por defecto?"
columns:
  - title: "Permitir por defecto"
    items:
      - "Fácil al principio"
      - "Puertos abiertos olvidados"
      - "Superficie de ataque grande"
  - title: "Denegar por defecto"
    items:
      - "Abres solo lo necesario"
      - "Menos sorpresas"
      - "Superficie de ataque pequeña"
```

## Errores comunes

- Una base de datos accesible desde todo internet.
- Usar los puertos y contraseñas por defecto de herramientas como Redis o Mongo.
- Confiar en todo lo que está dentro de la red. Revisa cada petición igualmente (zero trust).

## Pruébalo tú mismo

Ejecuta `ss -tulpn` en un servidor y justifica cada puerto que escucha, o ciérralo.
