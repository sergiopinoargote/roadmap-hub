---
title: "Seguridad web"
summary: 'La seguridad web protege a tus usuarios y sus datos. Aprende los ataques comunes, XSS y CSRF, y los hábitos que los detienen.'
---

## Piensa como un anfitrión cuidadoso

Todos los sitios de internet son puestos a prueba por atacantes. No necesitas ser un experto para evitar los problemas más comunes. Unos pocos hábitos detienen la mayoría de los ataques.

```figure
type: layers
caption: "Tus defensas, del navegador al servidor."
items:
  - label: HTTPS
    note: Cifra la conexión.
    icon: lock
  - label: Salida segura
    note: Nunca trates el texto del usuario como código.
    icon: code
  - label: Revisiones en el servidor
    note: Valida y autoriza cada petición.
    icon: server
  - label: Secretos secretos
    note: Contraseñas y claves se quedan en el servidor.
    icon: warning
```

## XSS: el código de otro en tu página

El **cross-site scripting** ocurre cuando un sitio pone texto del usuario en la página como HTML. Un atacante escribe un script en lugar de un comentario, y se ejecuta en los navegadores de otras personas.

```js
// Peligroso: el texto se lee como HTML
comment.innerHTML = userText;

// Seguro: el texto es solo texto
comment.textContent = userText;
```

Frameworks como React escapan el texto por defecto. El peligro vuelve cuando los saltas, por ejemplo con `dangerouslySetInnerHTML`.

Una cabecera **Content Security Policy** añade una segunda capa: le dice al navegador qué scripts pueden ejecutarse.

## CSRF: una petición que no querías enviar

La **falsificación de petición entre sitios** (CSRF) engaña a tu navegador para que envíe una petición, como "transferir dinero", a un sitio donde has iniciado sesión.

```figure
type: compare
caption: "Dos ataques, dos defensas principales."
columns:
  - title: XSS
    items:
      - El código del atacante corre en tu página
      - Escapa la salida
      - Usa una Content Security Policy
  - title: CSRF
    items:
      - Una petición oculta usa tu sesión
      - Cookies SameSite
      - Tokens CSRF en los formularios
```

```http
Set-Cookie: session=abc123; HttpOnly; Secure; SameSite=Lax
```

- `HttpOnly` oculta la cookie a JavaScript.
- `Secure` la envía solo por HTTPS.
- `SameSite=Lax` evita que la mayoría de las peticiones entre sitios la lleven.

## Nunca confíes en el navegador

Cualquiera puede cambiar lo que envía el navegador. Las revisiones en tu JavaScript ayudan al usuario, pero no son seguridad.

```figure
type: flow
caption: "Cada petición debe revisarse en el servidor."
items:
  - label: Llega la petición
    note: Puede venir de cualquiera.
    icon: globe
  - label: ¿Ha iniciado sesión?
    note: Autenticación.
    icon: user
  - label: ¿Tiene permiso?
    note: Autorización.
    icon: lock
  - label: ¿Son válidos los datos?
    note: Validación.
    icon: check
```

## Contraseñas y secretos

- Nunca guardes contraseñas en texto plano. Usa un hash lento como bcrypt o argon2.
- Nunca pongas claves de API ni secretos en el código del front-end ni en Git. Cualquiera puede leerlos.
- Mantén las dependencias al día: `npm audit` muestra los problemas conocidos.

## Errores comunes

- Usar `innerHTML` con texto del usuario.
- Poner claves secretas en JavaScript que corre en el navegador.
- Comprobar los permisos solo en el front-end.
- Usar HTTP en lugar de HTTPS.

## Pruébalo tú mismo

Haz un pequeño formulario de comentarios. Primero muestra los comentarios con `innerHTML` y escribe `<b>negrita</b>` para ver cómo se convierte en HTML. Luego cambia a `textContent` y mira la diferencia.
