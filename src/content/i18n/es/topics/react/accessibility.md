---
title: "Accesibilidad en React"
summary: 'Las apps de React accesibles funcionan con teclado y lectores de pantalla. Empieza con elementos HTML reales, etiquetas y gestión del foco.'
---

## Todos pueden usarla

Mucha gente usa teclado, lector de pantalla o zoom. En React, la mayor parte de la accesibilidad viene de usar el elemento HTML correcto y de etiquetar las cosas.

```jsx
function Field() {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>Email</label>
      <input id={id} type="email" autoComplete="email" />
    </>
  );
}

function IconButton({ onClick }) {
  return (
    <button onClick={onClick} aria-label="Close dialog">
      <CloseIcon aria-hidden="true" />
    </button>
  );
}

function Message({ text }) {
  return <p role="status">{text}</p>;   // announced by screen readers
}
```

```figure
type: layers
caption: "Hábitos que cubren la mayoría de casos."
items:
  - label: "Elementos reales"
    note: "button, a, label, nav."
    icon: code
  - label: "Etiquetas"
    note: "Cada input y botón de icono."
    icon: file
  - label: "Teclado"
    note: "Tab llega a todo."
    icon: user
  - label: "Foco"
    note: "Muévelo dentro de diálogos y de vuelta."
    icon: gear
```

```figure
type: compare
caption: "¿div o button?"
columns:
  - title: "div con onClick"
    items:
      - "No recibe foco"
      - "Sin teclas Enter ni Espacio"
      - "No se anuncia como botón"
  - title: "button"
    items:
      - "Recibe foco"
      - "Funciona con el teclado"
      - "Se anuncia correctamente"
```

## Errores comunes

- Elementos `div` clicables en lugar de botones.
- Botones de icono sin etiqueta de texto.
- Quitar el contorno de foco sin un reemplazo.

## Pruébalo tú mismo

Usa solo el teclado (Tab, Shift+Tab, Enter) para recorrer una de tus páginas. Anota todo lo que no puedas alcanzar o entender.
