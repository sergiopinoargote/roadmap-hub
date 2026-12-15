---
title: "Architettura client-server"
summary: 'Un client chiede e un server risponde. Questo schema richiesta e risposta è la base di quasi ogni app web e mobile.'
---

## Chiedere e rispondere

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
caption: "Una richiesta."
items:
  - label: "Client"
    note: "Browser o app."
    icon: browser
  - label: "Richiesta"
    note: "URL, metodo, dati."
    icon: globe
  - label: "Server"
    note: "Esegue il tuo codice."
    icon: server
  - label: "Risposta"
    note: "Stato e dati."
    icon: file
```

```figure
type: layers
caption: "Dove vive ogni cosa."
items:
  - label: "Client"
    note: "Schermate e input."
    icon: phone
  - label: "Server"
    note: "Regole e sicurezza."
    icon: server
  - label: "Database"
    note: "Dati salvati."
    icon: database
```

## Errori comuni

- Fidarsi del client per regole come prezzo o permessi.
- Mettere segreti nel codice del client.
- Dimenticare che ogni richiesta può fallire o essere lenta.

## Provalo tu stesso

Esegui il piccolo server e apri `http://localhost:3000/users/7` nel browser.
