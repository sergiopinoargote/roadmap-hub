---
title: "DevTools del navegador"
summary: 'DevTools son herramientas del navegador para inspeccionar una página, probar CSS, leer errores y ver las peticiones de red.'
---

## Tu navegador tiene un taller

Todo navegador moderno incluye **DevTools**. Puedes mirar dentro de cualquier página, cambiarla en vivo y encontrar errores. Nada de lo que cambies ahí se guarda en el sitio real, así que es seguro experimentar.

Ábrelo con `F12`, o haz clic derecho sobre cualquier cosa de la página y elige **Inspeccionar**.

```figure
type: layers
caption: "Los cuatro paneles que más usarás."
items:
  - label: Elements
    note: Ver y editar el HTML y el CSS.
    icon: code
  - label: Console
    note: Leer errores, ejecutar JavaScript.
    icon: terminal
  - label: Network
    note: Ver cada petición.
    icon: globe
  - label: Application
    note: Mirar el almacenamiento y las cookies.
    icon: database
```

## Elements: prueba tu CSS en vivo

1. Haz clic derecho en un título y elige **Inspeccionar**.
2. A la derecha, busca el panel **Styles**.
3. Haz clic en un valor, como un color, y cámbialo. La página se actualiza al instante.
4. Marca o desmarca una propiedad para activarla o desactivarla.

Pasa el ratón sobre un elemento del HTML para resaltarlo en la página. El diagrama de colores muestra su margen, borde y relleno.

## Console: errores y experimentos

```js
// Escribe esto en la Console y pulsa Enter
document.title
document.querySelectorAll('a').length
```

Los mensajes rojos son errores. Haz clic en el enlace del archivo junto a uno para ir a la línea que lo causó. En tu código, `console.log(value)` imprime un valor aquí.

```js
const user = { name: 'Ana' };
console.log(user);       // mira dentro de un objeto
console.table([user]);   // tabla bonita
```

## Network: mira cada petición

Recarga la página con la pestaña Network abierta. Verás cada archivo que carga el navegador, su código de estado, tamaño y tiempo.

```figure
type: compare
caption: "Qué buscar en la pestaña Network."
columns:
  - title: Problemas
    items:
      - Filas rojas con 404 o 500
      - Imágenes muy grandes
      - Peticiones lentas
  - title: Buenas señales
    items:
      - Estado 200
      - Archivos pequeños
      - Tiempos de carga rápidos
```

## Modo adaptable

Haz clic en el pequeño icono de móvil y tableta de la barra para probar tu sitio con tamaños de móvil.

## Errores comunes

- Editar en DevTools y olvidar que los cambios desaparecen al recargar. Copia el buen cambio a tu código.
- Ignorar los errores rojos de la consola.
- Probar solo en pantalla grande.

## Pruébalo tú mismo

Abre cualquier sitio web, cambia el color de fondo de la página en Elements, busca una petición en Network y lee su código de estado, y ejecuta `document.title` en la Console.
