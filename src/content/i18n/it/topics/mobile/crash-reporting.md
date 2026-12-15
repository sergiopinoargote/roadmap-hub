---
title: "Report dei crash e analytics"
summary: 'Il crash reporting ti invia lo stack trace e il contesto ogni volta che la tua app fallisce su un telefono reale, così puoi correggere in fretta.'
---

## Vedi i crash che non riesci a riprodurre

```kotlin
// Crash reporting: know about problems before the reviews tell you

// Firebase Crashlytics (Android Kotlin)
Firebase.crashlytics.setUserId(hashedUserId)            // never raw email or name
Firebase.crashlytics.setCustomKey("screen", "checkout")
Firebase.crashlytics.log("payment started")             // breadcrumbs before a crash
try { pay() } catch (e: Exception) {
    Firebase.crashlytics.recordException(e)              // non-fatal errors too
    showError()
}

// Sentry (React Native)
// Sentry.init({ dsn: SENTRY_DSN, release: 'app@1.4.0+23', environment: 'production' });
// Sentry.captureException(error);

// Checklist
// - Upload symbol/mapping files (dSYM, ProGuard/R8) so stack traces are readable
// - Tag each report with app version and build number
// - Alert on a new crash or a rising crash-free-users rate (aim for 99%+)
// - Do not send personal data in logs or keys
```

```figure
type: flow
caption: "Dal crash alla correzione."
items:
  - label: "L'utente va in crash"
    note: "Sul suo dispositivo."
    icon: phone
  - label: "L'SDK carica il report"
    note: "Stack trace e contesto."
    icon: cloud
  - label: "Ricevi un avviso"
    note: "Problema nuovo o in crescita."
    icon: warning
  - label: "Correggi e rilascia"
    note: "Controlla che sparisca."
    icon: check
```

```figure
type: layers
caption: "Rendi utili i report."
items:
  - label: "File di simboli"
    note: "Stack trace leggibili."
    icon: file
  - label: "Tag di versione"
    note: "Quale build è crashata."
    icon: box
  - label: "Breadcrumb"
    note: "Cosa è successo prima."
    icon: code
  - label: "Privacy"
    note: "Nessun dato personale."
    icon: lock
```

## Errori comuni

- Dimenticare di caricare i file mapping o dSYM, così i trace sono illeggibili.
- Registrare nomi, email o token degli utenti.
- Ignorare errori non fatali che danneggiano gli utenti in silenzio.

## Provalo tu stesso

Aggiungi Crashlytics o Sentry a un'app di prova, forza un crash di test e trovalo nella dashboard.
