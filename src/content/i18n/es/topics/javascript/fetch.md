---
title: "Fetch"
summary: 'fetch pide datos a un servidor, o le envía datos. Devuelve una promesa, así que se usa con await.'
---

## Pide datos a un servidor

```figure
type: flow
caption: "Una petición y su respuesta."
items:
  - label: "Tu código"
    note: "Llama a fetch."
    icon: code
  - label: "Servidor"
    note: "Recibe la petición."
    icon: server
  - label: "Respuesta"
    note: "Estado y cuerpo."
    icon: file
  - label: "response.json()"
    note: "Lee los datos."
    icon: check
```

```js
async function getUsers() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');

  if (!response.ok) {
    throw new Error('Server answered ' + response.status);
  }

  return response.json();
}

getUsers().then((users) => console.log(users.length));
```

`fetch` solo falla por problemas de red. Un 404 o 500 igualmente da una respuesta, así que comprueba siempre `response.ok`.

## Envía datos

```js
async function createPost(title) {
  const response = await fetch('/api/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) throw new Error('Failed: ' + response.status);
  return response.json();
}
```

```figure
type: compare
caption: "¿GET o POST?"
columns:
  - title: "GET"
    items:
      - "Lee datos"
      - "Sin cuerpo"
      - "Método por defecto"
  - title: "POST"
    items:
      - "Envía datos nuevos"
      - "Lleva un cuerpo JSON"
      - "Necesita la cabecera Content-Type"
```

## Errores comunes

- No comprobar `response.ok`.
- Olvidar `await` antes de `response.json()`.
- Enviar un objeto sin `JSON.stringify`.

## Pruébalo tú mismo

Haz fetch a una API pública que elijas, imprime un campo del primer elemento y muestra un mensaje claro si la petición falla.
