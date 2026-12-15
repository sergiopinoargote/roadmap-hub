---
title: "Salvataggio delle password"
summary: 'Non salvare mai le password come testo. Salva un hash lento e con salt, così un database rubato non le rivela.'
---

## Salva un'impronta, non la password

Un **hash** trasforma una password in una stringa fissa che non si può invertire. Al login fai l'hash di ciò che l'utente ha scritto e confronti. Un **salt** è un dato casuale aggiunto perché password uguali diano hash diversi.

```js
import bcrypt from 'bcrypt';

async function register(email, password) {
  const hash = await bcrypt.hash(password, 12);   // salt is included
  await saveUser({ email, passwordHash: hash });
}

async function login(email, password) {
  const user = await findUserByEmail(email);
  if (!user) return false;
  return bcrypt.compare(password, user.passwordHash);
}
```

```figure
type: flow
caption: "Registrazione e accesso."
items:
  - label: "Registrazione"
    note: "Hash con salt, poi salva."
    icon: lock
  - label: "Database"
    note: "Solo l'hash."
    icon: database
  - label: "Login"
    note: "Hash dell'input."
    icon: gear
  - label: "Confronto"
    note: "Stesso hash? Benvenuto."
    icon: check
```

```figure
type: compare
caption: "Quale metodo?"
columns:
  - title: "Buono"
    items:
      - "bcrypt, scrypt o Argon2"
      - "Lento di proposito"
      - "Salt incluso"
  - title: "Cattivo"
    items:
      - "Testo in chiaro"
      - "MD5 o SHA-1 da soli"
      - "Hash veloci che si indovinano in fretta"
```

## Errori comuni

- Scrivere il proprio schema di hashing.
- Registrare password per errore nei log delle richieste.
- Link di reimpostazione che non scadono mai.

## Provalo tu stesso

Fai l'hash della stessa password due volte con bcrypt e confronta i risultati. Spiega perché differiscono e perché `compare` funziona comunque.
