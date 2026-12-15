---
title: "CSS Grid"
summary: 'CSS Grid coloca elementos en filas y columnas a la vez, ideal para distribuciones de página completas y galerías.'
---

## Distribución en dos dimensiones

Flexbox trabaja en una línea. **Grid** trabaja en filas **y** columnas a la vez. Es perfecto para distribuciones de página y galerías de fotos.

```figure
type: compare
caption: "Elige la herramienta según la forma de tu diseño."
columns:
  - title: Flexbox
    items:
      - Una línea cada vez
      - Barras de navegación
      - El contenido decide el tamaño
  - title: Grid
    items:
      - Filas y columnas juntas
      - Distribuciones de página, galerías
      - El diseño decide el tamaño
```

## Tu primera cuadrícula

```html
<div class="gallery">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
```

```css
.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
}
```

`1fr` significa "una parte del espacio libre". Tres columnas de `1fr` son tres columnas iguales.

## Una galería adaptable en una línea

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
}
```

El navegador coloca tantas columnas de al menos 180px como quepan. Haz la ventana más estrecha y las columnas se reducen solas. No hace falta media query.

## Una distribución de página completa

```css
.page {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  gap: 16px;
}
header  { grid-area: header; }
aside   { grid-area: sidebar; }
main    { grid-area: main; }
footer  { grid-area: footer; }
```

```figure
type: layers
caption: "Las áreas dibujadas arriba, de arriba abajo."
items:
  - label: header
    note: Ocupa las dos columnas.
    icon: browser
  - label: sidebar + main
    note: Una columna estrecha y otra ancha.
    icon: box
  - label: footer
    note: Ocupa las dos columnas.
    icon: file
```

Leer el texto de `grid-template-areas` es como mirar un mapa de la página.

## Errores comunes

- Poner `display: grid` en los hijos en lugar del padre.
- Olvidar `gap` y luego añadir márgenes a cada elemento.
- Usar Grid para una sola fila sencilla, donde Flexbox es más fácil.

## Pruébalo tú mismo

Crea una galería de seis cajas con `repeat(auto-fill, minmax(150px, 1fr))`. Cambia el tamaño de la ventana del navegador y mira cómo cambia el número de columnas.
