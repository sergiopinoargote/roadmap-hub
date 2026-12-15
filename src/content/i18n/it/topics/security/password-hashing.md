---
title: "Hashing delle password"
summary: 'Non salvare mai le password. Salva un hash lento e con salt di ciascuna, così un database rubato non le rivela.'
---

## A senso unico e lento di proposito

```javascript
// Node.js with argon2 (bcrypt works the same way)
import argon2 from 'argon2';

// Register: hash with a random salt (the library adds it for you)
const hash = await argon2.hash(password);        // '$argon2id$v=19$m=65536,t=3,p=4$...'
await db.saveUser({ email, passwordHash: hash });

// Login: verify
const ok = await argon2.verify(user.passwordHash, password);

// NEVER:
//   store the plain password
//   use MD5 or SHA-256 alone (too fast: billions of guesses per second)
//   use one shared salt, or encrypt passwords so they can be decrypted
```

```figure
type: flow
caption: "Flusso di hashing."
items:
  - label: "Password"
    note: "Scritta dall'utente."
    icon: user
  - label: "Aggiungi un salt casuale"
    note: "Diverso per ogni utente."
    icon: gear
  - label: "Hash lento"
    note: "argon2id o bcrypt."
    icon: lock
  - label: "Salva l'hash"
    note: "Mai la password."
    icon: database
```

```figure
type: compare
caption: "Hash veloce o lento?"
columns:
  - title: "MD5, SHA-256"
    items:
      - "Molto veloci"
      - "Gli attaccanti provano miliardi al secondo"
      - "Sbagliati per le password"
  - title: "argon2id, bcrypt"
    items:
      - "Lenti e regolabili"
      - "Rendono costoso indovinare"
      - "La scelta giusta"
```

Un **salt** fa sì che due utenti con la stessa password ottengano hash diversi e blocca tabelle di hash già pronte.

## Errori comuni

- Usare un hash generico veloce come SHA-256.
- Accettare password brevi o comuni. Controlla le liste di password trapelate.
- Registrare le password nei log per errore.

## Provalo tu stesso

Fai l'hash della stessa password due volte e confronta i risultati. Perché sono diversi?
