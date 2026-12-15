---
title: "El modelo de caja"
summary: 'Todo elemento es una caja formada por contenido, relleno, borde y margen. Conocer las cuatro capas facilita controlar los espacios.'
---

## Todo es una caja

En CSS, cada elemento es un rectángulo. Ese rectángulo tiene cuatro capas, de dentro hacia fuera.

```figure
type: layers
caption: "Las cuatro capas de toda caja."
items:
  - label: Contenido
    note: El texto o la imagen en sí.
    icon: file
  - label: Relleno (padding)
    note: Espacio interior, entre el contenido y el borde.
    icon: box
  - label: Borde
    note: La línea alrededor del relleno.
    icon: check
  - label: Margen
    note: Espacio exterior, que aparta a las otras cajas.
    icon: globe
```

## Ver las capas en código

```css
.card {
  width: 300px;
  padding: 20px;
  border: 2px solid #333;
  margin: 16px;
}
```

Esta tarjeta tiene 20px de aire por dentro, una línea de 2px alrededor y 16px de espacio entre ella y sus vecinas.

## Padding frente a margin

```figure
type: compare
caption: "¿Dentro o fuera del borde?"
columns:
  - title: Padding
    items:
      - Dentro del borde
      - Toma el color de fondo
      - Hace que la caja se sienta amplia
  - title: Margin
    items:
      - Fuera del borde
      - Siempre transparente
      - Separa las cajas entre sí
```

## Atajos

```css
.box { padding: 10px; }              /* los cuatro lados */
.box { padding: 10px 20px; }         /* arriba y abajo, luego izquierda y derecha */
.box { padding: 5px 10px 15px 20px; } /* arriba, derecha, abajo, izquierda */
```

## La trampa del tamaño

Por defecto, `width: 300px` es solo el contenido. El relleno y el borde se suman encima, así que la caja queda más ancha que 300px. Se arregla con una línea:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

Ahora `width: 300px` significa la caja entera, con relleno y borde incluidos. La mayoría de los desarrolladores lo añaden a todos sus proyectos.

## Errores comunes

- Usar margin cuando querías padding y preguntarte por qué el fondo no crece.
- Olvidar que dos márgenes verticales pueden fundirse en uno (se llama colapso de márgenes).
- Poner un ancho y sorprenderse de que la caja se desborde.

## Pruébalo tú mismo

Haz dos tarjetas con la clase `.card`. Dales relleno, borde y margen, y añade `box-sizing: border-box`. Abre las DevTools, pasa el ratón sobre una tarjeta en la pestaña Elements y mira el diagrama de colores del modelo de caja.
