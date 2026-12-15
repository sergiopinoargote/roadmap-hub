---
title: "Publicar en las tiendas"
summary: 'Publicar una app significa firmarla, probarla con usuarios beta, pasar la revisión de la tienda y desplegarla por etapas vigilando problemas.'
---

## Publica en pasos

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
caption: "Camino de publicación."
items:
  - label: "Compila y firma"
    note: "Versión de release."
    icon: gear
  - label: "Prueba beta"
    note: "TestFlight o tracks de Play."
    icon: user
  - label: "Revisión de la tienda"
    note: "Arregla y reenvía si la rechazan."
    icon: check
  - label: "Despliegue por etapas"
    note: "5%, 20%, 100%."
    icon: cloud
  - label: "Monitorea"
    note: "Fallos y reseñas."
    icon: warning
```

```figure
type: compare
caption: "¿Arreglos en web o móvil?"
columns:
  - title: "Web"
    items:
      - "Despliegas y los usuarios lo tienen ya"
      - "Rollback instantáneo"
      - "Sin revisión de tienda"
  - title: "Móvil"
    items:
      - "Tiempo de revisión y actualizaciones lentas"
      - "Las versiones antiguas siguen en uso"
      - "Usa feature flags por seguridad"
```

## Errores comunes

- Publicar para todos a la vez.
- Olvidar los datos de privacidad y la política, lo que causa rechazo.
- Perder la clave de firma o el acceso a la cuenta de la tienda.

## Pruébalo tú mismo

Sube un build a TestFlight o a un track interno de Play e instálalo desde la tienda en un dispositivo real.
