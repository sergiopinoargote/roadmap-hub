---
title: "Sicurezza mobile"
summary: 'Un''app mobile gira su un dispositivo che l''attaccante può controllare. Tieni i segreti sul server, salva i token in modo sicuro, usa HTTPS e valida tutto lato server.'
---

## Presumi che l'app possa essere aperta

```kotlin
// Mobile security basics (OWASP MASVS ideas)

// 1. Secrets: nothing secret inside the app. An APK or IPA can be unpacked.
//    API keys in the app are public. Keep real secrets on your server.

// 2. Store tokens in the Keystore / Keychain
val prefs = EncryptedSharedPreferences.create(ctx, "secure", masterKey,
    PrefKeyEncryptionScheme.AES256_SIV, PrefValueEncryptionScheme.AES256_GCM)

// 3. Network: HTTPS only. Android: network security config, no cleartext
//    <base-config cleartextTrafficPermitted="false">
//    iOS: App Transport Security stays ON. Optional: certificate pinning for high-risk apps.

// 4. Authentication: short-lived access token + refresh token; biometric to unlock
// 5. Validate everything on the SERVER. The app can be modified by an attacker.
// 6. Release builds: turn off debug logs, enable code shrinking (R8) and obfuscation
// 7. Screens with sensitive data: block screenshots (FLAG_SECURE), hide in app switcher
// 8. Deep links and intents: validate every incoming parameter
// 9. Use Play Integrity / App Attest to check the app is genuine
```

```figure
type: layers
caption: "Proteggi ogni area."
items:
  - label: "Segreti"
    note: "Non nell'app. Sul server."
    icon: lock
  - label: "Archiviazione"
    note: "Keystore e Keychain."
    icon: database
  - label: "Rete"
    note: "Solo HTTPS, pinning opzionale."
    icon: globe
  - label: "Server"
    note: "Mai fidarsi del client."
    icon: server
```

```figure
type: compare
caption: "Cosa l'app può e non può nascondere."
columns:
  - title: "Non può nascondere"
    items:
      - "Chiavi API dentro il pacchetto"
      - "La logica nel codice"
      - "Le richieste che invia"
  - title: "Può proteggere"
    items:
      - "Token utente in archiviazione sicura"
      - "Dati in transito con TLS"
      - "Schermate sensibili"
```

## Errori comuni

- Scrivere chiavi API segrete nel codice dell'app.
- Salvare token in preferenze non protette o nei log.
- Fidarsi dell'app per far rispettare prezzi o permessi.

## Provalo tu stesso

Decomprimi il tuo APK o IPA e cerca stringhe che sembrano chiavi. Poi spostale sul tuo server.
