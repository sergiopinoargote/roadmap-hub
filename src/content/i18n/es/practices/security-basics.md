---
title: Fundamentos de seguridad
summary: Los hábitos que previenen la mayoría de las vulnerabilidades web comunes.
---

La mayoría de las brechas vienen de un pequeño conjunto de errores bien conocidos. Adquiere estos hábitos pronto y evitarás la mayor parte.

## Nunca confíes en la entrada

Todo lo que llega del navegador se puede falsificar: campos de formulario, cabeceras, cookies y URLs. Valida en el servidor el tipo, la longitud y los valores permitidos, aunque el navegador ya lo haya hecho.

## Evita la inyección

Construye las consultas a la base de datos con parámetros, nunca pegando cadenas.

```js
// Haz esto
db.query('SELECT * FROM users WHERE email = $1', [email]);

// No hagas esto
db.query(`SELECT * FROM users WHERE email = '${email}'`);
```

## Evita el cross-site scripting

Escapa el contenido del usuario antes de ponerlo en una página. Los frameworks lo hacen por defecto, así que evita las vías de escape como `innerHTML` o `dangerouslySetInnerHTML` con datos no confiables. Añade una cabecera Content-Security-Policy como segunda capa.

## Gestiona bien las contraseñas y las sesiones

- Guarda las contraseñas solo como hashes hechos con un algoritmo lento como Argon2 o bcrypt.
- Usa HTTPS en todas partes y marca las cookies de sesión como `Secure`, `HttpOnly` y `SameSite`.
- Ofrece autenticación multifactor para todo lo sensible.

## Mantén los secretos fuera del código

Las claves de API y las contraseñas van en variables de entorno o en un gestor de secretos. Si alguna vez se sube una a Git, trátala como filtrada y rótala, porque borrar el commit no basta.

## Mantén las dependencias actualizadas

Activa las alertas automáticas de actualización, como Dependabot, y lee lo que señalan. Elimina los paquetes que ya no uses.

## Da el mínimo acceso que funcione

Da a cada servicio y a cada persona solo los permisos que necesita. Una cuenta comprometida con acceso limitado causa un daño limitado.
