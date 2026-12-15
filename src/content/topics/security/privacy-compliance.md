---
title: 'Privacy and compliance'
summary: 'Privacy law, such as the EU GDPR, sets rules for personal data. Building it in from the start is easier than fixing it later. This is a technical overview, not legal advice.'
resources:
  - type: docs
    title: 'GDPR overview'
    url: https://gdpr.eu/
  - type: docs
    title: 'NIST Cybersecurity Framework'
    url: https://www.nist.gov/cyberframework
---

## Respect the person behind the data

```text
Privacy basics (GDPR in the EU; similar ideas in other laws)

PRINCIPLES
- Lawful basis    You need a valid reason to process personal data (consent, contract...).
- Minimization    Collect only what you need.
- Purpose limit   Use it only for the stated purpose.
- Retention       Delete it when no longer needed.
- Security        Protect it (encryption, access control, logs).
- Transparency    Tell people clearly what you do (privacy policy).

USER RIGHTS (you must be able to do these)
- Access the data   - Correct it   - Delete it   - Export it   - Object / withdraw consent

IN CODE
- Consent banner that really blocks non-essential trackers until accepted
- Endpoint to export a user's data, endpoint to delete an account and its data
- Do not put personal data in logs, URLs or analytics events
- Data processing agreements with vendors; know where data is stored
```

```figure
type: layers
caption: "Core principles."
items:
  - label: "Minimize"
    note: "Collect only what you need."
    icon: check
  - label: "Purpose"
    note: "Use for the stated reason."
    icon: file
  - label: "Retention"
    note: "Delete on time."
    icon: gear
  - label: "Security"
    note: "Protect what you keep."
    icon: lock
  - label: "Transparency"
    note: "Say what you do."
    icon: globe
```

```figure
type: flow
caption: "A deletion request."
items:
  - label: "User asks"
    note: "From settings or by email."
    icon: user
  - label: "Verify identity"
    note: "Be sure it is them."
    icon: lock
  - label: "Delete everywhere"
    note: "DB, backups, vendors."
    icon: database
  - label: "Confirm"
    note: "Within the legal deadline."
    icon: check
```

## Common mistakes

- Collecting data "just in case".
- A consent banner that loads trackers before the user answers.
- Keeping data forever, or having no way to delete a user.

## Try it yourself

List every piece of personal data your app stores and, for each one, write why you need it and how long you keep it.
