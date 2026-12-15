---
title: "Fetch y APIs"
summary: 'La Fetch API permite que JavaScript pida datos a un servidor y envíe datos de vuelta, con la función fetch que trae el navegador.'
---

## Hablar con servidores desde JavaScript

`fetch` es una función incluida en el navegador. Le das una URL y le pide datos a un servidor. El servidor suele responder con **JSON**, un formato de texto sencillo para datos.

```figure
type: flow
caption: "Una petición y su respuesta."
items:
  - label: Tu código llama a fetch
    note: Con una URL.
    icon: code
  - label: La petición sale
    note: Por internet.
    icon: globe
  - label: El servidor responde
    note: Código de estado y JSON.
    icon: server
  - label: Usas los datos
    note: Los muestras en la página.
    icon: browser
```

## Obtener datos (GET)

```js
async function loadUser() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users/1');

  if (!response.ok) {
    throw new Error('La petición falló: ' + response.status);
  }

  const user = await response.json();
  console.log(user.name);
}

loadUser();
```

Dos await: uno para la respuesta y otro para leer el cuerpo como JSON. `response.ok` es `true` para los códigos de estado del 200 al 299.

## Enviar datos (POST)

```js
async function createPost() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Hola', body: 'Mi primera entrada', userId: 1 }),
  });

  const created = await response.json();
  console.log(created);
}
```

`JSON.stringify` convierte un objeto en texto. `JSON.parse` hace lo contrario.

## Mostrarlo en la página

```js
async function showUsers() {
  const list = document.querySelector('#users');
  list.textContent = 'Cargando...';

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();

    list.textContent = '';
    for (const user of users) {
      const li = document.createElement('li');
      li.textContent = user.name;
      list.append(li);
    }
  } catch (error) {
    list.textContent = 'No se pudieron cargar los usuarios.';
  }
}
```

```figure
type: layers
caption: "Tres estados que toda pantalla con peticiones necesita."
items:
  - label: Cargando
    note: Dile al usuario que espere.
    icon: gear
  - label: Éxito
    note: Muestra los datos.
    icon: check
  - label: Error
    note: Explica qué salió mal.
    icon: warning
```

## Errores comunes

- Pensar que `fetch` falla con un 404. Solo falla por problemas de red, así que revisa `response.ok`.
- Olvidar `await response.json()`.
- No mostrar un mensaje de carga o de error.

## Pruébalo tú mismo

Pide la lista de usuarios de `https://jsonplaceholder.typicode.com/users` y muestra sus nombres en una lista. Añade un mensaje de carga y uno de error.
