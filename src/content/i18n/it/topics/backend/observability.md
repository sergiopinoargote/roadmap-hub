---
title: "Log e monitoraggio"
summary: 'L''osservabilità ti permette di capire cosa fa il tuo sistema in esecuzione, usando log, metriche e tracce.'
---

## Guarda dentro un sistema in funzione

Quando qualcosa si rompe alle 3 di notte, servono prove. I buoni sistemi emettono tre tipi di segnali.

```figure
type: layers
caption: "I tre pilastri."
items:
  - label: "Log"
    note: "Cosa è successo, evento per evento."
    icon: file
  - label: "Metriche"
    note: "Numeri nel tempo: errori, latenza."
    icon: gear
  - label: "Tracce"
    note: "Il percorso di una richiesta tra i servizi."
    icon: globe
```

```js
// Structured logs: one JSON object per line, easy to search
logger.info({ event: 'order.created', orderId: 'o-1001', userId: 7, ms: 42 });
logger.error({ event: 'payment.failed', orderId: 'o-1001', err: error.message });

// A metric: a number over time
httpRequestDuration.observe({ route: '/orders', status: 201 }, 0.042);

// A trace id passed along every service
// x-request-id: 8f1c2d... appears in all logs of one request
```

```figure
type: flow
caption: "Dall'allarme alla causa."
items:
  - label: "Allarme"
    note: "Il tasso di errori è alto."
    icon: warning
  - label: "Metriche"
    note: "Quale rotta, da quando."
    icon: gear
  - label: "Traccia"
    note: "Quale servizio è lento."
    icon: globe
  - label: "Log"
    note: "L'errore esatto."
    icon: check
```

## Errori comuni

- Log in testo semplice difficili da cercare. Usa JSON strutturato.
- Registrare segreti, password o dati personali.
- Allarmi su tutto, così le persone li ignorano. Allerta su ciò che danneggia gli utenti.

## Provalo tu stesso

Aggiungi un id di richiesta a ogni riga di log di una piccola API, provoca un errore e trova tutte le righe di quella richiesta.
