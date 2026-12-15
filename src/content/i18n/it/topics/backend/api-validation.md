---
title: "Validazione dell'input"
summary: 'Non fidarti mai dei dati esterni. Controlla ogni input alla porta della tua API e rifiuta ciò che non corrisponde.'
---

## Controlla alla porta

I client possono inviare qualsiasi cosa: campi mancanti, tipi errati, testi enormi o dati ostili. Valida al confine, con uno schema, prima che i dati raggiungano la tua logica o il database.

```js
import { z } from 'zod';

const CreateUser = z.object({
  name: z.string().min(1).max(80),
  email: z.string().email(),
  age: z.number().int().min(13).max(120).optional(),
});

app.post('/users', (req, res) => {
  const result = CreateUser.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: { code: 'VALIDATION_ERROR', issues: result.error.issues },
    });
  }
  const user = createUser(result.data);   // only clean data goes on
  res.status(201).json(user);
});
```

```figure
type: flow
caption: "La validazione nel percorso della richiesta."
items:
  - label: "Richiesta"
    note: "Arrivano dati grezzi."
    icon: browser
  - label: "Controllo dello schema"
    note: "Tipi, intervalli, formati."
    icon: gear
  - label: "Logica di business"
    note: "Solo dati puliti."
    icon: code
  - label: "400 se non valido"
    note: "Con dettagli chiari."
    icon: warning
```

```figure
type: compare
caption: "Validazione sul client o sul server?"
columns:
  - title: "Nel browser"
    items:
      - "Feedback veloce per l'utente"
      - "Si può aggirare"
      - "Bello da avere"
  - title: "Sul server"
    items:
      - "Non si può aggirare"
      - "La vera protezione"
      - "Obbligatoria"
```

## Errori comuni

- Validare solo nel front end.
- Accettare in silenzio campi extra sconosciuti.
- Restituire errori vaghi. Di' quale campo è fallito e perché.

## Provalo tu stesso

Scrivi uno schema per una richiesta "crea prodotto" con nome, prezzo (numero positivo) e tag (al massimo cinque). Provalo con input errati.
