---
title: "DNS e CDN"
summary: 'Il DNS trasforma i nomi in indirizzi IP, e il DNS cloud può instradare il traffico in base a salute, posizione o peso. Una CDN sopra di esso serve contenuti da un edge vicino.'
---

## Dai nomi agli indirizzi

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
caption: "Una ricerca DNS."
items:
  - label: "Il browser chiede"
    note: "example.com?"
    icon: browser
  - label: "Resolver"
    note: "Trova il name server."
    icon: globe
  - label: "Il name server risponde"
    note: "IP e TTL."
    icon: server
  - label: "In cache"
    note: "Riusata fino alla fine del TTL."
    icon: check
```

```figure
type: layers
caption: "Politiche di instradamento."
items:
  - label: "Semplice"
    note: "Una risposta."
    icon: box
  - label: "Pesata"
    note: "Divide il traffico."
    icon: gear
  - label: "Latenza o geo"
    note: "Regione più vicina."
    icon: globe
  - label: "Failover"
    note: "Riserva con health check."
    icon: warning
```

## Errori comuni

- Un TTL alto durante una migrazione, così gli utenti restano sul vecchio indirizzo per ore.
- Un CNAME sul dominio radice, che non è consentito.
- Dimenticare che le modifiche DNS sono in cache e non istantanee.

## Provalo tu stesso

Esegui `dig` su un dominio e leggi i suoi valori A, CNAME e TTL.
