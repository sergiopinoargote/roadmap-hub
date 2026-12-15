---
title: "TypeScript"
summary: 'TypeScript es JavaScript con tipos. Encuentra errores mientras escribes, antes de que el código se ejecute.'
---

## JavaScript más tipos

Añades **tipos** a variables, parámetros y resultados. El editor te avisa cuando un valor es del tipo equivocado.

```ts
function greet(name: string, times: number = 1): string {
  return ('Hello, ' + name + '! ').repeat(times);
}

greet('Ana');        // ok
// greet(42);        // Error: number is not a string

interface User {
  id: number;
  name: string;
  email?: string;    // optional
}

const user: User = { id: 1, name: 'Ana' };

type Status = 'idle' | 'loading' | 'done';
let status: Status = 'idle';
// status = 'broken';  // Error: not an allowed value
```

```figure
type: flow
caption: "De TypeScript al navegador."
items:
  - label: "Archivo .ts"
    note: "Escribes los tipos."
    icon: file
  - label: "Compilador"
    note: "Comprueba y quita los tipos."
    icon: gear
  - label: "Archivo .js"
    note: "Se ejecuta JavaScript normal."
    icon: browser
```

```figure
type: compare
caption: "El mismo error, dos mundos."
columns:
  - title: "JavaScript"
    items:
      - "El error aparece al ejecutar"
      - "Puede verlo un usuario"
      - "Error hallado tarde"
  - title: "TypeScript"
    items:
      - "El error aparece en el editor"
      - "Se arregla antes de publicar"
      - "Error hallado pronto"
```

## Consejos para empezar

- Deja que TypeScript infiera tipos cuando pueda. Escríbelos en entradas y salidas de funciones.
- Usa `interface` o `type` para describir objetos.
- Evita `any`. Apaga las comprobaciones.

## Errores comunes

- Usar `any` en todas partes para silenciar errores.
- Pensar que los tipos existen en tiempo de ejecución. Se eliminan al compilar.
- Tipar demasiado. El código simple necesita pocas anotaciones.

## Pruébalo tú mismo

Describe un `Product` con id, nombre y precio. Escribe `totalPrice(products: Product[]): number` y llámala con un valor incorrecto para ver el error.
