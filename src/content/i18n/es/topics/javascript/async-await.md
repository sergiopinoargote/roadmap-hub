---
title: "Async y await"
summary: 'async y await permiten escribir código que espera resultados con un estilo simple, de arriba abajo, sobre las promesas.'
---

## Promesas que se leen como código normal

Marca una función como `async` y usa `await` antes de una promesa. La función se detiene en esa línea hasta que el resultado esté listo, pero el resto de la página sigue funcionando.

```js
async function loadUser(id) {
  const response = await fetch('/api/users/' + id);
  const user = await response.json();
  return user;
}

loadUser(7).then((user) => console.log(user.name));
```

```figure
type: flow
caption: "Qué pasa en cada await."
items:
  - label: "await fetch()"
    note: "La función se pausa."
    icon: gear
  - label: "La página sigue"
    note: "Nada se bloquea."
    icon: browser
  - label: "Llega el resultado"
    note: "La función continúa."
    icon: check
```

## Errores y trabajo en paralelo

Usa `try...catch` para los errores. Usa `Promise.all` cuando dos peticiones no dependen una de otra.

```js
async function loadAll() {
  try {
    const [user, orders] = await Promise.all([
      fetch('/api/user').then((r) => r.json()),
      fetch('/api/orders').then((r) => r.json()),
    ]);
    return { user, orders };
  } catch (error) {
    console.error('Could not load', error);
    return null;
  }
}
```

```figure
type: compare
caption: "¿Secuencial o en paralelo?"
columns:
  - title: "await uno por uno"
    items:
      - "La segunda espera a la primera"
      - "Más lento"
      - "Necesario si una depende de la otra"
  - title: "Promise.all"
    items:
      - "Las dos empiezan juntas"
      - "Más rápido"
      - "Para trabajos independientes"
```

## Errores comunes

- Usar `await` fuera de una función `async`.
- Hacer await dentro de un bucle cuando los trabajos podrían ir en paralelo.
- Olvidar `try...catch`, y que una petición fallida rompa el flujo.

## Pruébalo tú mismo

Escribe una función `async` que cargue dos URLs en paralelo e imprima cuántos elementos devolvió cada una. Añade un `try...catch`.
