---
title: "OWASP Top Ten"
summary: 'L''OWASP Top 10 è un elenco rispettato dei rischi più comuni e gravi delle applicazioni web. È la migliore mappa per iniziare a imparare la sicurezza.'
---

## I soliti sospetti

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
caption: "Gruppi di problemi."
items:
  - label: "Accesso e identità"
    note: "Controllo accessi violato, autenticazione."
    icon: lock
  - label: "Dati e codice"
    note: "Injection, crittografia, integrità."
    icon: code
  - label: "Configurazione e componenti"
    note: "Configurazione errata, librerie vecchie."
    icon: gear
  - label: "Progettazione e visibilità"
    note: "Progettazione insicura, niente log."
    icon: warning
```

```figure
type: flow
caption: "Come usare l'elenco."
items:
  - label: "Leggi ogni voce"
    note: "Capisci l'idea."
    icon: file
  - label: "Cercala nella tua app"
    note: "Controlla il codice."
    icon: code
  - label: "Correggi e testa"
    note: "Aggiungi una difesa."
    icon: gear
  - label: "Ripeti"
    note: "A ogni rilascio."
    icon: check
```

L'elenco viene aggiornato ogni pochi anni. Controlla owasp.org per la versione attuale e le guide complete.

## Errori comuni

- Trattare l'elenco come una checklist completa. È un punto di partenza.
- Correggere solo la prima voce e ignorare il resto.
- Leggerlo una volta e non riguardarlo più.

## Provalo tu stesso

Prendi il tuo progetto e scrivi un esempio di dove potrebbe avvenire ciascuno dei primi cinque rischi.
