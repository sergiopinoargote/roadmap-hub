---
title: "Arquitectura cliente-servidor"
summary: 'Un cliente pregunta y un servidor responde. Este patrón de petición y respuesta es la base de casi toda app web y móvil.'
---

## Preguntar y responder

```javascript
Client                         Server
(browser, phone app)           (program on a computer that waits for requests)

1. Client:  GET /users/7 HTTP/1.1  Host: api.example.com
2. Server:  looks up user 7 in the database
3. Server:  200 OK  {"id": 7, "name": "Ana"}
4. Client:  draws the profile on screen

// A tiny server (Node.js)
import http from 'node:http';
http.createServer((req, res) => {
  if (req.url === '/users/7') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ id: 7, name: 'Ana' }));
  } else { res.statusCode = 404; res.end('Not found'); }
}).listen(3000);

// The client
const user = await (await fetch('http://localhost:3000/users/7')).json();
```

```figure
type: flow
caption: "Una petición."
items:
  - label: "Cliente"
    note: "Navegador o app."
    icon: browser
  - label: "Petición"
    note: "URL, método, datos."
    icon: globe
  - label: "Servidor"
    note: "Ejecuta tu código."
    icon: server
  - label: "Respuesta"
    note: "Estado y datos."
    icon: file
```

```figure
type: layers
caption: "Dónde vive cada cosa."
items:
  - label: "Cliente"
    note: "Pantallas y entrada."
    icon: phone
  - label: "Servidor"
    note: "Reglas y seguridad."
    icon: server
  - label: "Base de datos"
    note: "Datos guardados."
    icon: database
```

## Errores comunes

- Confiar en el cliente para reglas como precio o permisos.
- Poner secretos en el código del cliente.
- Olvidar que toda petición puede fallar o ser lenta.

## Pruébalo tú mismo

Ejecuta el servidor pequeño y abre `http://localhost:3000/users/7` en tu navegador.
