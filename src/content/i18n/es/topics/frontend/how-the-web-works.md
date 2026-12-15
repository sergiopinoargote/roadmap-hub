---
title: "Cómo funciona la web"
summary: 'Cuando abres un sitio web, tu navegador pide archivos a un servidor y luego los dibuja. Esta lección muestra el viaje completo.'
---

## La idea general

Cuando escribes una dirección y pulsas Enter, tu navegador le pide la página a otro computador. Ese computador se llama **servidor**. Te devuelve archivos y el navegador los dibuja.

```figure
type: flow
caption: "Una visita a un sitio web, paso a paso."
items:
  - label: Escribes una URL
    note: Por ejemplo example.com.
    icon: user
  - label: DNS busca la dirección
    note: Como una guía telefónica de sitios web.
    icon: globe
  - label: El navegador envía una petición
    note: "Dame esta página, por favor."
    icon: browser
  - label: El servidor responde
    note: Envía HTML, CSS y JavaScript.
    icon: server
  - label: El navegador dibuja la página
    note: Tú ves el resultado.
    icon: check
```

## Paso a paso

1. **La URL.** Una URL como `https://example.com/about` dice a qué servidor preguntar y qué página quieres.
2. **DNS.** Los computadores hablan con números llamados direcciones IP. DNS convierte el nombre `example.com` en un número.
3. **La petición.** El navegador envía una petición HTTP: "GET de `/about`".
4. **La respuesta.** El servidor responde con un código de estado y los archivos. `200` significa éxito. `404` significa que no encontró la página.
5. **El dibujo.** El navegador lee el HTML y luego pide el CSS, las imágenes y el JavaScript que menciona.

## Cliente y servidor

```figure
type: compare
caption: "Los dos lados de todo sitio web."
columns:
  - title: Cliente (navegador)
    items:
      - Funciona en tu dispositivo
      - Muestra la página
      - Ejecuta JavaScript para botones y menús
  - title: Servidor
    items:
      - Funciona en otro computador
      - Guarda archivos y datos
      - Responde a las peticiones
```

## Míralo tú mismo

Abre cualquier sitio web, pulsa `F12` y haz clic en la pestaña **Network** (Red). Recarga la página. Cada línea es una petición que hizo el navegador. Haz clic en una para ver su código de estado.

```http
GET /about HTTP/1.1
Host: example.com

HTTP/1.1 200 OK
Content-Type: text/html
```

## Errores comunes

- Pensar que el navegador ya tiene el sitio web. Lo descarga en cada visita, o usa una copia guardada llamada caché.
- Confundir HTTP con HTTPS. HTTPS cifra el viaje, así que otras personas no pueden leerlo.
- Confundir el navegador con internet. El navegador es solo un programa que pide páginas.

## Pruébalo tú mismo

Abre la pestaña Network en un sitio que te guste. Cuenta cuántas peticiones hace una página. Busca una petición con estado `200` y mira su tipo.
