---
title: "Accesibilidad"
summary: 'Los sitios accesibles funcionan para todos, incluidas las personas que usan teclado, lectores de pantalla o zoom. Unos pocos hábitos cubren casi todo.'
---

## Por qué importa

Algunos visitantes no pueden ver la pantalla, no pueden usar el ratón o ven los colores de otra forma. Otros solo están en una calle con mucho sol. Un sitio **accesible** funciona para todos ellos, y normalmente es más fácil para todo el mundo.

```figure
type: layers
caption: "Cuatro hábitos que cubren casi todos los casos."
items:
  - label: Elementos reales
    note: button, a, nav, label.
    icon: code
  - label: Alternativas de texto
    note: alt en imágenes, etiquetas en campos.
    icon: file
  - label: Acceso con teclado
    note: Tab, Enter, foco visible.
    icon: terminal
  - label: Buen contraste
    note: El texto se lee con facilidad.
    icon: check
```

## 1. Usa el elemento correcto

```html
<!-- Mal: no se alcanza con el teclado -->
<div onclick="open()">Menú</div>

<!-- Bien: recibe foco y funciona con Enter y Espacio -->
<button type="button">Menú</button>
```

## 2. Añade alternativas de texto

```html
<img src="chart.png" alt="Las ventas crecieron un 20% de enero a marzo">
<img src="line.png" alt="">          <!-- solo decorativa: alt vacío -->

<label for="email">Correo</label>
<input id="email" type="email">
```

Un lector de pantalla lee el texto `alt` en voz alta. Describe lo que importa. Para una imagen decorativa, usa un `alt` vacío.

## 3. Mantén visible el foco del teclado

Prueba tu sitio usando solo la tecla `Tab`. Siempre debes ver dónde estás.

```css
/* Nunca hagas esto sin un reemplazo */
button:focus { outline: none; }

/* Haz esto en su lugar */
button:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
}
```

## 4. Suficiente contraste

```figure
type: compare
caption: "¿Puede leerlo todo el mundo?"
columns:
  - title: Poco contraste
    items:
      - Gris claro sobre blanco
      - Difícil de leer al aire libre
      - Falla para mucha gente
  - title: Buen contraste
    items:
      - Texto oscuro sobre fondo claro
      - Proporción de al menos 4,5 a 1
      - Fácil para todos
```

No uses solo el color para dar significado. Añade un icono o texto a un error, no solo rojo.

## Prueba rápida

1. Aparta el ratón y usa solo `Tab`, `Enter` y `Espacio`.
2. Amplía la página al 200%.
3. Ejecuta la revisión de accesibilidad de Lighthouse en las DevTools.

## Errores comunes

- Quitar el contorno de foco.
- Usar los títulos solo por su tamaño.
- Texto de placeholder en lugar de etiquetas.
- Enlaces que solo dicen "haz clic aquí". Di a dónde lleva el enlace.

## Pruébalo tú mismo

Toma una página tuya, navégala solo con el teclado y apunta tres cosas que costaron de alcanzar o ver. Arréglalas.
