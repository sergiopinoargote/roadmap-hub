---
title: "Sicurezza delle dipendenze"
summary: 'Gran parte della tua app è codice di altri. Tieni poche dipendenze, aggiornate e scansionate, perché una libreria vecchia può essere la porta d''ingresso.'
---

## Spedisci ciò che installi

```bash
# Find known vulnerabilities in your dependencies
npm audit                      # Node
npm audit fix                  # apply safe updates
pip-audit                      # Python
osv-scanner -r .               # many ecosystems (Google OSV)

# Lock exact versions and commit the lock file
#   package-lock.json, pnpm-lock.yaml, poetry.lock
npm ci                         # install exactly what the lock says (use in CI)

# Automate updates: .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule: { interval: weekly }

# Before adding a package: is it maintained? how many users? a typo-squat?
npm view some-package time.modified maintainers
```

```figure
type: flow
caption: "Abitudine sana per le dipendenze."
items:
  - label: "Aggiungi con cura"
    note: "È mantenuta?"
    icon: check
  - label: "Blocca le versioni"
    note: "Committa il lock file."
    icon: file
  - label: "Scansiona"
    note: "audit in CI."
    icon: terminal
  - label: "Aggiorna spesso"
    note: "Aggiornamenti piccoli e regolari."
    icon: gear
```

```figure
type: layers
caption: "Rischi della supply chain."
items:
  - label: "CVE noti"
    note: "Librerie vecchie con falle pubbliche."
    icon: warning
  - label: "Typo-squatting"
    note: "Un pacchetto falso con nome quasi identico."
    icon: file
  - label: "Maintainer dirottato"
    note: "Un buon pacchetto diventa cattivo."
    icon: user
  - label: "Script di installazione"
    note: "Codice che gira all'installazione."
    icon: terminal
```

## Errori comuni

- Non aggiornare mai perché "funziona".
- Aggiungere un pacchetto per tre righe di codice.
- Ignorare per sempre gli avvisi di audit invece di valutarli.

## Provalo tu stesso

Esegui il comando audit del tuo ecosistema su un progetto e correggi o annota ogni risultato.
