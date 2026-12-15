---
title: 'OWASP Top Ten'
summary: 'The OWASP Top 10 is a respected list of the most common and serious web application risks. It is the best map to start learning security.'
resources:
  - type: docs
    title: 'OWASP Top Ten'
    url: https://owasp.org/www-project-top-ten/
  - type: course
    title: 'Web Security Academy'
    url: https://portswigger.net/web-security
---

## The usual suspects

```text
OWASP Top 10 (web), in plain words

1. Broken access control   You can open other people's data by changing an ID.
2. Cryptographic failures  Weak or missing encryption, passwords stored badly.
3. Injection               User text becomes SQL or commands.
4. Insecure design         The idea itself is unsafe.
5. Security misconfig      Default passwords, debug mode on, open buckets.
6. Vulnerable components   Old libraries with known holes.
7. Authentication failures Weak login, no rate limit, bad sessions.
8. Integrity failures      Unsigned updates, unsafe deserialization.
9. Logging failures        You cannot see the attack happening.
10. SSRF                   The server is tricked into calling internal URLs.
```

```figure
type: layers
caption: "Groups of problems."
items:
  - label: "Access and identity"
    note: "Broken access control, authentication."
    icon: lock
  - label: "Data and code"
    note: "Injection, crypto, integrity."
    icon: code
  - label: "Setup and parts"
    note: "Misconfiguration, old libraries."
    icon: gear
  - label: "Design and visibility"
    note: "Insecure design, no logging."
    icon: warning
```

```figure
type: flow
caption: "How to use the list."
items:
  - label: "Read each item"
    note: "Understand the idea."
    icon: file
  - label: "Find it in your app"
    note: "Check your code."
    icon: code
  - label: "Fix and test"
    note: "Add a defense."
    icon: gear
  - label: "Repeat"
    note: "Each release."
    icon: check
```

The list is updated every few years. Check owasp.org for the current version and for the full guides.

## Common mistakes

- Treating the list as a complete checklist. It is a starting point.
- Fixing only the top item and ignoring the rest.
- Reading it once and never again.

## Try it yourself

Take your own project and write one example of where each of the first five risks could happen.
