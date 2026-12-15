---
title: Rendimiento web
summary: Haz que las páginas carguen rápido y respondan con agilidad, empezando por los cambios que más importan.
---

Las páginas rápidas mantienen a la gente leyendo y comprando. Mide primero y arregla después el mayor problema, porque adivinar hace perder tiempo.

## Mide antes de cambiar nada

Ejecuta Lighthouse en las DevTools de Chrome y anota tres números: Largest Contentful Paint (cuándo aparece el contenido principal), Interaction to Next Paint (con qué rapidez reacciona la página) y Cumulative Layout Shift (cuánto se mueven los elementos). Prueba con un perfil móvil limitado, porque la mayoría de tus visitantes no tiene tu portátil.

## Envía menos

- Comprime las imágenes y sirve formatos modernos como WebP o AVIF. Da a cada imagen un `width` y un `height` para que el diseño no salte.
- Carga de forma diferida las imágenes que quedan fuera de la primera pantalla con `loading="lazy"`.
- Elimina el JavaScript que no uses. Cada biblioteca que añades es código que el navegador debe descargar, analizar y ejecutar.

```html
<img
  src="/team.avif"
  width="800"
  height="450"
  alt="El equipo trabajando"
  loading="lazy"
/>
```

## Carga con inteligencia

Pon primero el CSS crítico y aplaza todo lo que la primera pantalla no necesite. Usa `defer` en los scripts para que no bloqueen el renderizado. Precarga el único archivo de fuente que usa tu titular y limítate a dos familias tipográficas.

## Usa la caché a fondo

Los archivos con un hash en el nombre, como `app.3f9a1c.js`, pueden cachearse durante un año. Envía `Cache-Control: public, max-age=31536000, immutable` para ellos y una caché corta o nula para el HTML que los referencia.

## Lo que no debes hacer

- No envíes una imagen principal de 2 MB porque se ve nítida en tu monitor.
- No bloquees el renderizado con scripts síncronos grandes en el `<head>`.
- No optimices algo que no hayas medido.

## Lista de comprobación rápida

Imágenes con tamaño y comprimidas, scripts aplazados, fuentes limitadas, recursos estáticos en caché y una ejecución de Lighthouse antes y después de cada cambio.
