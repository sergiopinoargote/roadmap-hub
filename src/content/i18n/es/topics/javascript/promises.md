---
title: "Promesas"
summary: 'Una promesa es un valor que llegará más tarde. Está esperando, terminó con un resultado o falló con un error.'
---

## Un ticket para un resultado

Algunos trabajos tardan: cargar datos, esperar un temporizador. Una **promesa** es como un ticket que recibes mientras esperas. Más tarde se convierte en un resultado o en un error.

```figure
type: flow
caption: "La vida de una promesa."
items:
  - label: "Pendiente"
    note: "Esperando el resultado."
    icon: gear
  - label: "Cumplida"
    note: "Funcionó. Recibes un valor."
    icon: check
  - label: "Rechazada"
    note: "Falló. Recibes un error."
    icon: warning
```

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

wait(500)
  .then(() => console.log('Half a second passed'))
  .catch((err) => console.error('Failed', err))
  .finally(() => console.log('Done'));
```

- `.then()` se ejecuta cuando funciona.
- `.catch()` se ejecuta cuando falla.
- `.finally()` se ejecuta en ambos casos.

## Varias promesas juntas

```js
const a = fetch('/api/user').then((r) => r.json());
const b = fetch('/api/orders').then((r) => r.json());

Promise.all([a, b]).then(([user, orders]) => {
  console.log(user, orders);   // runs when BOTH finish
});

Promise.race([a, wait(3000)]); // first one to finish wins
```

```figure
type: compare
caption: "¿Qué ayudante usar?"
columns:
  - title: "Promise.all"
    items:
      - "Espera todas las promesas"
      - "Falla si una falla"
      - "Ideal para peticiones en paralelo"
  - title: "Promise.race"
    items:
      - "Gana la primera que termina"
      - "Resultado o error"
      - "Bueno para timeouts"
```

## Errores comunes

- Olvidar `.catch()`. Los errores pasan entonces desapercibidos.
- No devolver la promesa dentro de `.then()`, lo que rompe la cadena.
- Hacer peticiones una tras otra cuando podrían ir juntas con `Promise.all`.

## Pruébalo tú mismo

Escribe una función `delay(ms)` que devuelva una promesa. Usa `Promise.all` para esperar tres retrasos a la vez y muestra el tiempo total.
