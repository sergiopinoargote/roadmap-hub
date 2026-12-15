---
title: 'Cryptography basics'
summary: 'Cryptography protects secrets and proves integrity. The golden rule: use proven libraries and algorithms, never invent your own.'
resources:
  - type: docs
    title: 'Cryptographic storage'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html
  - type: course
    title: 'Web Security Academy'
    url: https://portswigger.net/web-security
---

## Four tools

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
caption: "What each one is for."
items:
  - label: "Hash"
    note: "Fingerprint of data. One way."
    icon: file
  - label: "Symmetric encryption"
    note: "One key. Fast. For data."
    icon: lock
  - label: "Asymmetric encryption"
    note: "Public and private key pair."
    icon: user
  - label: "Signature"
    note: "Proves who made it and that it is unchanged."
    icon: check
```

```figure
type: compare
caption: "Symmetric or asymmetric?"
columns:
  - title: "Symmetric (AES)"
    items:
      - "Same key to lock and unlock"
      - "Fast, for large data"
      - "Sharing the key is the hard part"
  - title: "Asymmetric (RSA, Ed25519)"
    items:
      - "Public key locks or verifies, private key unlocks or signs"
      - "Slower"
      - "Solves key sharing, used in TLS"
```

## Common mistakes

- Inventing your own algorithm or mixing primitives by hand.
- Using `Math.random()` for tokens.
- Hard-coding keys in the source code, or reusing an IV with the same key.

## Try it yourself

Encrypt and decrypt a message with AES-GCM, then change one byte of the encrypted data and see decryption fail.
