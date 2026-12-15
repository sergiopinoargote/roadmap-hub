---
title: "Come funziona il web"
summary: 'Quando apri un sito web, il browser chiede dei file a un server e poi li disegna. Questa lezione mostra il viaggio completo.'
---

## Il quadro generale

Quando scrivi un indirizzo e premi Invio, il browser chiede la pagina a un altro computer. Quel computer si chiama **server**. Ti rimanda dei file e il browser li disegna.

```figure
type: flow
caption: "Una visita a un sito web, passo dopo passo."
items:
  - label: Scrivi un URL
    note: Per esempio example.com.
    icon: user
  - label: Il DNS trova l'indirizzo
    note: Come una rubrica telefonica dei siti web.
    icon: globe
  - label: Il browser invia una richiesta
    note: "Dammi questa pagina, per favore."
    icon: browser
  - label: Il server risponde
    note: Invia HTML, CSS e JavaScript.
    icon: server
  - label: Il browser disegna la pagina
    note: Tu vedi il risultato.
    icon: check
```

## Passo dopo passo

1. **L'URL.** Un URL come `https://example.com/about` dice a quale server chiedere e quale pagina vuoi.
2. **DNS.** I computer parlano con numeri chiamati indirizzi IP. Il DNS trasforma il nome `example.com` in un numero.
3. **La richiesta.** Il browser invia una richiesta HTTP: "GET di `/about`".
4. **La risposta.** Il server risponde con un codice di stato e i file. `200` significa successo. `404` significa che la pagina non è stata trovata.
5. **Il disegno.** Il browser legge l'HTML e poi chiede il CSS, le immagini e il JavaScript che cita.

## Client e server

```figure
type: compare
caption: "I due lati di ogni sito web."
columns:
  - title: Client (browser)
    items:
      - Gira sul tuo dispositivo
      - Mostra la pagina
      - Esegue JavaScript per pulsanti e menu
  - title: Server
    items:
      - Gira su un altro computer
      - Conserva file e dati
      - Risponde alle richieste
```

## Guardalo tu stesso

Apri un sito qualsiasi, premi `F12` e clicca sulla scheda **Network** (Rete). Ricarica la pagina. Ogni riga è una richiesta fatta dal browser. Clicca su una per vedere il suo codice di stato.

```http
GET /about HTTP/1.1
Host: example.com

HTTP/1.1 200 OK
Content-Type: text/html
```

## Errori comuni

- Pensare che il browser abbia già il sito. Lo scarica a ogni visita, oppure usa una copia salvata chiamata cache.
- Confondere HTTP con HTTPS. HTTPS cifra il viaggio, così gli altri non possono leggerlo.
- Confondere il browser con internet. Il browser è solo un programma che chiede pagine.

## Provalo tu stesso

Apri la scheda Network su un sito che ti piace. Conta quante richieste fa una pagina. Trova una richiesta con stato `200` e guarda il suo tipo.
