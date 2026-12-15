---
title: 'The security mindset'
summary: 'Security starts with a way of thinking: for every feature, ask how someone could abuse it. Most attacks use simple mistakes, not magic.'
resources:
  - type: docs
    title: 'NIST Cybersecurity Framework'
    url: https://www.nist.gov/cyberframework
  - type: course
    title: 'Web Security Academy'
    url: https://portswigger.net/web-security
---

## Think like the attacker, build like the defender

```text
Security mindset: ask "how could this be abused?" at every step

Feature: "Download my invoice at /invoices/1042"
Normal thinking : works for me, ship it.
Attacker thinking: what if I change 1042 to 1043? (someone else's invoice)
                   what if I send -1, a huge number, or text?
                   what if I call it 10,000 times per minute?
                   what if I am not logged in?

Habits
- Never trust input (forms, headers, cookies, files, URLs, even your own mobile app).
- Check permissions on the SERVER, every time.
- Give the least access that works.
- Fail closed: if unsure, deny.
- Assume one layer will fail; add another.
```

```figure
type: layers
caption: "Core principles."
items:
  - label: "Least privilege"
    note: "Only the access needed."
    icon: lock
  - label: "Defense in depth"
    note: "Many layers, not one wall."
    icon: box
  - label: "Fail closed"
    note: "When unsure, deny."
    icon: warning
  - label: "Never trust input"
    note: "Validate on the server."
    icon: check
```

```figure
type: compare
caption: "Two ways to look at a feature."
columns:
  - title: "Builder only"
    items:
      - "Does it work?"
      - "Tests the happy path"
      - "Gaps stay hidden"
  - title: "Builder and attacker"
    items:
      - "Can it be abused?"
      - "Tests bad input and roles"
      - "Gaps found early"
```

## Common mistakes

- Hiding a button and calling it protection. The URL still works.
- "Nobody will find this" is not security.
- Adding security at the end instead of from the start.

## Try it yourself

Pick one feature of your app and write five ways to abuse it, then one defense for each.
