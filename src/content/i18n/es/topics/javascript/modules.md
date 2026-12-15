---
title: "Módulos"
summary: 'Los módulos dividen tu código en archivos que comparten solo lo que deciden exportar. Así el código queda ordenado y reutilizable.'
---

## Un archivo, un propósito

Con los módulos ES, cada archivo tiene su propio ámbito. Lo que haces `export` puede importarse desde otros archivos.

```js
// math.js
export const PI = 3.14159;
export function area(r) {
  return PI * r * r;
}
export default function greet(name) {
  return 'Hello, ' + name;
}

// app.js
import greet, { area, PI } from './math.js';
import * as math from './math.js';

console.log(greet('Ana'), area(2), math.PI);
```

```figure
type: flow
caption: "Compartir código entre archivos."
items:
  - label: "math.js"
    note: "Exporta area y PI."
    icon: file
  - label: "import"
    note: "Nombra lo que necesitas."
    icon: code
  - label: "app.js"
    note: "Los usa."
    icon: check
```

```figure
type: compare
caption: "¿Export con nombre o por defecto?"
columns:
  - title: "Export con nombre"
    items:
      - "export const x"
      - "Se importa con { x }"
      - "Varios por archivo"
  - title: "Export por defecto"
    items:
      - "export default"
      - "Se importa con cualquier nombre"
      - "Uno por archivo"
```

## Carga código cuando haga falta

```js
// Load code only when needed
button.addEventListener('click', async () => {
  const { drawChart } = await import('./chart.js');
  drawChart();
});
```

En una página web, carga tu archivo de entrada con la etiqueta `script` y el atributo `type="module"`.

## Errores comunes

- Olvidar la extensión del archivo en imports del navegador, como `./math.js`.
- Confundir `{ name }` para imports con nombre y `name` simple para imports por defecto.
- Imports circulares, donde dos archivos se importan entre sí.

## Pruébalo tú mismo

Divide un script pequeño en dos archivos: uno que exporte una función `formatPrice` y otro que la importe y la use.
