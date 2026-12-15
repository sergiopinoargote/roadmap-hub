---
title: "Diseño responsive"
summary: 'El diseño adaptable hace que una misma página funcione bien en móviles, tabletas y computadores según el ancho de la pantalla.'
---

## Un sitio, todas las pantallas

La gente abre tu sitio en un móvil, una tableta y un monitor grande. El **diseño adaptable** (responsive) hace que la misma página se ajuste a cada pantalla en lugar de romperse.

```figure
type: flow
caption: "El mismo HTML, tres distribuciones distintas."
items:
  - label: Móvil
    note: Una columna.
    icon: phone
  - label: Tableta
    note: Dos columnas.
    icon: browser
  - label: Escritorio
    note: Tres columnas y una barra lateral.
    icon: globe
```

## Paso 1: la etiqueta viewport

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Ponla en el `head`. Sin ella, los móviles fingen ser anchos y encogen tu página.

## Paso 2: construye primero para pantallas pequeñas

Escribe primero el diseño simple del móvil. Luego añade reglas para pantallas más grandes. Se llama **mobile first**.

```css
.cards {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr;          /* móvil: una columna */
}

@media (min-width: 600px) {
  .cards { grid-template-columns: 1fr 1fr; }      /* tableta */
}

@media (min-width: 960px) {
  .cards { grid-template-columns: repeat(3, 1fr); } /* escritorio */
}
```

Una **media query** aplica sus reglas solo cuando se cumple la condición. `min-width: 600px` significa "cuando la pantalla mide al menos 600px de ancho".

## Paso 3: unidades flexibles

```figure
type: compare
caption: "Los tamaños fijos se rompen. Los flexibles se adaptan."
columns:
  - title: Fijos
    items:
      - width 800px
      - font-size 14px
      - Se desplaza de lado en un móvil
  - title: Flexibles
    items:
      - max-width 100%
      - rem y %
      - Cabe en cualquier pantalla
```

```css
img { max-width: 100%; height: auto; }   /* las imágenes nunca se desbordan */
body { font-size: 1rem; }                /* relativo a la configuración del usuario */
.container { width: min(100% - 2rem, 70rem); margin-inline: auto; }
```

## Errores comunes

- Olvidar la etiqueta meta viewport.
- Poner anchos fijos en píxeles a bloques grandes.
- Probar solo en tu propio computador. Pulsa `F12` y usa la barra de dispositivos para probar tamaños de móvil.

## Pruébalo tú mismo

Toma una página con tres tarjetas. Haz que sean una columna en móviles, dos en tabletas y tres en escritorio. Pruébalo con la barra de dispositivos de las DevTools.
