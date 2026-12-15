---
title: "Variables y ámbito"
summary: 'Las variables guardan valores. Dónde declaras una decide dónde se puede usar: esa zona se llama su ámbito (scope).'
---

## const y let

Usa `const` por defecto. Usa `let` solo cuando la variable deba reasignarse. Evita `var`, la forma antigua.

```js
const price = 10;
// price = 12;   // Error: cannot reassign a const

let count = 0;
count = count + 1;

const user = { name: 'Ana' };
user.name = 'Luis';   // allowed: the object inside can change
```

```figure
type: compare
caption: "Elegir una palabra clave."
columns:
  - title: "const"
    items:
      - "No se puede reasignar"
      - "Elección por defecto"
      - "El objeto de dentro sí puede cambiar"
  - title: "let"
    items:
      - "Se puede reasignar"
      - "Para contadores y totales"
      - "Limitada a su bloque"
```

## Ámbito: dónde vive una variable

Una variable solo es visible dentro de las llaves `{ }` donde la creaste, y en los bloques que hay dentro.

```figure
type: layers
caption: "Los ámbitos interiores ven a los exteriores, no al revés."
items:
  - label: "Global"
    note: "Visible en todas partes."
    icon: globe
  - label: "Función"
    note: "Visible dentro de la función."
    icon: gear
  - label: "Bloque"
    note: "Visible solo dentro de { }."
    icon: box
```

```js
const greeting = 'Hello';        // global: visible everywhere

function show() {
  const message = 'Hi';          // function scope
  if (true) {
    const inner = 'inside';      // block scope
    console.log(inner, message, greeting);
  }
  // console.log(inner);         // Error: inner does not exist here
}
```

## Errores comunes

- Usar una variable fuera del bloque donde se declaró.
- Usar `let` para todo. Prefiere `const`.
- Crear una variable sin querer, sin `const` ni `let`.

## Pruébalo tú mismo

Escribe un bucle `for (let i = 0; i < 3; i++)` e intenta imprimir `i` después del bucle. Lee el error y explica por qué ocurre.
