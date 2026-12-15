---
title: "JavaScript asíncrono"
summary: 'Algunas tareas tardan, como cargar datos. JavaScript asíncrono permite que la página siga funcionando mientras espera, con promesas y async/await.'
---

## Esperar sin congelarse

Cargar datos de un servidor toma tiempo. Si JavaScript se detuviera a esperar, toda la página se congelaría. El código **asíncrono** inicia una tarea, sigue adelante y vuelve cuando la tarea termina.

```figure
type: flow
caption: "La página sigue funcionando mientras corre la tarea."
items:
  - label: Inicia la tarea
    note: Por ejemplo, pedir datos a un servidor.
    icon: code
  - label: Sigue adelante
    note: La página sigue respondiendo.
    icon: browser
  - label: La tarea termina
    note: El resultado está listo.
    icon: server
  - label: Tu código continúa
    note: Muestra los datos.
    icon: check
```

## Promesas

Una **promesa** es una nota que dice "te daré un valor más tarde". Puede terminar bien o mal.

```js
const promise = fetch('https://api.example.com/users');

promise
  .then((response) => response.json())
  .then((users) => console.log(users))
  .catch((error) => console.log('Algo falló', error));
```

- `.then` se ejecuta cuando sale bien.
- `.catch` se ejecuta si falla.

## async y await: la forma fácil

`await` pausa **dentro** de una función async hasta que la promesa esté lista. La página no se congela.

```js
async function loadUsers() {
  try {
    const response = await fetch('https://api.example.com/users');
    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.log('Algo falló', error);
  }
}

loadUsers();
```

Se lee de arriba abajo como el código normal, y es más fácil de entender que una cadena de `.then`.

```figure
type: compare
caption: "El mismo trabajo, dos estilos."
columns:
  - title: then / catch
    items:
      - Cadenas de funciones
      - Más difícil de leer si es largo
  - title: async / await
    items:
      - Se lee de arriba abajo
      - try / catch para los errores
```

## Hacer cosas a la vez

```js
const [users, posts] = await Promise.all([
  fetch('/api/users').then((r) => r.json()),
  fetch('/api/posts').then((r) => r.json()),
]);
```

`Promise.all` inicia las dos peticiones juntas y espera a ambas. Es más rápido que hacerlas una tras otra.

## Errores comunes

- Olvidar `await`. Entonces obtienes una promesa en lugar del valor.
- Usar `await` fuera de una función `async`.
- No manejar los errores. Las redes fallan, así que usa siempre `try / catch`.

## Pruébalo tú mismo

Escribe una función async que espere un segundo con `new Promise((resolve) => setTimeout(resolve, 1000))` y luego imprima "Listo". Llámala e imprime "Esperando..." justo después de la llamada. ¿Cuál aparece primero?
