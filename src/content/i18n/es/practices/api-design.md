---
title: Diseño de APIs
summary: Diseña APIs HTTP predecibles, seguras de cambiar y fáciles de usar.
---

Una API es una promesa para quienes construyen sobre ella. Los nombres predecibles y los errores claros les ahorran mucho tiempo a ellos y a ti.

## Nombra recursos, no acciones

Usa sustantivos en las URLs y deja que el método HTTP diga qué ocurre.

```text
GET    /orders          listar pedidos
POST   /orders          crear un pedido
GET    /orders/42       leer un pedido
PATCH  /orders/42       actualizar parte de él
DELETE /orders/42       eliminarlo
```

## Usa bien los códigos de estado

Devuelve 200 o 201 si todo va bien, 400 cuando la petición es incorrecta, 401 cuando quien llama no ha iniciado sesión, 403 cuando no tiene permiso, 404 cuando no existe y 500 solo para tus propios fallos. No devuelvas 200 con un error escondido en el cuerpo.

## Haz que los errores ayuden

Devuelve una estructura coherente con un código estable y un mensaje sobre el que un desarrollador pueda actuar.

```json
{ "error": { "code": "invalid_email", "message": "Email must contain an @" } }
```

## Planifica las listas

Añade paginación desde el principio, con un límite y un cursor o una página. Deja que los clientes filtren y ordenen con parámetros de consulta en lugar de inventar un endpoint nuevo para cada necesidad.

## Versiona y no rompas

Añadir un campo es seguro. Renombrar o eliminar uno rompe a los clientes. Cuando debas hacer un cambio incompatible, pon la versión en la URL o en una cabecera y mantén la anterior funcionando durante un tiempo.

## Protégela

Autentica cada petición, comprueba los permisos en el servidor, limita la frecuencia de los clientes y valida toda la entrada.

## Documéntala

Publica una descripción OpenAPI con ejemplos de peticiones y respuestas. Si no está documentada, la gente adivinará.
