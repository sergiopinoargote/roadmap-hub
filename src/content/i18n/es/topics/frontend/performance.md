---
title: "Rendimiento web"
summary: 'Los sitios rápidos retienen a los visitantes. Haces una página más rápida enviando menos, cargándola con inteligencia y evitando trabajo que bloquea la pantalla.'
---

## La velocidad es una función

La gente se va de las páginas lentas. Un sitio rápido se siente mejor, aparece mejor en las búsquedas y funciona en móviles lentos. La idea principal es simple: **envía menos, y envíalo más tarde si aún no hace falta.**

```figure
type: layers
caption: "De dónde suele venir la velocidad."
items:
  - label: Imágenes más pequeñas
    note: Suele ser la mayor mejora.
    icon: file
  - label: Menos JavaScript
    note: Cada kilobyte hay que analizarlo y ejecutarlo.
    icon: code
  - label: Carga inteligente
    note: Carga de forma diferida lo que está fuera de la pantalla.
    icon: cloud
  - label: Caché
    note: No descargues dos veces.
    icon: database
```

## 1. Arregla tus imágenes

```html
<img
  src="photo-800.webp"
  srcset="photo-400.webp 400w, photo-800.webp 800w, photo-1600.webp 1600w"
  sizes="(max-width: 600px) 100vw, 800px"
  width="800" height="533"
  loading="lazy"
  alt="Un lago de montaña al amanecer">
```

- Usa formatos modernos como **WebP** o **AVIF**.
- `srcset` permite que los móviles descarguen un archivo más pequeño.
- `loading="lazy"` espera para cargar las imágenes hasta que el usuario se acerca desplazándose. No lo uses en la primera imagen grande de arriba.
- `width` y `height` evitan que la página salte cuando aparece la imagen.

## 2. Carga menos JavaScript

```js
// Carga una librería pesada solo cuando el usuario la necesita
button.addEventListener('click', async () => {
  const { Chart } = await import('./chart.js');
  new Chart(canvas);
});
```

Quita también los paquetes que no uses y prefiere librerías pequeñas.

## 3. Primero mide

```figure
type: flow
caption: "Nunca adivines. Mide, arregla, vuelve a medir."
items:
  - label: Mide
    note: Lighthouse en las DevTools.
    icon: gear
  - label: Encuentra el mayor problema
    note: Lee el informe.
    icon: warning
  - label: Arregla una cosa
    note: Por ejemplo, redimensiona una imagen.
    icon: code
  - label: Vuelve a medir
    note: ¿Mejoró?
    icon: check
```

Abre las DevTools, elige la pestaña **Lighthouse** y ejecuta un informe. Mira las tres Core Web Vitals:

- **LCP**: qué tan rápido aparece el contenido principal.
- **INP**: qué tan rápido reacciona la página cuando haces clic.
- **CLS**: cuánto saltan las cosas mientras carga.

## 4. Deja que el navegador guarde archivos en caché

Los alojamientos pueden decirle al navegador que guarde archivos para visitas posteriores. Los archivos estáticos con un hash en el nombre, como `app.4f3a9.js`, se pueden guardar mucho tiempo sin riesgo.

## Errores comunes

- Subir una foto de 5 MB directamente de la cámara.
- Cargar de forma diferida la imagen principal de arriba de la página.
- Añadir una librería enorme para usar una sola función pequeña.
- Optimizar sin medir.

## Pruébalo tú mismo

Ejecuta Lighthouse en una página tuya. Apunta las tres sugerencias más grandes, arregla la más fácil y ejecútalo de nuevo.
