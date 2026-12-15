---
title: "Nativo o multiplataforma"
summary: 'Las apps nativas usan las herramientas propias de cada plataforma para el mejor ajuste. Las herramientas multiplataforma comparten código entre ambas. Elige según habilidades del equipo, necesidades y presupuesto.'
---

## No hay una única respuesta correcta

```text
Decision guide

NATIVE (Kotlin + Swift)
  + best performance and newest platform features on day one
  + feels exactly like the platform
  - two codebases, two teams or double the work

CROSS-PLATFORM (React Native, Flutter, Kotlin Multiplatform)
  + one codebase for most screens and logic
  + faster to build and keep in sync
  - sometimes a gap for new OS features or heavy graphics
  - a layer between you and the platform to learn and debug

Ask:
  Team already knows JavaScript/React?   -> React Native
  Want one custom UI everywhere?         -> Flutter (Dart)
  Share logic only, native UI?           -> Kotlin Multiplatform
  Heavy camera, AR, games, system apps?  -> Native
  Small team, tight budget, content app? -> Cross-platform
```

```figure
type: compare
caption: "¿Nativo o multiplataforma?"
columns:
  - title: "Nativo"
    items:
      - "Mejor rendimiento y funciones más nuevas"
      - "Sensación perfecta de plataforma"
      - "Dos bases de código"
  - title: "Multiplataforma"
    items:
      - "Una base de código para casi todo"
      - "Más rápido y barato"
      - "Algunos límites con funciones nuevas o pesadas"
```

```figure
type: layers
caption: "Opciones principales."
items:
  - label: "React Native"
    note: "JavaScript y React."
    icon: code
  - label: "Flutter"
    note: "Dart, motor de renderizado propio."
    icon: gear
  - label: "Kotlin Multiplatform"
    note: "Comparte lógica, UI nativa."
    icon: box
  - label: "Nativo"
    note: "Kotlin y Swift."
    icon: phone
```

## Errores comunes

- Elegir una herramienta por moda y no porque el equipo pueda usarla.
- Esperar que "escribe una vez" signifique cero trabajo específico de plataforma.
- Ir nativo para una app de contenido simple y duplicar el costo.

## Pruébalo tú mismo

Escribe los cinco requisitos de tu idea de app y decide qué opción encaja con cada uno.
