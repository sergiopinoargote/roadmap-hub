---
title: "Conceptos básicos de SEO"
summary: 'El SEO ayuda a los buscadores a entender y mostrar tus páginas. Buenos títulos, encabezados claros, carga rápida y contenido útil hacen casi todo el trabajo.'
---

## Que te encuentren las personas adecuadas

**SEO** (optimización para motores de búsqueda) significa hacer que tus páginas sean fáciles de leer y entender para los buscadores, para que puedan mostrarlas a quienes las buscan. No hay trucos. Una estructura clara y contenido útil hacen casi todo el trabajo.

```figure
type: flow
caption: "Cómo llega una página a los resultados de búsqueda."
items:
  - label: Rastrear
    note: Un robot visita tu página.
    icon: globe
  - label: Entender
    note: Lee títulos, encabezados y texto.
    icon: code
  - label: Indexar
    note: La página se guarda en su base de datos.
    icon: database
  - label: Clasificar
    note: Muestra la mejor coincidencia para una búsqueda.
    icon: check
```

## Las etiquetas del head que importan

```html
<head>
  <title>Recetas de pan fresco para principiantes | La cocina de Ana</title>
  <meta name="description" content="Recetas de pan fáciles con ingredientes sencillos y fotos paso a paso.">
  <link rel="canonical" href="https://example.com/recetas-de-pan">
</head>
```

- El **title** aparece como el enlace azul grande en los resultados. Mantenlo en unos 60 caracteres y describe la página.
- La **description** es el texto pequeño de debajo. Escríbela para personas, unos 150 caracteres.
- El enlace **canonical** le dice a los buscadores cuál es la dirección principal si la misma página existe en varias URL.

## Usa encabezados y buen HTML

```html
<main>
  <h1>Recetas de pan para principiantes</h1>
  <h2>Pan blanco básico</h2>
  <p>Necesitas harina, agua, levadura y sal...</p>
</main>
```

Usa un solo `h1`, luego `h2` y `h3` en orden. Usa elementos semánticos, texto de enlace descriptivo y `alt` en las imágenes.

## Comparte bien en las redes sociales

```html
<meta property="og:title" content="Recetas de pan para principiantes">
<meta property="og:description" content="Pan fácil, paso a paso.">
<meta property="og:image" content="https://example.com/bread.jpg">
```

## Bases técnicas

```figure
type: layers
caption: "Una base técnica sana."
items:
  - label: HTTPS
    note: Dirección segura.
    icon: lock
  - label: Carga rápida
    note: Buenas Core Web Vitals.
    icon: gear
  - label: Apta para móviles
    note: Diseño adaptable.
    icon: phone
  - label: Sitemap
    note: Una lista de tus páginas.
    icon: file
```

Un archivo `sitemap.xml` lista tus páginas, y un archivo `robots.txt` dice a los robots adónde pueden ir.

## Errores comunes

- El mismo título en todas las páginas.
- Esconder texto en imágenes o en contenido que solo existe con JavaScript.
- Escribir para los robots en lugar de para las personas. Gana el contenido útil.
- Olvidar que una página solo aparece si se puede rastrear.

## Pruébalo tú mismo

Elige una página tuya. Escribe un título y una descripción únicos, comprueba que tenga un solo `h1` y pruébala con la sección SEO de Lighthouse.
