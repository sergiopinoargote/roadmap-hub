---
title: "El panorama móvil"
summary: 'La mayoría de las apps apuntan a dos plataformas, Android e iOS. Cada una tiene su propio lenguaje, herramientas, reglas de diseño y tienda.'
---

## Dos mundos

```text
Android vs iOS at a glance

                 Android                         iOS
Language         Kotlin (also Java)              Swift (also Objective-C)
UI toolkit       Jetpack Compose, XML views      SwiftUI, UIKit
IDE              Android Studio (any OS)         Xcode (Mac only)
Store            Google Play                     App Store
Review           Mostly automated, fast          Human review, stricter
Design           Material Design                 Human Interface Guidelines
Devices          Thousands of models/sizes       A small set of iPhones/iPads
Updates          Many old OS versions in use     Most users on recent versions

Choose where to start by asking:
  1. Where are my users? (check market and your own audience)
  2. What do I have? (a Mac is needed for iOS builds)
  3. Do I need both from day one? -> consider cross-platform (next lessons)
```

```figure
type: compare
caption: "Android e iOS."
columns:
  - title: "Android"
    items:
      - "Kotlin y Jetpack Compose"
      - "Android Studio, cualquier computadora"
      - "Muchos tamaños de dispositivo y versiones de SO"
  - title: "iOS"
    items:
      - "Swift y SwiftUI"
      - "Xcode, necesita un Mac"
      - "Menos dispositivos, revisión más estricta"
```

```figure
type: flow
caption: "Elegir por dónde empezar."
items:
  - label: "Conoce a tus usuarios"
    note: "¿Qué plataforma usan?"
    icon: user
  - label: "Revisa tus herramientas"
    note: "¿Tienes un Mac?"
    icon: gear
  - label: "Elige nativo o multiplataforma"
    note: "Próximas lecciones."
    icon: code
  - label: "Lanza una primera versión pequeña"
    note: "Aprende del uso real."
    icon: check
```

## Errores comunes

- Construir ambas plataformas antes de probar que alguien quiere la app.
- Ignorar los hábitos de diseño de cada plataforma, como la navegación hacia atrás.
- Olvidar el tiempo de revisión de las tiendas en el calendario.

## Pruébalo tú mismo

Abre las páginas de Play Store y App Store de una app que te guste y compara cómo la presenta cada plataforma.
