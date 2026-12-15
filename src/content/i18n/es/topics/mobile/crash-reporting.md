---
title: "Informes de fallos y analítica"
summary: 'El reporte de fallos te envía el stack trace y el contexto cada vez que tu app falla en un teléfono real, para que lo arregles rápido.'
---

## Mira los fallos que no puedes reproducir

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
caption: "Del fallo a la corrección."
items:
  - label: "El usuario sufre un fallo"
    note: "En su dispositivo."
    icon: phone
  - label: "El SDK sube el reporte"
    note: "Stack trace y contexto."
    icon: cloud
  - label: "Recibes una alerta"
    note: "Problema nuevo o creciente."
    icon: warning
  - label: "Arregla y publica"
    note: "Comprueba que desaparece."
    icon: check
```

```figure
type: layers
caption: "Haz útiles los reportes."
items:
  - label: "Archivos de símbolos"
    note: "Stack traces legibles."
    icon: file
  - label: "Etiquetas de versión"
    note: "Qué build falló."
    icon: box
  - label: "Breadcrumbs"
    note: "Qué pasó antes."
    icon: code
  - label: "Privacidad"
    note: "Sin datos personales."
    icon: lock
```

## Errores comunes

- Olvidar subir los archivos mapping o dSYM, y que los traces sean ilegibles.
- Registrar nombres, emails o tokens de usuarios.
- Ignorar errores no fatales que dañan a los usuarios en silencio.

## Pruébalo tú mismo

Añade Crashlytics o Sentry a una app de prueba, fuerza un fallo de prueba y encuéntralo en el panel.
