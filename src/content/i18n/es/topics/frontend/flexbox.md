---
title: "Flexbox"
summary: 'Flexbox alinea elementos en una fila o una columna y controla el espacio y la alineación con unas pocas propiedades sencillas.'
---

## Distribución en una dimensión

Flexbox está hecho para poner elementos en **una línea**: una fila de botones, una barra de navegación, una tarjeta con un icono junto al texto. Lo activas en el padre y los hijos lo siguen.

```figure
type: flow
caption: "Flexbox coloca a los hijos a lo largo de un eje principal."
items:
  - label: Elemento 1
    icon: box
  - label: Elemento 2
    icon: box
  - label: Elemento 3
    icon: box
```

## Actívalo

```html
<div class="row">
  <div>Uno</div>
  <div>Dos</div>
  <div>Tres</div>
</div>
```

```css
.row {
  display: flex;
  gap: 16px;
}
```

Con eso basta para poner las tres cajas una al lado de otra con 16px entre ellas.

## Dirección

```css
.row    { display: flex; flex-direction: row; }    /* de izquierda a derecha (por defecto) */
.column { display: flex; flex-direction: column; } /* de arriba abajo */
```

## Espacio y alineación

Dos propiedades hacen casi todo el trabajo.

```figure
type: compare
caption: "Eje principal frente a eje cruzado."
columns:
  - title: justify-content
    items:
      - Actúa en el eje principal
      - En una fila, es el horizontal
      - flex-start, center, space-between
  - title: align-items
    items:
      - Actúa en el eje cruzado
      - En una fila, es el vertical
      - flex-start, center, stretch
```

```css
.navbar {
  display: flex;
  justify-content: space-between; /* logo a la izquierda, enlaces a la derecha */
  align-items: center;            /* centrado verticalmente */
}
```

## Deja que los elementos crezcan

```css
.sidebar { width: 200px; }
.content { flex: 1; }   /* ocupa todo el espacio que queda */
```

## Salto a nuevas líneas

```css
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.cards > * { flex: 1 1 200px; }
```

Cada tarjeta mide al menos unos 200px y pasa a la siguiente línea cuando no hay espacio.

## Errores comunes

- Poner `display: flex` en el hijo en lugar del padre.
- Confundir `justify-content` y `align-items` cuando la dirección es `column`. Los ejes se intercambian.
- Usar márgenes para separar cuando `gap` es más simple.

## Pruébalo tú mismo

Construye una barra de navegación: un logotipo a la izquierda y tres enlaces a la derecha, todo centrado verticalmente. Luego haz una fila de tarjetas que salte de línea en pantallas pequeñas.
