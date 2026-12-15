---
title: "DNS y CDN"
summary: 'El DNS convierte nombres en direcciones IP, y el DNS en la nube puede dirigir el tráfico según salud, ubicación o peso. Una CDN sobre él sirve contenido desde un borde cercano.'
---

## De nombres a direcciones

```text
DNS: the phone book of the internet. It turns names into IP addresses.

www.example.com  ->  93.184.216.34

Lookup path
1. Browser/OS cache  2. Resolver (your ISP or 1.1.1.1)  3. Root -> .com -> example.com's name server
4. Answer is cached for the record's TTL

Record types
A      name -> IPv4            AAAA  name -> IPv6
CNAME  name -> another name    (alias; not allowed on the bare domain)
MX     mail servers            TXT   text (email SPF/DKIM, domain verification)
NS     which servers answer for this zone
ALIAS/ANAME: like CNAME on the bare domain (provider specific)

# Example zone entries
example.com.        300  A      203.0.113.10
www.example.com.    300  CNAME  example.com.
cdn.example.com.    300  CNAME  d111111abcdef8.cloudfront.net.

dig +short www.example.com          # look up a name

Cloud DNS (Route 53, Cloud DNS, Azure DNS) can also route traffic:
weighted, latency-based, geolocation, failover with health checks.
CDN: put cdn.example.com in front of static files so users fetch from a nearby edge.

Lower the TTL (e.g. 60 s) BEFORE a migration, then raise it again after.
```

```figure
type: flow
caption: "Una consulta DNS."
items:
  - label: "El navegador pregunta"
    note: "¿example.com?"
    icon: browser
  - label: "Resolvedor"
    note: "Busca el servidor de nombres."
    icon: globe
  - label: "El servidor de nombres responde"
    note: "IP y TTL."
    icon: server
  - label: "En caché"
    note: "Se reutiliza hasta que acabe el TTL."
    icon: check
```

```figure
type: layers
caption: "Políticas de enrutamiento."
items:
  - label: "Simple"
    note: "Una respuesta."
    icon: box
  - label: "Ponderada"
    note: "Reparte el tráfico."
    icon: gear
  - label: "Latencia o geografía"
    note: "Región más cercana."
    icon: globe
  - label: "Failover"
    note: "Respaldo con health check."
    icon: warning
```

## Errores comunes

- Un TTL alto durante una migración, y los usuarios siguen en la dirección vieja durante horas.
- Un CNAME en el dominio raíz, que no está permitido.
- Olvidar que los cambios de DNS se cachean y no son instantáneos.

## Pruébalo tú mismo

Ejecuta `dig` sobre un dominio y lee sus valores A, CNAME y TTL.
