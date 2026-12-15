---
title: "Nozioni di base sulla crittografia"
summary: 'La crittografia protegge i segreti e prova l''integrità. La regola d''oro: usa librerie e algoritmi collaudati, non inventare mai i tuoi.'
---

## Quattro strumenti

```javascript
import { randomBytes, createCipheriv, createDecipheriv, createHash, randomUUID } from 'node:crypto';

// Random values: use the crypto module, never Math.random()
const token = randomBytes(32).toString('hex');
const id = randomUUID();

// Hash: fixed fingerprint of data (one way). Good for integrity, not for passwords
createHash('sha256').update('hello').digest('hex');

// Symmetric encryption: one key for both directions (AES-256-GCM)
const key = randomBytes(32);                    // keep in a secrets manager
const iv  = randomBytes(12);                    // new for every message
const c = createCipheriv('aes-256-gcm', key, iv);
const encrypted = Buffer.concat([c.update('secret data', 'utf8'), c.final()]);
const tag = c.getAuthTag();                     // detects tampering

// Decrypt
const d = createDecipheriv('aes-256-gcm', key, iv);
d.setAuthTag(tag);
const plain = Buffer.concat([d.update(encrypted), d.final()]).toString('utf8');
```

```figure
type: layers
caption: "A cosa serve ciascuno."
items:
  - label: "Hash"
    note: "Impronta dei dati. A senso unico."
    icon: file
  - label: "Cifratura simmetrica"
    note: "Una chiave. Veloce. Per i dati."
    icon: lock
  - label: "Cifratura asimmetrica"
    note: "Coppia di chiavi pubblica e privata."
    icon: user
  - label: "Firma"
    note: "Prova chi l'ha fatto e che non è cambiato."
    icon: check
```

```figure
type: compare
caption: "Simmetrica o asimmetrica?"
columns:
  - title: "Simmetrica (AES)"
    items:
      - "Stessa chiave per chiudere e aprire"
      - "Veloce, per grandi dati"
      - "Condividere la chiave è la parte difficile"
  - title: "Asimmetrica (RSA, Ed25519)"
    items:
      - "La chiave pubblica chiude o verifica, la privata apre o firma"
      - "Più lenta"
      - "Risolve la condivisione delle chiavi, usata in TLS"
```

## Errori comuni

- Inventare un proprio algoritmo o mescolare primitive a mano.
- Usare `Math.random()` per i token.
- Scrivere chiavi fisse nel codice, o riusare un IV con la stessa chiave.

## Provalo tu stesso

Cifra e decifra un messaggio con AES-GCM, poi cambia un byte dei dati cifrati e guarda la decifratura fallire.
