---
title: "Guías de diseño de cada plataforma"
summary: 'Las Human Interface Guidelines de Apple y Material Design de Google describen cómo deben verse y comportarse las apps. Seguirlas hace que tu app se sienta familiar y fácil.'
---

## Lo familiar vence a lo ingenioso

```text
Platform design: follow the habits users already know

                    iOS (Human Interface Guidelines)      Android (Material Design)
Navigation          Tab bar at the bottom, back swipe      Bottom bar or rail, system Back
Titles              Large title, centered or left          Top app bar
Primary action      Button in nav bar or in content        Floating action button (FAB)
Alerts              Centered alert, action sheets          Dialogs, snackbars
Typography          San Francisco                          Roboto / system font
Icons               SF Symbols                             Material Symbols
Touch target        at least 44 x 44 pt                    at least 48 x 48 dp
Safe areas          Notch and Home indicator               Status and gesture bars

Basics for both
- One clear main action per screen
- Respect Dark Mode and system text size
- Use system components first, custom ones only when needed
- Give feedback for every tap (pressed state, progress, success/error)
```

```figure
type: compare
caption: "¿HIG o Material?"
columns:
  - title: "Apple HIG"
    items:
      - "Barra de pestañas, gesto de atrás"
      - "San Francisco, SF Symbols"
      - "Objetivos táctiles de 44 pt"
  - title: "Material Design"
    items:
      - "Barra superior, FAB, Atrás del sistema"
      - "Roboto, Material Symbols"
      - "Objetivos táctiles de 48 dp"
```

```figure
type: layers
caption: "Bases compartidas."
items:
  - label: "Jerarquía clara"
    note: "Una acción principal por pantalla."
    icon: check
  - label: "Tamaño táctil"
    note: "Lo bastante grande para tocar."
    icon: phone
  - label: "Modo oscuro y tamaño de texto"
    note: "Respeta los ajustes del sistema."
    icon: gear
  - label: "Respuesta visible"
    note: "Muestra cada reacción."
    icon: warning
```

## Errores comunes

- Copiar el aspecto de iOS a Android o al revés sin adaptar.
- Objetivos táctiles diminutos y bajo contraste.
- Controles personalizados que ignoran las convenciones del sistema.

## Pruébalo tú mismo

Captura la misma app en iOS y Android y lista tres diferencias de navegación y controles.
