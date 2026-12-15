---
title: "Seguridad móvil"
summary: 'Una app móvil corre en un dispositivo que el atacante puede controlar. Guarda secretos en el servidor, almacena tokens de forma segura, usa HTTPS y valida todo en el servidor.'
---

## Asume que la app se puede abrir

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
caption: "Protege cada área."
items:
  - label: "Secretos"
    note: "No en la app. En el servidor."
    icon: lock
  - label: "Almacenamiento"
    note: "Keystore y Keychain."
    icon: database
  - label: "Red"
    note: "Solo HTTPS, pinning opcional."
    icon: globe
  - label: "Servidor"
    note: "Nunca confíes en el cliente."
    icon: server
```

```figure
type: compare
caption: "Qué puede y qué no puede ocultar la app."
columns:
  - title: "No puede ocultar"
    items:
      - "Claves de API dentro del paquete"
      - "La lógica del código"
      - "Las peticiones que envía"
  - title: "Puede proteger"
    items:
      - "Tokens de usuario en almacenamiento seguro"
      - "Datos en tránsito con TLS"
      - "Pantallas sensibles"
```

## Errores comunes

- Escribir claves secretas de API en el código de la app.
- Guardar tokens en preferencias sin protección o en logs.
- Confiar en que la app haga cumplir precios o permisos.

## Pruébalo tú mismo

Descomprime tu propio APK o IPA y busca textos que parezcan claves. Luego muévelos a tu servidor.
