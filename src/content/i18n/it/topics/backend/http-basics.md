---
title: "Nozioni di base su HTTP"
summary: 'HTTP è il linguaggio che browser e server usano per parlarsi. Una richiesta chiede qualcosa, una risposta risponde.'
---

## Richiesta e risposta

Ogni interazione web è una coppia: il client invia una **richiesta**, il server restituisce una **risposta**. Entrambe hanno una prima riga, header e a volte un corpo.

```figure
type: flow
caption: "Un giro di HTTP."
items:
  - label: "Client"
    note: "Invia una richiesta."
    icon: browser
  - label: "Server"
    note: "Fa il lavoro."
    icon: server
  - label: "Risposta"
    note: "Stato, header, corpo."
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
caption: "Parti di una richiesta."
items:
  - label: "Metodo"
    note: "GET, POST, PUT, DELETE."
    icon: gear
  - label: "Percorso dell'URL"
    note: "Ciò che vuoi."
    icon: globe
  - label: "Header"
    note: "Informazioni extra."
    icon: file
  - label: "Corpo"
    note: "Dati che invii."
    icon: box
```

```figure
type: compare
caption: "Sicuro o cambia i dati?"
columns:
  - title: "GET"
    items:
      - "Solo lettura"
      - "Può essere in cache"
      - "Non cambia mai i dati"
  - title: "POST, PUT, DELETE"
    items:
      - "Creare, sostituire, rimuovere"
      - "Di solito non in cache"
      - "Cambiano i dati sul server"
```

## Errori comuni

- Usare GET per cambiare dati.
- Mettere segreti nell'URL. Gli URL finiscono nei log.
- Ignorare l'header `Content-Type` quando si invia un corpo.

## Provalo tu stesso

Apri i DevTools del browser, vai nella scheda Network, carica una pagina e leggi una richiesta e gli header della sua risposta.
