---
title: "Prestazioni"
summary: 'Gli utenti percepiscono le prestazioni come avvio rapido, scorrimento fluido e buona batteria. Tieni libero il thread principale, carica meno, usa più cache e misura su un telefono reale e vecchio.'
---

## Fluido, veloce, leggero

```kotlin
// Mobile performance: what users feel
// Targets: start in < 2 s, scroll at 60 fps (16 ms per frame), no freezes, low battery use.

// 1. Never block the main thread
viewModelScope.launch(Dispatchers.IO) { val data = repo.loadBig() }    // work off the UI thread

// 2. Lists: create only visible rows, give stable keys
LazyColumn { items(products, key = { it.id }) { ProductRow(it) } }       // not Column + forEach

// 3. Images: resize and cache (Coil, Glide, Kingfisher, SDWebImage)
AsyncImage(model = url, contentDescription = null, modifier = Modifier.size(96.dp))

// 4. Startup: load the minimum first, do the rest after the first screen is visible
// 5. Network: batch requests, compress, cache, avoid polling (use push)
// 6. Battery: no wake locks, no constant GPS, use WorkManager for background tasks

// Measure, do not guess
//   Android Studio Profiler, Macrobenchmark, Perfetto
//   Xcode Instruments (Time Profiler, Allocations), MetricKit
//   Test on a slow, old, real device: that is your slowest user
```

```figure
type: layers
caption: "Cosa proteggere."
items:
  - label: "Tempo di avvio"
    note: "Prima schermata in fretta."
    icon: gear
  - label: "Fluidità"
    note: "60 fotogrammi al secondo."
    icon: phone
  - label: "Memoria e batteria"
    note: "Fai meno in background."
    icon: gear
  - label: "Uso dei dati"
    note: "Meno richieste e più piccole."
    icon: cloud
```

```figure
type: flow
caption: "Ottimizza con prove."
items:
  - label: "Misura"
    note: "Profiler su un dispositivo reale."
    icon: terminal
  - label: "Trova il collo di bottiglia"
    note: "Il costo maggiore."
    icon: warning
  - label: "Correggi una cosa"
    note: "La modifica più piccola."
    icon: gear
  - label: "Misura di nuovo"
    note: "Conferma il miglioramento."
    icon: check
```

## Errori comuni

- Lavoro pesante sul thread principale, che causa blocchi.
- Caricare immagini a dimensione piena in piccole miniature.
- Ottimizzare su un telefono nuovo e veloce e mai su uno lento.

## Provalo tu stesso

Fai il profiling dell'avvio della tua app, trova la voce più pesante e spostala dopo la prima schermata.
