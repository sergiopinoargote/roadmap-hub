---
title: "Accesibilidad"
summary: 'Las apps accesibles funcionan para todos: lectores de pantalla, texto grande, baja visión y limitaciones motoras. También hace tu app mejor para todos los usuarios.'
---

## Diseña para todas las manos, ojos y oídos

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
caption: "Áreas principales."
items:
  - label: "Etiquetas"
    note: "Describen imágenes y botones."
    icon: file
  - label: "Tamaño"
    note: "Objetivos táctiles grandes y texto escalable."
    icon: phone
  - label: "Contraste"
    note: "Colores legibles, no solo color."
    icon: check
  - label: "Orden"
    note: "Orden de lectura lógico."
    icon: gear
```

```figure
type: flow
caption: "Pruébalo."
items:
  - label: "Activa TalkBack o VoiceOver"
    note: "Lector de pantalla."
    icon: phone
  - label: "Usa tu app"
    note: "Con los ojos cerrados."
    icon: user
  - label: "Aumenta el tamaño del texto"
    note: "200%."
    icon: gear
  - label: "Arregla lo que falla"
    note: "Repite."
    icon: check
```

## Errores comunes

- Botones de icono sin etiqueta, y el lector de pantalla dice solo "botón".
- Texto en cajas de tamaño fijo que se corta al agrandarlo.
- Usar solo color, como rojo y verde, para mostrar un estado.

## Pruébalo tú mismo

Activa TalkBack o VoiceOver y completa la tarea principal de tu app sin mirar la pantalla.
