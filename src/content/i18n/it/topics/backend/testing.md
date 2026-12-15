---
title: "Test"
summary: 'I test del backend chiamano il tuo codice e la tua API come un client e controllano le risposte. Ti proteggono quando cambi le cose.'
---

## Testa l'API come un client

I test unitari controllano singole funzioni. I **test di integrazione** chiamano l'endpoint reale, con un database di test, e controllano stato e corpo.

```js
import request from 'supertest';
import { app } from './app.js';

describe('POST /users', () => {
  it('creates a user and returns 201', async () => {
    const res = await request(app).post('/users').send({ name: 'Ana', email: 'ana@example.com' });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name: 'Ana' });
  });

  it('rejects an invalid email with 400', async () => {
    const res = await request(app).post('/users').send({ name: 'Ana', email: 'nope' });
    expect(res.status).toBe(400);
  });

  it('requires login for /me', async () => {
    const res = await request(app).get('/me');
    expect(res.status).toBe(401);
  });
});
```

```figure
type: layers
caption: "Un buon mix di test."
items:
  - label: "Pochi end-to-end"
    note: "L'intero sistema."
    icon: browser
  - label: "Alcuni di integrazione"
    note: "API con database di test."
    icon: server
  - label: "Molti unitari"
    note: "Logica pura."
    icon: code
```

```figure
type: flow
caption: "Ogni test è indipendente."
items:
  - label: "Prepara i dati"
    note: "Database di test pulito."
    icon: database
  - label: "Chiama l'API"
    note: "Come un client."
    icon: browser
  - label: "Verifica"
    note: "Stato e corpo."
    icon: check
  - label: "Pulisci"
    note: "Non lasciare nulla."
    icon: gear
```

## Errori comuni

- Test che dipendono dai dati degli altri.
- Chiamare servizi esterni reali come i pagamenti. Usa dei finti.
- Testare solo il successo. Testa anche 400, 401, 403 e 404.

## Provalo tu stesso

Scrivi i test per un endpoint `GET /posts/:id`: trovato (200), mancante (404) e un id errato (400).
