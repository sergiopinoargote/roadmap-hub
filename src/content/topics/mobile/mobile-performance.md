---
title: 'Performance'
summary: 'Users feel performance as fast start, smooth scrolling and good battery life. Keep the main thread free, load less, cache more, and measure on a real older phone.'
resources:
  - type: docs
    title: 'Android performance'
    url: https://developer.android.com/topic/performance
  - type: docs
    title: 'React Native performance'
    url: https://reactnative.dev/docs/performance
---

## Smooth, fast, light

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
caption: "What to protect."
items:
  - label: "Start time"
    note: "First screen quickly."
    icon: gear
  - label: "Smoothness"
    note: "60 frames per second."
    icon: phone
  - label: "Memory and battery"
    note: "Do less in the background."
    icon: gear
  - label: "Data usage"
    note: "Fewer, smaller requests."
    icon: cloud
```

```figure
type: flow
caption: "Optimize with evidence."
items:
  - label: "Measure"
    note: "Profiler on a real device."
    icon: terminal
  - label: "Find the bottleneck"
    note: "The biggest cost."
    icon: warning
  - label: "Fix one thing"
    note: "Smallest change."
    icon: gear
  - label: "Measure again"
    note: "Confirm the gain."
    icon: check
```

## Common mistakes

- Heavy work on the main thread, causing freezes.
- Loading full-size images into small thumbnails.
- Optimizing on a fast new phone and never on a slow one.

## Try it yourself

Profile your app startup, find the biggest item, and move it after the first screen.
