---
title: "Notificaciones push"
summary: 'Las notificaciones push permiten que tu servidor llegue al usuario aunque la app esté cerrada. Pide permiso con cuidado, envía solo mensajes útiles y abre la pantalla correcta al tocar.'
---

## Un mensaje de tu servidor a un teléfono

```javascript
Push notifications

  Your server  --->  FCM (Android, and iOS via APNs)  --->  the user's phone

Flow
1. App asks permission (iOS always, Android 13+), then gets a device TOKEN
2. App sends the token to YOUR server and keeps it updated (tokens change)
3. Server sends a message to FCM/APNs with that token
4. The phone shows it, even if the app is closed

// Android: get the token
FirebaseMessaging.getInstance().token.addOnSuccessListener { token -> api.saveToken(token) }

// Server (Node, firebase-admin)
await admin.messaging().send({
  token,
  notification: { title: "Order shipped", body: "Your order #4412 is on its way" },
  data: { screen: "order", id: "4412" }          // open the right screen on tap
});

Good practice
- Send only useful, timely messages. Let users choose topics.
- Never put secrets or private details in the text (lock screens show them).
- Remove invalid tokens when the service reports them.
- Notification channels (Android) let users mute one type, not all.
```

```figure
type: flow
caption: "Camino de un push."
items:
  - label: "Tu servidor"
    note: "Decide notificar."
    icon: server
  - label: "FCM o APNs"
    note: "Servicio push de la plataforma."
    icon: cloud
  - label: "El teléfono"
    note: "Lo muestra."
    icon: phone
  - label: "El usuario toca"
    note: "Abre la pantalla correcta."
    icon: check
```

```figure
type: layers
caption: "Reglas para buenos push."
items:
  - label: "Valor"
    note: "Útil y oportuno."
    icon: check
  - label: "Control"
    note: "Temas y silenciar."
    icon: gear
  - label: "Privacidad"
    note: "Sin secretos en el texto."
    icon: lock
  - label: "Higiene"
    note: "Elimina tokens viejos."
    icon: database
```

## Errores comunes

- Pedir permiso de notificaciones en el primer arranque sin contexto.
- Enviar demasiados mensajes, así los usuarios los apagan o desinstalan.
- Detalles sensibles visibles en la pantalla de bloqueo.

## Pruébalo tú mismo

Envía un push de prueba desde la consola de Firebase a tu dispositivo y haz que al tocar abra una pantalla concreta.
