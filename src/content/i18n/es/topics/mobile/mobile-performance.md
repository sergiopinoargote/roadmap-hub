---
title: "Rendimiento"
summary: 'Los usuarios perciben el rendimiento como inicio rápido, scroll fluido y buena batería. Mantén libre el hilo principal, carga menos, usa más caché y mide en un teléfono real y antiguo.'
---

## Fluido, rápido, ligero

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
caption: "Qué proteger."
items:
  - label: "Tiempo de inicio"
    note: "Primera pantalla rápido."
    icon: gear
  - label: "Fluidez"
    note: "60 fotogramas por segundo."
    icon: phone
  - label: "Memoria y batería"
    note: "Haz menos en segundo plano."
    icon: gear
  - label: "Uso de datos"
    note: "Menos peticiones y más pequeñas."
    icon: cloud
```

```figure
type: flow
caption: "Optimiza con evidencia."
items:
  - label: "Mide"
    note: "Profiler en un dispositivo real."
    icon: terminal
  - label: "Encuentra el cuello de botella"
    note: "El mayor costo."
    icon: warning
  - label: "Arregla una cosa"
    note: "El cambio más pequeño."
    icon: gear
  - label: "Mide otra vez"
    note: "Confirma la mejora."
    icon: check
```

## Errores comunes

- Trabajo pesado en el hilo principal, causando congelamientos.
- Cargar imágenes a tamaño completo en miniaturas pequeñas.
- Optimizar en un teléfono nuevo y rápido y nunca en uno lento.

## Pruébalo tú mismo

Perfila el inicio de tu app, encuentra el elemento más pesado y muévelo después de la primera pantalla.
