---
title: "Módulos ES"
summary: 'Los módulos dividen el código JavaScript en archivos pequeños. Cada archivo exporta lo que comparte e importa lo que necesita.'
---

## Un archivo grande es difícil

Cuando todo tu código vive en un solo archivo, se vuelve largo y desordenado. Los **módulos** te permiten dividirlo en archivos pequeños, cada uno con un trabajo, y conectarlos con `export` e `import`.

```figure
type: flow
caption: "Un archivo comparte, otro archivo usa."
items:
  - label: math.js
    note: Define y exporta funciones.
    icon: file
  - label: export
    note: Hace pública una función.
    icon: box
  - label: import
    note: La trae a otro archivo.
    icon: code
  - label: main.js
    note: Usa la función.
    icon: check
```

## Exportar desde un archivo

```js
// math.js
export function add(a, b) {
  return a + b;
}

export const PI = 3.14159;
```

## Importar en otro archivo

```js
// main.js
import { add, PI } from './math.js';

console.log(add(2, 3)); // 5
console.log(PI);        // 3.14159
```

La ruta empieza con `./` para un archivo de la misma carpeta.

## Exportación por defecto

Un archivo puede tener una cosa principal para compartir.

```js
// greet.js
export default function greet(name) {
  return 'Hola, ' + name;
}
```

```js
// main.js
import greet from './greet.js';   // sin llaves

console.log(greet('Ana'));
```

```figure
type: compare
caption: "Dos tipos de exportación."
columns:
  - title: Exportación con nombre
    items:
      - export function add() {}
      - import { add } from './math.js'
      - Muchas por archivo
  - title: Exportación por defecto
    items:
      - export default greet
      - import greet from './greet.js'
      - Una por archivo
```

## Usar módulos en el navegador

Añade `type="module"` a la etiqueta `script` que carga tu archivo, por ejemplo con `src="main.js"`.

Con `type="module"`, el navegador entiende `import` y `export`. El código de un módulo también es privado por defecto: las variables no se filtran a otros archivos.

## Errores comunes

- Olvidar el `.js` en la ruta al importar en el navegador.
- Usar llaves para una importación por defecto, o dejarlas fuera para una importación con nombre.
- Abrir la página haciendo doble clic en el archivo. Los módulos necesitan un servidor local, como el que te da Vite.

## Pruébalo tú mismo

Crea `utils.js` con dos funciones exportadas e impórtalas las dos en `main.js`. Carga `main.js` con `type="module"` usando un servidor local.
