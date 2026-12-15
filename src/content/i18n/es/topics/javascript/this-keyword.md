---
title: "La palabra clave this"
summary: 'this es el objeto con el que trabaja una función. Su valor depende de cómo se llama la función, no de dónde está escrita.'
---

## ¿Quién la llama?

Dentro de un método, `this` apunta al objeto que está **antes del punto** al llamarlo. Si llamas a la misma función de otra forma, `this` puede cambiar.

```js
const user = {
  name: 'Ana',
  hello() {
    return 'Hi, ' + this.name;   // this = user
  },
};

console.log(user.hello());       // 'Hi, Ana'

const fn = user.hello;
// console.log(fn());            // this is lost: not 'Ana' anymore
```

```figure
type: flow
caption: "Cómo obtiene su valor `this`."
items:
  - label: "Llamas a user.hello()"
    note: "El objeto antes del punto."
    icon: user
  - label: "this = user"
    note: "Se fija en el momento de la llamada."
    icon: gear
  - label: "this.name"
    note: "Lee Ana."
    icon: check
```

## Arreglar un this perdido

```js
const user = {
  name: 'Ana',
  hello() { return 'Hi, ' + this.name; },
};

const bound = user.hello.bind(user);
console.log(bound());            // 'Hi, Ana'

const timer = {
  name: 'Timer',
  start() {
    setTimeout(() => {
      console.log(this.name);    // arrow keeps this: 'Timer'
    }, 100);
  },
};
timer.start();
```

```figure
type: compare
caption: "¿Función normal o función flecha?"
columns:
  - title: "Función normal"
    items:
      - "this depende de la llamada"
      - "Buena para métodos de objetos"
      - "Puede usar bind"
  - title: "Función flecha"
    items:
      - "Conserva this de fuera"
      - "Buena para callbacks"
      - "No tiene this propio"
```

## Errores comunes

- Pasar un método como callback y perder `this`. Usa `bind` o una función flecha.
- Usar una función flecha como método de un objeto y esperar que `this` sea el objeto.
- Usar `this` en una función simple y obtener `undefined` en modo estricto.

## Pruébalo tú mismo

Crea un objeto `counter` con `count` y `increase()`. Pasa `counter.increase` a `setTimeout`, mira cómo falla y arréglalo con `bind`.
