---
title: "Notifiche push"
summary: 'Le notifiche push permettono al tuo server di raggiungere l''utente anche con l''app chiusa. Chiedi il permesso con cura, invia solo messaggi utili e apri la schermata giusta al tocco.'
---

## Un messaggio dal tuo server a un telefono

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
caption: "Percorso di un push."
items:
  - label: "Il tuo server"
    note: "Decide di notificare."
    icon: server
  - label: "FCM o APNs"
    note: "Servizio push della piattaforma."
    icon: cloud
  - label: "Il telefono"
    note: "Lo mostra."
    icon: phone
  - label: "L'utente tocca"
    note: "Apre la schermata giusta."
    icon: check
```

```figure
type: layers
caption: "Regole per buoni push."
items:
  - label: "Valore"
    note: "Utile e tempestivo."
    icon: check
  - label: "Controllo"
    note: "Argomenti e silenziamento."
    icon: gear
  - label: "Privacy"
    note: "Niente segreti nel testo."
    icon: lock
  - label: "Igiene"
    note: "Rimuovi i vecchi token."
    icon: database
```

## Errori comuni

- Chiedere il permesso per le notifiche al primo avvio senza contesto.
- Inviare troppi messaggi, così gli utenti li disattivano o disinstallano.
- Dettagli sensibili visibili sulla schermata di blocco.

## Provalo tu stesso

Invia un push di prova dalla console Firebase al tuo dispositivo e fai in modo che il tocco apra una schermata specifica.
