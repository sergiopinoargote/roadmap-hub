---
title: "HTML semántico"
summary: 'El HTML semántico usa elementos que describen su significado, como header, nav y main, para que personas y máquinas entiendan la página.'
---

## Por qué importa el significado

Puedes construir una página entera con cajas `<div>`. Se verá bien, pero un lector de pantalla y un buscador verán un montón de cajas sin significado. Los elementos **semánticos** dicen qué es cada parte.

```figure
type: compare
caption: "Mismo aspecto, significado muy distinto."
columns:
  - title: Solo divs
    items:
      - div class="top"
      - div class="menu"
      - div class="content"
  - title: Semántico
    items:
      - header
      - nav
      - main
```

## Los elementos principales de una página

```html
<header>
  <h1>Mi blog</h1>
  <nav>
    <a href="/">Inicio</a>
    <a href="/about">Sobre mí</a>
  </nav>
</header>

<main>
  <article>
    <h2>Mi primera entrada</h2>
    <p>Bienvenido a mi blog.</p>
  </article>
  <aside>Enlaces que me gustan</aside>
</main>

<footer>Hecho por Ana</footer>
```

```figure
type: layers
caption: "Una página típica, de arriba abajo."
items:
  - label: header
    note: Logotipo y título.
    icon: browser
  - label: nav
    note: Enlaces a otras páginas.
    icon: globe
  - label: main
    note: El contenido principal y único de la página.
    icon: file
  - label: footer
    note: Contacto, derechos de autor.
    icon: box
```

- `<header>` es la parte de arriba de la página o de una sección.
- `<nav>` contiene los enlaces principales.
- `<main>` contiene el contenido único. Úsalo una sola vez.
- `<article>` es contenido que tiene sentido por sí solo, como una entrada.
- `<section>` agrupa contenido relacionado bajo un título.
- `<aside>` es contenido lateral.
- `<footer>` es la parte de abajo.

## Usa el elemento correcto para cada trabajo

```html
<!-- Mal: un div que finge ser un botón -->
<div class="btn" onclick="save()">Guardar</div>

<!-- Bien: un botón real funciona con el teclado sin trabajo extra -->
<button type="button">Guardar</button>
```

A un `<button>` real se llega con la tecla Tab y se pulsa con Enter. A un `div` no.

## Errores comunes

- Usar `<h3>` solo porque se ve más pequeño. Elige los títulos por orden y luego dales estilo con CSS.
- Envolver todo en `<div>` cuando existe un elemento semántico.
- Usar `<br>` para dar espacio. Usa márgenes CSS.

## Pruébalo tú mismo

Reescribe una página hecha solo con cajas `div` usando `header`, `nav`, `main`, `article` y `footer`. Debe verse igual, pero ser mucho más clara de leer.
