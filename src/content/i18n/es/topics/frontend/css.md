---
title: "CSS"
summary: 'CSS controla cómo se ve el HTML: colores, fuentes, espacios y distribución. Seleccionas elementos y les das reglas.'
---

## Qué es CSS

HTML dice qué hay en la página. **CSS** dice cómo se ve. Con CSS cambias colores, fuentes, espacios y la posición de las cosas.

```figure
type: flow
caption: "Una regla CSS elige elementos y cambia su aspecto."
items:
  - label: Selector
    note: ¿Qué elementos? Por ejemplo todos los p.
    icon: code
  - label: Propiedad
    note: ¿Qué cambiar? Por ejemplo color.
    icon: gear
  - label: Valor
    note: ¿A qué? Por ejemplo azul.
    icon: check
```

## Tu primera regla

```css
p {
  color: darkblue;
  font-size: 18px;
}
```

`p` es el selector. Todo lo que está entre `{ }` es la lista de declaraciones. Cada una tiene una propiedad, dos puntos, un valor y un punto y coma.

## Tres formas de elegir elementos

```css
/* por etiqueta: todos los párrafos */
p { margin: 0 0 1rem; }

/* por clase: elementos con class="card" */
.card { padding: 1rem; border: 1px solid #ccc; }

/* por id: el único elemento con id="title" */
#title { font-size: 2rem; }
```

```html
<h1 id="title">Mi sitio</h1>
<div class="card">Una tarjeta</div>
<div class="card">Otra tarjeta</div>
```

Usa clases casi siempre. Un id debe ser único en la página.

## Añade CSS a una página

```html
<head>
  <link rel="stylesheet" href="styles.css">
</head>
```

Pon tus reglas en `styles.css` y enlázalo desde el `head`. Un solo archivo puede dar estilo a muchas páginas.

## Cuando dos reglas se pelean

```figure
type: compare
caption: "Gana la regla más específica o la que va después."
columns:
  - title: Pierde
    items:
      - 'p { color: red; }'
      - Escrita primero
  - title: Gana
    items:
      - '.intro { color: green; }'
      - La clase es más específica que la etiqueta
```

El navegador prefiere el selector más específico. Si son igual de específicos, gana el que está escrito al final.

## Errores comunes

- Olvidar el punto y coma al final de una declaración.
- Escribir mal una propiedad, como `colour` en lugar de `color`.
- Usar el selector de id `#` cuando querías el de clase `.`.
- Olvidar enlazar la hoja de estilos.

## Pruébalo tú mismo

Crea `styles.css`. Haz que todos los `h1` sean rojos, dale a la clase `.card` un borde gris y relleno, y enlaza el archivo desde tu página HTML.
