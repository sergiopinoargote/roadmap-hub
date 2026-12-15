---
title: "Permisos"
summary: 'Los permisos permiten a la app usar funciones sensibles como cámara, ubicación o contactos. Pídelos tarde, pide lo mínimo y maneja bien un "no".'
---

## Gánate la confianza

```kotlin
// Ask for a permission only when the user needs the feature, and explain why.

// Android (Compose + Accompanist or the Activity Result API)
val launcher = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
    if (granted) openCamera() else showHowToEnableInSettings()
}
Button(onClick = { launcher.launch(Manifest.permission.CAMERA) }) { Text("Scan code") }
// Also declare it in AndroidManifest.xml: <uses-permission android:name="android.permission.CAMERA" />

// iOS: add the reason text in Info.plist (NSCameraUsageDescription), then
// AVCaptureDevice.requestAccess(for: .video) { granted in ... }

// Flow
// 1. Check the current status   2. If needed, show your own short explanation
// 3. Ask the system prompt      4. If denied: the feature degrades gracefully
// 5. If "don't ask again": explain and link to the app settings

// Prefer less access: photo picker instead of full gallery, approximate location when enough,
// foreground-only location unless background is truly required.
```

```figure
type: flow
caption: "Un buen flujo de permisos."
items:
  - label: "El usuario toca la función"
    note: "La necesidad es clara."
    icon: user
  - label: "Explicación breve"
    note: "Por qué lo necesitas."
    icon: file
  - label: "Aviso del sistema"
    note: "Permitir o denegar."
    icon: phone
  - label: "Maneja ambas respuestas"
    note: "Nunca falles al denegar."
    icon: check
```

```figure
type: compare
caption: "¿Cuándo pedir?"
columns:
  - title: "Al iniciar la app"
    items:
      - "Los usuarios no saben por qué"
      - "Muchos deniegan"
      - "Daña la confianza"
  - title: "En el momento de necesidad"
    items:
      - "Razón clara"
      - "Mayor aceptación"
      - "Respetuoso"
```

## Errores comunes

- Pedir muchos permisos en el primer arranque.
- Pedir más de lo necesario, como ubicación exacta para una app del clima.
- Dejar la función rota tras una denegación, sin explicación.

## Pruébalo tú mismo

Añade una función de cámara que funcione al permitir, muestre un mensaje amable al denegar y enlace a ajustes tras "no volver a preguntar".
