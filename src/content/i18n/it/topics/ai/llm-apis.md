---
title: "Usare le API degli LLM"
summary: 'Un''API LLM permette alla tua app di inviare testo a un modello e ricevere testo. Chiamala dal server, tieni segreta la chiave e pianifica errori, limiti e costi.'
---

## Un modello come servizio web

```javascript
// Call an LLM API from your SERVER (never put the key in front-end code)
import Anthropic from '@anthropic-ai/sdk';
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const msg = await client.messages.create({
  model: process.env.MODEL_ID,            // set the current model name in config
  max_tokens: 500,                         // cap the answer (and the cost)
  system: 'You are a concise assistant for a recipe app.',
  messages: [{ role: 'user', content: 'Give me a 3-step omelette recipe.' }],
});
console.log(msg.content[0].text);

// Stream for a fast, responsive UI: show words as they arrive
// Handle errors: rate limit (429) -> retry with backoff; timeouts; empty answers
// Control cost: short prompts, caching, smaller models for easy tasks
// Safety: never trust model output blindly (validate JSON, escape before showing as HTML)
```

```figure
type: flow
caption: "Percorso della richiesta."
items:
  - label: "Browser"
    note: "L'utente scrive."
    icon: browser
  - label: "Il tuo server"
    note: "Aggiunge chiave e regole."
    icon: server
  - label: "API LLM"
    note: "Il modello risponde."
    icon: cloud
  - label: "Il tuo server"
    note: "Valida l'output."
    icon: check
  - label: "Browser"
    note: "Lo mostra."
    icon: browser
```

```figure
type: layers
caption: "Cose da gestire."
items:
  - label: "Costo"
    note: "Token in ingresso e uscita."
    icon: gear
  - label: "Latenza"
    note: "Fai lo streaming della risposta."
    icon: gear
  - label: "Limiti"
    note: "Riprova con backoff su 429."
    icon: warning
  - label: "Sicurezza"
    note: "Valida ciò che torna."
    icon: lock
```

## Errori comuni

- Mettere la chiave API nel codice frontend.
- Nessun limite `max_tokens` né limiti di spesa per utente.
- Mostrare l'output del modello come HTML senza escape.

## Provalo tu stesso

Crea una piccola rotta server che riceve una domanda e restituisce la risposta del modello, con timeout di 30 secondi.
