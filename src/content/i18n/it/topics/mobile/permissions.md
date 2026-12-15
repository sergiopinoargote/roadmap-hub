---
title: "Permessi"
summary: 'I permessi consentono all''app di usare funzioni sensibili come fotocamera, posizione o contatti. Chiedili tardi, chiedi il minimo e gestisci bene un "no".'
---

## Guadagna la fiducia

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
caption: "Un buon flusso di permessi."
items:
  - label: "L'utente tocca la funzione"
    note: "Il bisogno è chiaro."
    icon: user
  - label: "Breve spiegazione"
    note: "Perché ti serve."
    icon: file
  - label: "Richiesta di sistema"
    note: "Consenti o nega."
    icon: phone
  - label: "Gestisci entrambe le risposte"
    note: "Mai crash al rifiuto."
    icon: check
```

```figure
type: compare
caption: "Quando chiedere?"
columns:
  - title: "All'avvio dell'app"
    items:
      - "Gli utenti non sanno perché"
      - "Molti rifiutano"
      - "Danneggia la fiducia"
  - title: "Al momento del bisogno"
    items:
      - "Motivo chiaro"
      - "Maggiore accettazione"
      - "Rispettoso"
```

## Errori comuni

- Chiedere molti permessi al primo avvio.
- Chiedere più del necessario, come la posizione esatta per un'app meteo.
- Lasciare la funzione rotta dopo un rifiuto, senza spiegazione.

## Provalo tu stesso

Aggiungi una funzione fotocamera che funziona dopo il consenso, mostra un messaggio gentile dopo il rifiuto e rimanda alle impostazioni dopo "non chiedere più".
