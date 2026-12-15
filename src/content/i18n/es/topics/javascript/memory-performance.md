---
title: "Memoria y rendimiento"
summary: 'JavaScript limpia la memoria por ti, pero aún puedes perderla o hacer código lento. Aprende las causas habituales y arreglos simples.'
---

## Cómo se limpia la memoria

JavaScript tiene un **recolector de basura**. Elimina los valores a los que ya nada puede llegar. Una fuga ocurre cuando algo sigue apuntando a datos que ya no necesitas.

```figure
type: flow
caption: "Cuándo se libera la memoria."
items:
  - label: "Valor creado"
    note: "Lo usas."
    icon: box
  - label: "Nada apunta a él"
    note: "Inalcanzable."
    icon: warning
  - label: "Recolectado"
    note: "Memoria liberada."
    icon: check
```

```js
// Memory leak: the listener keeps 'bigData' alive forever
function setup() {
  const bigData = new Array(1_000_000).fill('x');
  window.addEventListener('resize', () => console.log(bigData.length));
}

// Fix: remove the listener when you do not need it
function setupSafe() {
  const handler = () => console.log('resized');
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);
}
```

## Hacer menos trabajo

El rendimiento suele significar evitar trabajo repetido. Un **debounce** espera hasta que el usuario deja de escribir antes de ejecutar código costoso.

```js
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const onSearch = debounce((text) => console.log('Search', text), 300);
// typing fast calls onSearch many times, but it runs once, 300ms after the last key
```

```figure
type: layers
caption: "Fuentes comunes de fugas."
items:
  - label: "Event listeners"
    note: "Nunca eliminados."
    icon: gear
  - label: "Temporizadores"
    note: "setInterval nunca limpiado."
    icon: gear
  - label: "Variables globales"
    note: "Guardan datos para siempre."
    icon: globe
  - label: "Cachés grandes"
    note: "Crecen sin límite."
    icon: database
```

## Errores comunes

- Adivinar qué es lento. Mide primero con la pestaña Performance de DevTools.
- Olvidar `clearInterval` y `removeEventListener`.
- Hacer trabajo pesado dentro de un bucle cuando podría ejecutarse una vez fuera.

## Pruébalo tú mismo

Abre la pestaña Performance de DevTools, graba una interacción de la página y encuentra la tarea más larga. Escribe qué la causó.
