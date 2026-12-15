---
title: Flujo de trabajo con Git
summary: Mantén el historial legible y la colaboración tranquila con unos pocos hábitos simples.
---

Git es un registro de cómo cambió un proyecto y por qué. Un historial limpio facilita encontrar errores y leer las revisiones.

## Trabaja en ramas

Mantén `main` siempre funcionando. Empieza cada cambio en una rama de vida corta con un nombre claro, como `fix-login-redirect`, y fusiónala de nuevo mediante un pull request.

## Haz commits pequeños y con sentido

Cada commit debe hacer una sola cosa y dejar el proyecto funcionando. Escribe el mensaje para que alguien entienda el cambio sin leer el diff.

```text
Bien: Fix redirect loop after login when the session expires
Mal:  stuff
```

## Haz pull antes de push

Actualiza tu rama desde `main` a menudo. Las fusiones pequeñas y frecuentes causan muchos menos conflictos que una fusión enorme al final.

## Revisa tú mismo el diff primero

Antes de abrir un pull request, lee tus propios cambios con `git diff`. Encontrarás código de depuración, archivos sueltos y ediciones sin terminar.

## Nunca subas

- Contraseñas, tokens ni archivos `.env`. Añádelos a `.gitignore` desde el primer día.
- Resultados de compilación ni `node_modules`.
- Archivos binarios grandes que no necesitan versionarse.

## Deshaz con seguridad

Usa `git revert` para deshacer un commit que ya está compartido, porque añade un commit nuevo en lugar de reescribir el historial. Reescribe el historial, con rebase o `--force-with-lease`, solo en ramas que nadie más use.

## Mantén los pull requests pequeños

Un cambio que se puede revisar en 15 minutos se revisa bien. Divide el trabajo grande en pasos que se puedan fusionar uno a uno.
