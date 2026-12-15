---
title: "HTML"
summary: 'HTML describe la estructura y el significado de una página con elementos como encabezados, listas, enlaces e imágenes.'
---

## Qué es HTML

HTML es el lenguaje que le dice al navegador qué hay en una página: un título, un párrafo, una imagen, un enlace. No hace que las cosas se vean bonitas. Dice qué **es** cada parte. Los colores y la distribución vienen después, con CSS.

```figure
type: flow
caption: "Tú escribes HTML. El navegador lo lee y dibuja la página."
items:
  - label: Escribes HTML
    note: Un archivo de texto que termina en .html.
    icon: file
  - label: El navegador lo lee
    note: Convierte el texto en un árbol de elementos.
    icon: browser
  - label: Ves la página
    note: Títulos, texto, imágenes y enlaces.
    icon: globe
```

## Elementos y etiquetas

Un elemento tiene una etiqueta de apertura, un contenido y una etiqueta de cierre.

```html
<h1>Mi primera página</h1>
<p>¡Hola! Estoy aprendiendo <strong>HTML</strong>.</p>
<a href="https://developer.mozilla.org">Lee la documentación</a>
<img src="gato.jpg" alt="Un gato gris durmiendo en un sofá">
```

- `<h1>` es el título principal. Usa solo uno por página.
- `<p>` es un párrafo.
- `<a href="...">` es un enlace. El atributo `href` guarda la dirección.
- `<img>` muestra una imagen. No lleva etiqueta de cierre. El texto `alt` describe la imagen para quien no puede verla.

## Elementos dentro de elementos

Los elementos se anidan como cajas. Una lista es una caja que contiene cajas más pequeñas.

```figure
type: layers
caption: "Cada elemento está dentro de su padre. Cierra primero el de dentro."
items:
  - label: html
    note: Toda la página.
    icon: file
  - label: body
    note: Todo lo que ve el visitante.
    icon: browser
  - label: ul
    note: Una lista.
    icon: box
  - label: li
    note: Un elemento de la lista.
    icon: check
```

```html
<ul>
  <li>Aprender HTML</li>
  <li>Aprender CSS</li>
  <li>Aprender JavaScript</li>
</ul>
```

## El esqueleto de toda página

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8">
    <title>Mi página</title>
  </head>
  <body>
    <h1>Hola</h1>
  </body>
</html>
```

El `head` guarda información sobre la página, como el título de la pestaña. El `body` guarda lo que la gente ve.

## Errores comunes

- Olvidar cerrar una etiqueta, como `<p>` sin `</p>`.
- Cerrar las etiquetas en el orden equivocado. Cierra primero la de dentro.
- Dejar las imágenes sin `alt`.
- Usar varios `<h1>` en una misma página.

## Pruébalo tú mismo

Crea un archivo `index.html` con un título, dos párrafos, una lista de tres pasatiempos y un enlace a tu sitio favorito. Ábrelo en el navegador haciendo doble clic en el archivo.
