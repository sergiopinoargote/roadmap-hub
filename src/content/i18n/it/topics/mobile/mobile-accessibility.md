---
title: "Accessibilità"
summary: 'Le app accessibili funzionano per tutti: screen reader, testo grande, ipovisione e limitazioni motorie. Rende anche la tua app migliore per tutti gli utenti.'
---

## Progetta per ogni mano, occhio e orecchio

```kotlin
// Accessibility: everyone can use your app (screen readers, big text, low vision, motor limits)

// Jetpack Compose
Image(painter = painterResource(R.drawable.cart), contentDescription = "Shopping cart, 3 items")
Icon(Icons.Default.Delete, contentDescription = "Delete message")       // never leave it null on actions
// Purely decorative image: Image(..., contentDescription = null)   (contentDescription = null)
IconButton(onClick = {}, modifier = Modifier.size(48.dp)) { ... }         // 48dp touch target
Modifier.semantics { heading() }                                          // mark headings

// SwiftUI
Image(systemName: "trash").accessibilityLabel("Delete message")
Text("Total").accessibilityAddTraits(.isHeader)
Text("Hello").font(.body)                                                  // scales with Dynamic Type

// Checklist
// - Labels on every control and image that matters
// - Text scales to 200% without cutting off
// - Contrast 4.5:1 for text; do not use colour alone (add icon or text)
// - Logical focus order; works with TalkBack / VoiceOver
// - Test: turn on TalkBack or VoiceOver and use your app with the screen off
```

```figure
type: layers
caption: "Aree principali."
items:
  - label: "Etichette"
    note: "Descrivono immagini e pulsanti."
    icon: file
  - label: "Dimensione"
    note: "Aree di tocco grandi e testo scalabile."
    icon: phone
  - label: "Contrasto"
    note: "Colori leggibili, non solo colore."
    icon: check
  - label: "Ordine"
    note: "Ordine di lettura logico."
    icon: gear
```

```figure
type: flow
caption: "Provalo."
items:
  - label: "Attiva TalkBack o VoiceOver"
    note: "Screen reader."
    icon: phone
  - label: "Usa la tua app"
    note: "A occhi chiusi."
    icon: user
  - label: "Aumenta la dimensione del testo"
    note: "200%."
    icon: gear
  - label: "Correggi ciò che si rompe"
    note: "Ripeti."
    icon: check
```

## Errori comuni

- Pulsanti icona senza etichetta, così lo screen reader dice solo "pulsante".
- Testo in riquadri di dimensione fissa che si taglia ingrandendolo.
- Usare solo il colore, come rosso e verde, per mostrare uno stato.

## Provalo tu stesso

Attiva TalkBack o VoiceOver e completa il compito principale della tua app senza guardare lo schermo.
