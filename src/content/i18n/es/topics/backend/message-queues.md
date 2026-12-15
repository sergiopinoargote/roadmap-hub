---
title: "Colas de mensajes"
summary: 'Una cola de mensajes guarda trabajos para que otro proceso los haga después. Tu API responde rápido mientras el trabajo lento ocurre en segundo plano.'
---

## Haz el trabajo lento después

Enviar un email o redimensionar una imagen lleva tiempo. En lugar de hacer esperar al usuario, **añade un trabajo a una cola** y responde al instante. Un **worker** toma trabajos de la cola y los hace.

```js
// Producer: the web request only adds a job, then answers fast
await queue.add('send-welcome-email', { userId: 7 });
res.status(202).json({ status: 'queued' });

// Worker: a separate process takes jobs one by one
queue.process('send-welcome-email', async (job) => {
  const user = await getUser(job.data.userId);
  await sendEmail(user.email, 'Welcome!');
});   // if it fails, the queue can retry it
```

```figure
type: flow
caption: "Productor, cola, worker."
items:
  - label: "API (productor)"
    note: "Añade un trabajo."
    icon: server
  - label: "Cola"
    note: "Guarda los trabajos con seguridad."
    icon: box
  - label: "Worker (consumidor)"
    note: "Hace el trabajo."
    icon: gear
  - label: "Resultado"
    note: "Email enviado."
    icon: check
```

```figure
type: compare
caption: "¿Llamada directa o cola?"
columns:
  - title: "Llamada directa"
    items:
      - "El usuario espera"
      - "Si falla, falla la petición"
      - "Simple"
  - title: "Cola"
    items:
      - "Respuesta rápida"
      - "Reintentos si falla"
      - "Soporta picos de tráfico"
```

## Errores comunes

- Trabajos que no son seguros de repetir. Hazlos idempotentes.
- Sin límite de reintentos, y un trabajo malo se repite siempre.
- No vigilar el tamaño de la cola.

## Pruébalo tú mismo

Describe qué partes de "el usuario se registra" deben hacerse al instante y cuáles pueden ir a una cola.
