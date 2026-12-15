---
title: 'DNS and CDN'
summary: 'DNS turns names into IP addresses, and cloud DNS can steer traffic by health, location or weight. A CDN built on top serves content from a nearby edge.'
resources:
  - type: docs
    title: 'What is DNS'
    url: https://www.cloudflare.com/learning/dns/what-is-dns/
  - type: docs
    title: 'What is a CDN'
    url: https://www.cloudflare.com/learning/cdn/what-is-a-cdn/
---

## Names to addresses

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
caption: "A DNS lookup."
items:
  - label: "Browser asks"
    note: "example.com?"
    icon: browser
  - label: "Resolver"
    note: "Finds the name server."
    icon: globe
  - label: "Name server answers"
    note: "IP and TTL."
    icon: server
  - label: "Cached"
    note: "Reused until TTL ends."
    icon: check
```

```figure
type: layers
caption: "Routing policies."
items:
  - label: "Simple"
    note: "One answer."
    icon: box
  - label: "Weighted"
    note: "Split traffic."
    icon: gear
  - label: "Latency or geo"
    note: "Nearest region."
    icon: globe
  - label: "Failover"
    note: "Health-checked backup."
    icon: warning
```

## Common mistakes

- A high TTL during a migration, so users stay on the old address for hours.
- A CNAME on the bare domain, which is not allowed.
- Forgetting that DNS changes are cached and not instant.

## Try it yourself

Run `dig` on a domain and read its A, CNAME and TTL values.
