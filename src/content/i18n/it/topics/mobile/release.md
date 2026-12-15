---
title: "Pubblicare sugli store"
summary: 'Rilasciare un''app significa firmarla, testarla con utenti beta, superare la revisione dello store e distribuirla a fasi tenendo d''occhio i problemi.'
---

## Rilascia per passi

```text
Releasing a mobile app

BEFORE
[ ] Version name (1.4.0) and build number (23) increased
[ ] Release build tested on real devices, both old and new OS
[ ] Crash reporting and analytics on; no debug logs; no test keys
[ ] Privacy details complete (what data you collect, why), privacy policy URL
[ ] Screenshots, description, age rating, support contact ready

ANDROID (Google Play)
  Build an App Bundle (.aab), sign it (Play App Signing keeps the key safe)
  Testing tracks: internal -> closed -> open -> production
  Staged rollout: release to 5% -> 20% -> 100% while watching crashes

iOS (App Store)
  Archive in Xcode -> upload to App Store Connect -> TestFlight beta testers
  Submit for review (usually 1 to 2 days; rejections happen: read the reason, fix, resubmit)
  Phased release: roll out over 7 days

AFTER
- Watch crash-free rate, ratings and reviews; answer reviews
- Have a hotfix plan: you cannot force a fix instantly (review time), so
  use remote config / feature flags to switch off a broken feature
- Keep the signing keys and store accounts safe, with 2-factor authentication
```

```figure
type: flow
caption: "Percorso di rilascio."
items:
  - label: "Compila e firma"
    note: "Versione di release."
    icon: gear
  - label: "Test beta"
    note: "TestFlight o track Play."
    icon: user
  - label: "Revisione dello store"
    note: "Correggi e reinvia se rifiutata."
    icon: check
  - label: "Rilascio graduale"
    note: "5%, 20%, 100%."
    icon: cloud
  - label: "Monitora"
    note: "Crash e recensioni."
    icon: warning
```

```figure
type: compare
caption: "Correzioni web o mobile?"
columns:
  - title: "Web"
    items:
      - "Rilasci e gli utenti lo hanno subito"
      - "Rollback istantaneo"
      - "Nessuna revisione dello store"
  - title: "Mobile"
    items:
      - "Tempi di revisione e aggiornamenti lenti"
      - "Le vecchie versioni restano in uso"
      - "Usa i feature flag per sicurezza"
```

## Errori comuni

- Rilasciare a tutti insieme.
- Dimenticare i dettagli sulla privacy e la policy, il che causa il rifiuto.
- Perdere la chiave di firma o l'accesso all'account dello store.

## Provalo tu stesso

Carica una build su TestFlight o su un track interno di Play e installala dallo store su un dispositivo reale.
