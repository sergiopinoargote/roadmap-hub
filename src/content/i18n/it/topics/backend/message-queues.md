---
title: "Code di messaggi"
summary: 'Una coda di messaggi conserva lavori che un altro processo farà più tardi. La tua API risponde veloce mentre il lavoro lento avviene in background.'
---

## Fai il lavoro lento dopo

Inviare un'email o ridimensionare un'immagine richiede tempo. Invece di far aspettare l'utente, **aggiungi un lavoro a una coda** e rispondi subito. Un **worker** prende i lavori dalla coda e li esegue.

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
caption: "Produttore, coda, worker."
items:
  - label: "API (produttore)"
    note: "Aggiunge un lavoro."
    icon: server
  - label: "Coda"
    note: "Conserva i lavori in sicurezza."
    icon: box
  - label: "Worker (consumatore)"
    note: "Esegue il lavoro."
    icon: gear
  - label: "Risultato"
    note: "Email inviata."
    icon: check
```

```figure
type: compare
caption: "Chiamata diretta o coda?"
columns:
  - title: "Chiamata diretta"
    items:
      - "L'utente aspetta"
      - "Se fallisce, fallisce la richiesta"
      - "Semplice"
  - title: "Coda"
    items:
      - "Risposta veloce"
      - "Nuovi tentativi in caso di errore"
      - "Gestisce i picchi di traffico"
```

## Errori comuni

- Lavori non sicuri da ripetere. Rendili idempotenti.
- Nessun limite ai tentativi, così un lavoro difettoso si ripete all'infinito.
- Non controllare la dimensione della coda.

## Provalo tu stesso

Descrivi quali parti di "l'utente si registra" vanno fatte subito e quali possono andare in una coda.
