---
title: "Aclarar los requisitos"
summary: 'Antes de diseñar, escribe qué debe hacer el sistema y qué tan bien. Requisitos claros evitan construir lo equivocado.'
---

## Pregunta antes de dibujar

```text
Requirements: decide WHAT before HOW

Functional (what it does)
- Users can post a short message (max 280 chars)
- Users can follow others and see a timeline

Non-functional (how well it does it)
- Scale:        1 million daily users, 100 posts/second at peak
- Latency:      timeline loads in < 300 ms (p95)
- Availability: 99.9% (about 8.7 hours of downtime per year)
- Consistency:  a new post may take a few seconds to reach followers
- Security:     only the owner can delete a post

Out of scope (for now): direct messages, video, ads

Questions to ask first
1. Who uses it and how many?     2. What is the most important action?
3. What can be slow or wrong?    4. What can never be lost?
```

```figure
type: compare
caption: "Dos tipos de requisito."
columns:
  - title: "Funcional"
    items:
      - "Lo que hace el sistema"
      - "Publicar, seguir, buscar"
      - "Se comprueba con funciones"
  - title: "No funcional"
    items:
      - "Qué tan bien lo hace"
      - "Velocidad, escala, disponibilidad, seguridad"
      - "Guía la arquitectura"
```

```figure
type: flow
caption: "Inicio de todo diseño."
items:
  - label: "Aclara"
    note: "Haz preguntas."
    icon: user
  - label: "Escribe requisitos"
    note: "Números, no sensaciones."
    icon: file
  - label: "Fija límites"
    note: "Qué queda fuera."
    icon: warning
  - label: "Diseña"
    note: "Ahora dibuja."
    icon: gear
```

## Errores comunes

- Saltar a tecnologías sin conocer los números.
- Metas vagas como "rápido" o "escalable" sin cifra.
- Diseñar para un millón de usuarios cuando tienes cien.

## Pruébalo tú mismo

Escribe requisitos funcionales y no funcionales de un acortador de URL, con números.
