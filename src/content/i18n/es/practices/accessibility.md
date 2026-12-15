---
title: Accesibilidad
summary: Crea páginas que se puedan usar con teclado, con lector de pantalla o con baja visión.
---

Accesibilidad significa que todo el mundo puede usar lo que construyes, incluidas las personas que navegan con teclado, usan un lector de pantalla, tienen baja visión o están con una pantalla de móvil bajo el sol. Gran parte se consigue usando bien el HTML.

## Usa el elemento correcto

Un botón debe ser un `<button>`, un enlace debe ser un `<a href>` y una página necesita encabezados reales y ordenados. Los elementos nativos traen soporte de teclado y el significado correcto para las tecnologías de apoyo.

```html
<!-- Haz esto -->
<button type="button" onclick="save()">Guardar</button>

<!-- No hagas esto -->
<div class="btn" onclick="save()">Guardar</div>
```

## Haz todo accesible con el teclado

Recorre tu página con la tecla Tab. Debes llegar a todos los controles en un orden lógico y ver siempre dónde está el foco. Nunca quites el contorno del foco sin sustituirlo por algo igual de visible.

## Describe imágenes y campos

- Da a las imágenes con significado un `alt` que diga lo que muestran. Usa `alt=""` para las decorativas.
- Conecta cada campo con un `<label>`. Un placeholder no es una etiqueta, porque desaparece al escribir.
- Indica en un mensaje de error qué falló y cómo arreglarlo.

## Comprueba el color y el tamaño

El texto normal necesita una relación de contraste de al menos 4,5:1 con su fondo. No uses el color como única señal: añade un icono o texto a un error que se muestra en rojo. Permite que el texto se amplíe al 200 % sin romper el diseño.

## Usa ARIA con moderación

ARIA cubre huecos que el HTML no puede. La primera regla es usar un elemento nativo si existe. Un ARIA incorrecto es peor que ninguno.

## Pruébalo

Recorre con Tab cada página, amplía al 200 % y prueba un lector de pantalla como VoiceOver o NVDA en tu flujo principal. Ejecuta un verificador automático como axe, pero recuerda que solo encuentra una parte de los problemas.
