---
title: "El event loop"
summary: 'JavaScript hace una cosa a la vez. El event loop decide qué se ejecuta después, así que los trabajos en espera nunca congelan tu página.'
---

## Un trabajador, una cola

JavaScript tiene un único hilo principal. Los trabajos lentos, como temporizadores y peticiones de red, se entregan al navegador. Cuando terminan, sus callbacks esperan en una cola hasta que el hilo principal queda libre.

```figure
type: flow
caption: "Cómo se ejecuta el callback de un temporizador."
items:
  - label: "Call stack"
    note: "Ejecuta tu código ahora."
    icon: gear
  - label: "Navegador"
    note: "Espera al temporizador."
    icon: browser
  - label: "Cola"
    note: "Guarda el callback terminado."
    icon: box
  - label: "Event loop"
    note: "Lo mueve a la pila cuando está libre."
    icon: check
```

```js
console.log('1: start');

setTimeout(() => console.log('4: timeout'), 0);

Promise.resolve().then(() => console.log('3: promise'));

console.log('2: end');

// Output order: 1, 2, 3, 4
```

Los callbacks de promesas (microtareas) van antes que los de temporizadores (macrotareas). Por eso "promise" se imprime antes que "timeout" aunque el retraso sea 0.

```figure
type: compare
caption: "¿Cuál va primero?"
columns:
  - title: "Microtareas"
    items:
      - ".then de promesas"
      - "Continuación de await"
      - "Se ejecutan justo después del código actual"
  - title: "Macrotareas"
    items:
      - "setTimeout, setInterval"
      - "Eventos como click"
      - "Se ejecutan tras las microtareas"
```

## Nunca bloquees el bucle

Un bucle `for` largo con millones de pasos mantiene la pila ocupada, y los clics y animaciones se congelan. Divide el trabajo pesado en partes más pequeñas o muévelo a un Web Worker.

## Errores comunes

- Creer que `setTimeout(fn, 0)` se ejecuta al instante. Se ejecuta después del código actual.
- Hacer cálculos pesados en el hilo principal.
- Esperar que el código tras una llamada asíncrona la espere sin `await`.

## Pruébalo tú mismo

Sin ejecutarlo, predice el orden de impresión de un script con dos `console.log`, un `setTimeout` y una promesa. Luego ejecútalo y compara.
