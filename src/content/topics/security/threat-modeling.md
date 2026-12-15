---
title: 'Threat modeling'
summary: 'Threat modeling is thinking through what can go wrong before you build, so you add defenses where they matter most.'
resources:
  - type: docs
    title: 'Threat modeling cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
  - type: docs
    title: 'MITRE ATT&CK'
    url: https://attack.mitre.org/
---

## Four questions

What are we building? What can go wrong? What will we do about it? Did we do a good job? Ask them in a short meeting, with a drawing.

```text
Threat model for: "Users upload a profile photo"

1. What are we building?   Browser -> API -> storage bucket -> shown to other users
2. What can go wrong? (STRIDE)
   S Spoofing        someone uploads as another user
   T Tampering       file changed after upload
   R Repudiation     no record of who uploaded
   I Info disclosure private photos reachable by URL
   D Denial of svc   100 GB uploads fill the disk
   E Elevation       an uploaded file runs as code
3. What do we do?
   - check the session and the owner on every request
   - limit size and type, re-encode the image, random file names
   - store outside the web root, private bucket with signed URLs
   - log uploads with user id and time
4. Did it work? Test each defense.
```

```figure
type: layers
caption: "STRIDE: types of threats."
items:
  - label: "Spoofing"
    note: "Pretending to be someone."
    icon: user
  - label: "Tampering"
    note: "Changing data."
    icon: warning
  - label: "Repudiation"
    note: "Denying an action."
    icon: file
  - label: "Information disclosure"
    note: "Leaks."
    icon: lock
  - label: "Denial of service"
    note: "Making it unavailable."
    icon: server
  - label: "Elevation of privilege"
    note: "Gaining extra rights."
    icon: gear
```

```figure
type: flow
caption: "The loop."
items:
  - label: "Draw"
    note: "Data flows and trust borders."
    icon: box
  - label: "Find threats"
    note: "STRIDE per part."
    icon: warning
  - label: "Choose defenses"
    note: "Reduce the biggest risks."
    icon: lock
  - label: "Verify"
    note: "Test and review."
    icon: check
```

## Common mistakes

- Doing it once and never updating it when the design changes.
- Listing threats without deciding what to do.
- Trying to fix everything instead of ranking risks.

## Try it yourself

Draw the login flow of your app and find one threat for each STRIDE letter.
