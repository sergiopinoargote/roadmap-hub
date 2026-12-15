---
title: "Conceptos básicos de HTTP"
summary: 'HTTP es el lenguaje que usan navegadores y servidores para hablar. Una petición pide algo y una respuesta contesta.'
---

## Petición y respuesta

Toda interacción web es un par: el cliente envía una **petición** y el servidor devuelve una **respuesta**. Ambas tienen una primera línea, cabeceras y a veces un cuerpo.

```figure
type: flow
caption: "Un viaje de ida y vuelta HTTP."
items:
  - label: "Cliente"
    note: "Envía una petición."
    icon: browser
  - label: "Servidor"
    note: "Hace el trabajo."
    icon: server
  - label: "Respuesta"
    note: "Estado, cabeceras, cuerpo."
    icon: file
```

```http
GET /users/7 HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer <token>

---

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=60

{ "id": 7, "name": "Ana" }
```

```figure
type: layers
caption: "Partes de una petición."
items:
  - label: "Método"
    note: "GET, POST, PUT, DELETE."
    icon: gear
  - label: "Ruta de la URL"
    note: "Lo que quieres."
    icon: globe
  - label: "Cabeceras"
    note: "Información extra."
    icon: file
  - label: "Cuerpo"
    note: "Datos que envías."
    icon: box
```

```figure
type: compare
caption: "¿Seguro o cambia datos?"
columns:
  - title: "GET"
    items:
      - "Solo lee"
      - "Se puede cachear"
      - "Nunca cambia datos"
  - title: "POST, PUT, DELETE"
    items:
      - "Crear, reemplazar, eliminar"
      - "Normalmente sin caché"
      - "Cambian datos en el servidor"
```

## Errores comunes

- Usar GET para cambiar datos.
- Poner secretos en la URL. Las URL acaban en los logs.
- Ignorar la cabecera `Content-Type` al enviar un cuerpo.

## Pruébalo tú mismo

Abre las DevTools del navegador, ve a la pestaña Network, carga una página y lee una petición y las cabeceras de su respuesta.
