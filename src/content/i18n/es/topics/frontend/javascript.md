---
title: "JavaScript"
summary: 'JavaScript es el lenguaje que hace reaccionar a las páginas web: guarda valores, toma decisiones y cambia la página cuando el usuario actúa.'
---

## Qué hace JavaScript

HTML da la estructura y CSS da el estilo. **JavaScript** da el comportamiento: un menú que se abre, un formulario que revisa lo que escribes, un contador que sube cuando haces clic.

```figure
type: layers
caption: "Los tres lenguajes de la web."
items:
  - label: JavaScript
    note: Lo que pasa cuando haces clic.
    icon: gear
  - label: CSS
    note: Cómo se ve.
    icon: browser
  - label: HTML
    note: Qué hay en la página.
    icon: file
```

## Variables: cajas con nombre

```js
const name = 'Ana';       // no se puede reasignar
let score = 0;            // puede cambiar después

score = score + 10;
console.log(name, score); // Ana 10
```

Usa `const` por defecto. Usa `let` solo cuando el valor deba cambiar. `console.log` escribe en la consola (pulsa `F12` para abrirla).

## Valores que usarás todos los días

```js
const age = 30;                 // número
const city = 'Lima';            // string (texto)
const isStudent = true;         // booleano (true o false)
const hobbies = ['música', 'fútbol']; // array (una lista)
const user = { name: 'Ana', age: 30 }; // objeto (valores con nombre)

console.log(hobbies[0]);   // música
console.log(user.name);    // Ana
```

## Tomar decisiones

```js
const hour = 15;

if (hour < 12) {
  console.log('Buenos días');
} else {
  console.log('Buenas tardes');
}
```

## Funciones: recetas reutilizables

```figure
type: flow
caption: "Una función recibe datos, trabaja y devuelve un resultado."
items:
  - label: Entrada
    note: Los valores que le das.
    icon: user
  - label: Función
    note: Los pasos que sigue.
    icon: gear
  - label: Salida
    note: El valor que devuelve.
    icon: check
```

```js
function add(a, b) {
  return a + b;
}

const total = add(2, 3);
console.log(total); // 5
```

## Bucles: repetir sin copiar

```js
const fruits = ['manzana', 'pera', 'ciruela'];

for (const fruit of fruits) {
  console.log('Me gusta la ' + fruit);
}
```

## Errores comunes

- Usar `=` cuando querías `===` para comparar dos valores.
- Olvidar que los arrays empiezan en la posición `0`.
- Cambiar el valor de una `const`.
- Escribir mal el nombre de una variable. JavaScript ve `Name` y `name` como distintas.

## Pruébalo tú mismo

Abre la consola del navegador con `F12`. Crea una `const` con tu nombre y una función `greet(name)` que devuelva `'Hola, ' + name`. Llámala e imprime el resultado.
